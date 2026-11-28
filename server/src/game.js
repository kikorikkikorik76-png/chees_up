/* Одна партия. Сервер сам проверяет ходы и ведёт часы — подделать результат из приложения нельзя. */
const E=()=>globalThis.CheesEngine;
export const TIMES=['0','60+0','120+1','180+0','180+2','300+0','300+3','600+0','900+10','1800+0'];
export const LIMITS={first:90000,gone:60000,keep:600000};

export class Game{
 /* hooks: change(game), result(game), drop(game) */
 constructor(ids,tc,room,hooks){
  this.id=crypto.randomUUID().slice(0,8);this.ids=ids;this.tc=tc;this.room=room;this.hooks=hooks;
  this.g=new (E().Chess)(E().START);this.moves=[];this.over=null;this.drawBy=-1;this.rematch=[false,false];this.gone=[0,0];this.left=[false,false];this.timers={};
  const[b,i]=tc==='0'?[0,0]:tc.split('+').map(Number);
  this.clock=b?{t:[b*1000,b*1000],inc:i*1000,since:null}:null;
  this.arm('first',LIMITS.first,()=>this.abort('Первый ход не сделан'));
 }
 arm(name,ms,fn){this.disarm(name);this.timers[name]=setTimeout(()=>{delete this.timers[name];fn()},ms)}
 disarm(name){clearTimeout(this.timers[name]);delete this.timers[name]}
 turn(){return this.g.turn?1:0}
 time(c){const k=this.clock;return k.t[c]-(k.since&&!this.over&&this.turn()===c?Date.now()-k.since:0)}
 move(c,uci,ply){
  if(this.over||c!==this.turn()||ply!==this.moves.length)return false;
  if(this.clock&&this.clock.since&&this.time(c)<=0){this.flag(c);return false}
  const m=typeof uci==='string'&&this.g.findUci(uci);if(!m||this.g.uci(m)!==uci)return false;
  const k=this.clock;if(k&&k.since)k.t[c]=this.time(c)+k.inc;
  this.g.make(m);this.moves.push(uci);this.drawBy=-1;
  if(this.moves.length>=2)this.disarm('first');else this.arm('first',LIMITS.first,()=>this.abort('Первый ход не сделан'));
  if(k){k.since=Date.now();this.arm('flag',k.t[c^1]+50,()=>this.flag(c^1))}
  const s=this.g.status();
  if(s){const map={mate:['wb'[c],'Мат'],stalemate:['d','Пат'],material:['d','Недостаточно материала'],fifty:['d','Правило 50 ходов'],repetition:['d','Троекратное повторение']};this.end(...map[s])}
  else this.hooks.change(this);
  return true;
 }
 flag(c){
  if(this.over||this.turn()!==c)return;
  if(this.time(c)>0)return this.arm('flag',this.time(c)+50,()=>this.flag(c));
  let can=false;for(let s=0;s<120;s++){const p=s&136?0:this.g.b[s];if(p&&(p>>3)!==c&&(p&7)!==6)can=true}
  this.clock.t[c]=0;this.clock.since=null;this.end(can?'wb'[c^1]:'d',can?'Время вышло':'Время вышло, но матовать нечем');
 }
 resign(c){
  if(this.over)return;
  if(this.moves.length<2)return this.abort('Партия отменена');
  this.end('wb'[c^1],(c?'Чёрные':'Белые')+' сдались');
 }
 draw(c){
  if(this.over||this.moves.length<2)return;
  if(this.drawBy===(c^1))return this.end('d','По согласию');
  if(this.drawBy!==c){this.drawBy=c;this.hooks.change(this)}
 }
 decline(c){if(!this.over&&this.drawBy===(c^1)){this.drawBy=-1;this.hooks.change(this)}}
 /* игрок пропал из сети: даём минуту вернуться */
 offline(c){
  this.gone[c]=Date.now()+LIMITS.gone;
  if(!this.over)this.arm('gone'+c,LIMITS.gone,()=>this.moves.length<2?this.abort('Соперник не вернулся'):this.end('wb'[c^1],'Соперник покинул партию'));
  this.hooks.change(this);
 }
 online(c){this.gone[c]=0;this.disarm('gone'+c);this.hooks.change(this)}
 abort(reason){this.end('d',reason,true)}
 end(winner,reason,aborted){
  if(this.over)return;
  const k=this.clock;if(k&&k.since){const c=this.turn();k.t[c]=Math.max(0,k.t[c]-(Date.now()-k.since));k.since=null}
  this.over={winner,reason,aborted:!!aborted};
  for(const n in this.timers)this.disarm(n);
  this.arm('keep',LIMITS.keep,()=>this.hooks.drop(this));
  if(!aborted)this.hooks.result(this);
  this.hooks.change(this);
 }
 close(){for(const n in this.timers)this.disarm(n)}
 snapshot(c,players){
  const k=this.clock;
  return{t:'game',id:this.id,you:'wb'[c],tc:this.tc,room:this.room,moves:this.moves,players,
   clock:k&&{t:[Math.max(0,this.time(0)),Math.max(0,this.time(1))],inc:k.inc,run:!!k.since&&!this.over},
   over:this.over,draw:this.drawBy<0?null:this.drawBy===c?'mine':'theirs',
   rematch:{mine:this.rematch[c],theirs:this.rematch[c^1]},
   rival:{left:this.left[c^1],back:this.gone[c^1]?Math.max(0,this.gone[c^1]-Date.now()):0}};
 }
}
