import {verify} from './auth.js';
import {Players} from './players.js';
import {Game,TIMES} from './game.js';

const ROOM_LIFE=30*60000;
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'POST, GET, OPTIONS'};
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'content-type':'application/json; charset=utf-8',...CORS}});

export class Hub{
 constructor(ctx,env){
  this.env=env;this.players=new Players(ctx.storage);
  this.socks=new Map();/* id -> сокет */
  this.games=new Map();/* id -> партия, в которой игрок сейчас */
  this.queue=new Map();/* контроль времени -> id ожидающего */
  this.rooms=new Map();/* код -> {host,tc,color,until} */
  this.storage=ctx.storage;
  /* комнаты тоже сохраняются: пока хозяин пересылает код другу, сервер может уснуть */
  ctx.blockConcurrencyWhile(async()=>{await this.players.load();for(const[k,r]of await ctx.storage.list({prefix:'r:'}))this.rooms.set(k.slice(2),r)});
 }
 async fetch(req){
  const url=new URL(req.url);
  if(req.method==='OPTIONS')return new Response(null,{headers:CORS});
  if(url.pathname==='/')return json({app:'CHEES.UP',ready:!!this.env.BOT_TOKEN});
  if(!this.env.BOT_TOKEN)return json({error:'no_token'},503);
  if(url.pathname==='/ws'){
   if(req.headers.get('upgrade')!=='websocket')return json({error:'websocket'},426);
   const[client,server]=Object.values(new WebSocketPair());server.accept();this.connect(server);
   return new Response(null,{status:101,webSocket:client});
  }
  if(url.pathname!=='/api'||req.method!=='POST')return json({error:'not_found'},404);
  let b;try{const t=await req.text();if(t.length>8000)throw 0;b=JSON.parse(t)}catch(e){return json({error:'bad_request'},400)}
  const user=await verify(b&&b.init,this.env.BOT_TOKEN);if(!user)return json({error:'auth'},401);
  await this.players.update(user,b.profile);
  if(b.a==='me')return json({me:this.players.profile(user.id)});
  if(b.a==='top')return json(this.players.top(user.id));
  if(b.a==='player'){const p=this.players.profile(String(b.id));return p?json({player:p}):json({error:'not_found'},404)}
  return json({error:'bad_request'},400);
 }
 connect(ws){
  let id=null,count=0,from=Date.now(),chain=Promise.resolve();
  const handle=async data=>{
   if(typeof data!=='string'||data.length>6000)return ws.close(1009,'big');
   if(Date.now()-from>10000){from=Date.now();count=0}if(++count>60)return ws.close(1008,'flood');
   const m=JSON.parse(data);
   if(!id){
    if(m.t!=='auth')return;
    const user=await verify(m.init,this.env.BOT_TOKEN);if(!user){this.send(ws,{t:'denied'});return ws.close(1008,'auth')}
    await this.players.update(user,m.profile);id=user.id;
    const old=this.socks.get(id);this.socks.set(id,ws);
    if(old&&old!==ws){this.send(old,{t:'replaced'});try{old.close(4000,'replaced')}catch(e){}}
    return this.resume(id);
   }
   if(this.socks.get(id)===ws)this.message(id,m);
  };
  ws.addEventListener('message',e=>{chain=chain.then(()=>handle(e.data)).catch(()=>{})});
  const gone=()=>{if(id&&this.socks.get(id)===ws){this.socks.delete(id);this.disconnected(id)}};
  ws.addEventListener('close',gone);ws.addEventListener('error',gone);
 }
 send(ws,msg){try{ws.send(JSON.stringify(msg))}catch(e){}}
 to(id,msg){const ws=this.socks.get(id);if(ws)this.send(ws,msg)}
 seat(g,id){return g.ids.indexOf(id)}
 /* партия видна игроку, пока он из неё не вышел */
 push(g){
  const players={w:this.players.card(g.ids[0]),b:this.players.card(g.ids[1])};
  g.ids.forEach((id,c)=>{if(this.games.get(id)===g)this.to(id,g.snapshot(c,players))});
 }
 waiting(id){
  for(const[tc,who]of this.queue)if(who===id)return{t:'waiting',kind:'queue',tc};
  const code=this.roomOf(id),r=code&&this.rooms.get(code);
  return r?{t:'waiting',kind:'room',tc:r.tc,color:r.color,code}:null;
 }
 resume(id){
  const g=this.games.get(id);
  if(g)return g.online(this.seat(g,id));
  this.to(id,this.waiting(id)||{t:'idle'});
 }
 roomOf(id){for(const[code,r]of this.rooms)if(r.host===id&&this.room(code))return code}
 room(code){const r=this.rooms.get(code);if(r&&r.until<Date.now()){this.drop(code);return}return r}
 drop(code){this.rooms.delete(code);this.storage.delete('r:'+code)}
 disconnected(id){
  this.unqueue(id);
  const g=this.games.get(id);if(g)g.offline(this.seat(g,id));
 }
 unqueue(id){for(const[tc,who]of this.queue)if(who===id)this.queue.delete(tc)}
 unroom(id){const code=this.roomOf(id);if(code)this.drop(code)}
 /* выйти из партии: незаконченная считается сданной */
 leave(id){
  const g=this.games.get(id);if(!g)return;
  const c=this.seat(g,id);if(!g.over)g.resign(c);
  g.left[c]=true;this.games.delete(id);
  if(this.games.get(g.ids[c^1])===g)this.push(g);else g.close();
 }
 start(ids,tc,room){
  for(const id of ids){this.unqueue(id);this.unroom(id);this.leave(id)}
  const g=new Game(ids,tc,room,{
   change:g=>this.push(g),
   result:g=>this.players.result(g.ids,g.over.winner,g.over.reason),
   drop:g=>{g.ids.forEach(id=>{if(this.games.get(id)===g){this.games.delete(id);this.to(id,{t:'idle'})}})}
  });
  ids.forEach((id,c)=>{this.games.set(id,g);if(!this.socks.has(id))g.offline(c)});
  this.push(g);
 }
 message(id,m){
  const g=this.games.get(id),c=g?this.seat(g,id):-1,busy=g&&!g.over,err=text=>this.to(id,{t:'err',m:text});
  const tc=TIMES.includes(m.tc)?m.tc:'300+0';
  switch(m.t){
   case 'ping':return this.to(id,{t:'pong'});
   case 'sync':return g?this.push(g):this.to(id,this.waiting(id)||{t:'idle'});
   case 'find':{
    if(busy)return this.push(g);
    this.leave(id);this.unqueue(id);this.unroom(id);
    const other=this.queue.get(tc);
    if(other&&other!==id&&this.socks.has(other))return this.start(Math.random()<.5?[id,other]:[other,id],tc,false);
    this.queue.set(tc,id);return this.to(id,this.waiting(id));
   }
   case 'create':{
    if(busy)return this.push(g);
    this.leave(id);this.unqueue(id);this.unroom(id);
    let code;do code=Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>ABC[b%32]).join('');while(this.rooms.has(code));
    const room={host:id,tc,color:['w','b'].includes(m.color)?m.color:'r',until:Date.now()+ROOM_LIFE};
    this.rooms.set(code,room);this.storage.put('r:'+code,room);
    return this.to(id,this.waiting(id));
   }
   case 'join':{
    if(busy)return this.push(g);
    const code=String(m.code||'').toUpperCase().replace(/[^A-Z0-9]/g,''),r=this.room(code);
    if(!r)return err('Комната не найдена. Проверь код.');
    if(r.host===id)return err('Это твоя комната — отправь код другу.');
    const color=r.color==='r'?(Math.random()<.5?'w':'b'):r.color;
    this.drop(code);
    return this.start(color==='w'?[r.host,id]:[id,r.host],r.tc,true);
   }
   case 'cancel':this.unqueue(id);this.unroom(id);if(!g)this.to(id,{t:'idle'});return;
   case 'move':if(g&&m.gid===g.id&&!g.move(c,m.uci,m.ply))this.push(g);return;
   case 'resign':if(g&&m.gid===g.id)g.resign(c);return;
   case 'draw':if(g&&m.gid===g.id)m.no?g.decline(c):g.draw(c);return;
   case 'rematch':{
    if(!g||!g.over||m.gid!==g.id||g.left[c^1])return;
    g.rematch[c]=true;
    if(g.rematch[c^1]&&this.games.get(g.ids[c^1])===g)return this.start([g.ids[1],g.ids[0]],g.tc,g.room);
    return this.push(g);
   }
   case 'leave':this.leave(id);return this.to(id,{t:'idle'});
  }
 }
}
