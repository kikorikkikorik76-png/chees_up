/* CHEES.UP — мультиплеер: соединение с сервером, комнаты, лидерборд и профили игроков */
const Online={
 ws:null,want:false,ready:false,waiting:null,snap:null,asked:'',offered:'',me:null,timer:0,retry:0,syncTimer:0,topData:null,
 url(){return String(window.CHEES_SERVER||'').replace(/\/+$/,'')},
 init(){return(window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData)||''},
 /* null — всё в порядке, иначе причина, почему онлайн недоступен */
 blocked(){
  if(!this.url())return'Сервер мультиплеера ещё не подключён.';
  if(!this.init())return'Мультиплеер работает только внутри Telegram: открой игру через бота.';
  return null;
 },
 start(){
  $('#mode').addEventListener('change',()=>{this.panel();if($('#mode').value==='online')this.connect()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(this.want){if(this.ready)this.send({t:'sync'});else this.open()}});
  setInterval(()=>{if(this.ready)this.send({t:'ping'})},20000);
  setInterval(()=>{if(this.snap&&!this.snap.over&&this.snap.rival.back&&Ctl.view==='play')this.status()},1000);
  this.panel();
  if(this.blocked())return;
  this.sync();
  if(store.get('online',false)||$('#mode').value==='online')this.connect();
 },
 /* ---- профиль и запросы ---- */
 profile(){
  const m=Meta.data;
  return{name:cfg.name==='Ты'?'':cfg.name,xp:m.xp,equip:{h:m.equip.h,n:m.equip.n,c:m.equip.c,p:m.equip.p},
   stats:{wins:stats.w||0,draws:stats.d||0,losses:stats.l||0,puzzles:stats.solved||0,brills:m.c.brilliant||0,streak:Meta.dayState().streak,best:m.day.best}};
 },
 async api(a,extra){
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),10000);
  try{
   /* text/plain — чтобы браузер не делал лишний предварительный запрос */
   const r=await fetch(this.url()+'/api',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(Object.assign({a,init:this.init(),profile:this.profile()},extra)),signal:ctl.signal});
   const x=await r.json();if(!r.ok)throw new Error(x.error);return x;
  }finally{clearTimeout(t)}
 },
 why(e){return e&&e.message==='auth'?'Telegram не подтвердил вход. Закрой игру и открой заново.':e&&e.message==='no_token'?'Сервер запущен, но в нём не задан BOT_TOKEN.':'Сервер не отвечает. Проверь интернет и попробуй ещё раз.'},
 sync(){
  if(this.blocked())return;
  return this.api('me').then(x=>{const was=this.me&&this.me.rank+'/'+this.me.total;this.me=x.me;if(Ctl.view==='profile'&&Hub.ptab==='me'&&was!==x.me.rank+'/'+x.me.total)Hub.profile()}).catch(()=>{});
 },
 later(){clearTimeout(this.syncTimer);this.syncTimer=setTimeout(()=>this.sync(),4000)},
 /* ---- соединение ---- */
 connect(){if(this.blocked())return;this.want=true;if(!this.ws)this.open()},
 open(){
  clearTimeout(this.timer);if(!this.want||(this.ws&&this.ws.readyState<2))return;
  const ws=this.ws=new WebSocket(this.url().replace(/^http/,'ws')+'/ws');
  ws.onopen=()=>ws.send(JSON.stringify({t:'auth',init:this.init(),profile:this.profile()}));
  ws.onmessage=e=>{if(ws!==this.ws)return;let m;try{m=JSON.parse(e.data)}catch(x){return}if(!this.ready){this.ready=true;this.retry=0}this.message(m)};
  ws.onclose=()=>{
   if(ws!==this.ws)return;this.ws=null;this.ready=false;this.refresh();
   if(this.want)this.timer=setTimeout(()=>this.open(),Math.min(8000,800*2**this.retry++));
  };
  this.panel();
 },
 close(){this.want=false;clearTimeout(this.timer);const w=this.ws;this.ws=null;this.ready=false;if(w)w.close();this.refresh()},
 send(m){if(!this.ready)return false;this.ws.send(JSON.stringify(m));return true},
 refresh(){this.panel();if(Ctl.view==='play'&&this.mine()){Play.mbar();this.status();Board.render()}},
 mine(){return Play.started&&Play.opt&&Play.opt.mode==='online'},
 message(m){
  if(m.t==='game'){this.waiting=null;store.set('online',!m.over);this.apply(m);this.panel()}
  else if(m.t==='waiting'){this.waiting=m;store.set('online',true);this.panel()}
  else if(m.t==='idle'){
   this.waiting=null;store.set('online',false);
   if(this.mine()){
    if(!Play.over){Play.leave();toast('Партия закрыта сервером')}
    else if(this.snap){this.snap.rival.left=true;this.refresh()}
   }
   this.panel();
  }else if(m.t==='err')toast(m.m);
  else if(m.t==='denied'){this.close();toast('Telegram не подтвердил вход. Открой игру заново.')}
  else if(m.t==='replaced'){this.close();toast('Игра открыта на другом устройстве')}
 },
 /* ---- кнопки лобби ---- */
 ask(m){
  const why=this.blocked();if(why)return toast(why);
  this.connect();if(!this.send(m))toast('Подключаюсь к серверу… нажми ещё раз через секунду');
 },
 cancel(){this.send({t:'cancel'});this.waiting=null;store.set('online',false);this.panel()},
 /* началась партия с ботом или вдвоём: из очереди и онлайн-партии выходим */
 release(){if(this.waiting)this.cancel();if(this.mine())this.leave()},
 leave(){this.send({t:'leave'});this.snap=null;store.set('online',false)},
 panel(){
  const box=$('#onlineBox');if(!box)return;
  const on=$('#mode').value==='online';$('#setup').classList.toggle('net',on);
  if(!on){box.innerHTML='';return}
  const why=this.blocked(),w=this.waiting,typed=$('#roomCode')?$('#roomCode').value:'';
  const html=why?`<div class="card"><p class="note">${why}</p></div>`
   :w?(w.kind==='room'?`<div class="card wait"><small>Код комнаты — отправь другу</small><b class="code">${esc(w.code)}</b><small>Друг вводит его в «Мультиплеере» и нажимает «Войти»</small><div class="row"><button data-o="copy" class="primary">Скопировать</button><button data-o="cancel">Отменить</button></div></div>`
     :`<div class="card wait"><i class="spin"></i><b>Ищу соперника…</b><small>Партия начнётся, когда кто-нибудь выберет такой же контроль времени</small><button data-o="cancel">Отменить</button></div>`)
   :`<button class="primary big" data-o="find">Найти соперника</button><div class="row"><button data-o="create">Создать комнату</button></div><div class="join"><input id="roomCode" maxlength="5" placeholder="КОД" autocomplete="off" autocapitalize="characters"><button data-o="join">Войти</button></div><small class="muted netstate">${this.ready?'● На связи':'Подключаюсь к серверу…'}</small>`;
  if(box.dataset.html===html&&box.innerHTML)return;box.dataset.html=html;box.innerHTML=html;
  if($('#roomCode'))$('#roomCode').value=typed;
  const act={
   find:()=>this.ask({t:'find',tc:$('#tc').value}),
   create:()=>this.ask({t:'create',tc:$('#tc').value,color:$('#color').value}),
   join:()=>{const code=$('#roomCode').value.trim();if(code.length<5)return toast('Введи код из 5 символов');this.ask({t:'join',code})},
   copy:()=>copy(w.code),cancel:()=>this.cancel()};
  box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>act[b.dataset.o]());
 },
 /* ---- партия ---- */
 apply(s){
  const fresh=!this.mine()||Play.opt.gid!==s.id,prev=fresh?null:this.snap;this.snap=s;s.at=Date.now();
  const players=[s.players.w,s.players.b].map(p=>this.safe(p));
  if(fresh){
   Play.stop();$('#modal').classList.remove('on');$('#party').classList.remove('on');
   Play.opt={mode:'online',color:s.you,tc:s.tc,level:4,gid:s.id,players};
   Play.line=new Line();for(const u of s.moves)Play.line.push(u);
   Play.id='o'+s.id;Play.over=null;Play.assisted=false;Play.started=true;Play.ply=Play.line.list.length;Board.pre=null;Board.sel=-1;Board.moves=[];Board.flip=s.you==='b';
  }else{
   Play.opt.players=players;
   const have=Play.line.list.map(x=>x.uci),prefix=have.every((u,i)=>s.moves[i]===u);
   const follow=Play.ply===have.length;
   if(!prefix){Play.line=new Line();for(const u of s.moves)Play.line.push(u);Play.ply=Play.line.list.length;Board.pre=null}
   else for(const u of s.moves.slice(have.length)){
    const mine=Play.counts()&&Play.line.g.turn===Play.human(),r=Play.line.push(u);if(!r)break;
    if(mine)Meta.event('move',{capture:!!r.m.c,check:Play.line.g.inCheck(),castle:r.m.fl===4||r.m.fl===8,promo:!!r.m.pr});
    if(follow)Play.ply++;moveSound(Play.line.g,r.m);
   }
  }
  if(!Play.over)Play.clock=s.clock&&{t:s.clock.t.slice(),inc:s.clock.inc,since:s.clock.run?Date.now():null};
  if(fresh&&Ctl.view!=='play')Ctl.go('play');
  if(fresh&&!s.over){sound('end');toast(`Партия началась: ты играешь ${s.you==='w'?'белыми':'чёрными'}`)}
  if(s.over&&!Play.over){
   $('#modal').classList.remove('on');
   if(fresh){Play.over=this.result(s);if(Ctl.view==='play')Play.show()}
   else Play.finish(s.over.winner,s.over.reason,s.over.aborted);
  }else if(Ctl.view==='play'){
   Play.show();
   const p=Board.pre;
   if(p&&!s.over&&Play.line.g.turn===Play.human()){Board.pre=null;if(Play.line.g.moves().some(m=>m.f===p.f&&m.t===p.t))Board.tryMove(p.f,p.t,Play.canMove());else Board.render()}
  }
  if(!s.over&&s.draw==='theirs'&&this.offered!==s.id+':'+s.moves.length){
   this.offered=s.id+':'+s.moves.length;
   modal('Ничья?','Соперник предлагает ничью.',[['Согласен',()=>this.send({t:'draw',gid:s.id}),1],['Играем дальше',()=>this.send({t:'draw',gid:s.id,no:1})]]);
  }
  if(prev&&s.over){
   if(s.rematch.theirs&&!prev.rematch.theirs){toast('Соперник зовёт на реванш');if($('#party.on'))$('#party .row button:nth-child(2)').textContent='Принять реванш'}
   if(s.rival.left&&!prev.rival.left)toast('Соперник вышел');
  }
  this.status();
 },
 result(s){const w=s.over.winner;return{winner:w,reason:s.over.reason,aborted:s.over.aborted,res:s.over.aborted?'—':{w:'1-0',b:'0-1',d:'1/2-1/2'}[w],title:this.title(w,s.over.aborted)}},
 title(w,aborted){return aborted?'Партия отменена':w==='d'?'Ничья':w===Play.opt.color?'Ты победил!':'Поражение'},
 status(){
  const s=this.snap,st=$('#status');if(!s||!this.mine()||Play.over||Ctl.view!=='play')return;
  const left=s.rival.back&&Math.max(0,Math.ceil((s.rival.back-(Date.now()-s.at))/1000));
  if(!this.ready)st.textContent='Нет связи, переподключаюсь…';
  else if(s.rival.back)st.textContent=`Соперник отключился, ждём ${left} с`;
  else if(s.draw==='mine')st.textContent='Ты предложил ничью';
  else if(Play.live())st.textContent=(Play.line.g.inCheck()?'Шах! ':'')+(Play.line.g.turn===Play.human()?'Твой ход.':'Ход соперника…');
 },
 /* ---- чужие данные: берём только то, что умеем показать ---- */
 safe(p){
  p=p||{};const e=p.equip||{},wear={};
  for(const k of['h','n','c'])wear[k]=Object.prototype.hasOwnProperty.call(Art.WEAR[k],e[k])?e[k]:'';
  return{id:String(p.id||''),name:String(p.name||'Игрок').slice(0,24),level:Math.max(1,p.level|0),wear};
 },
 async show(id){
  if(this.blocked()||!id)return;
  let p;try{p=(await this.api('player',{id})).player}catch(e){return toast(this.why(e))}
  const c=this.safe(p),n=x=>Math.max(0,Math.floor(+x)||0),s=p.stats||{},v=p.pvp||{};
  /* общие цифры — как в профиле игрока; сетевые партии — отдельной строкой */
  const total=x=>x===undefined?'—':n(x),cells=[['Победы',n(s.wins)],['Ничьи',total(s.draws)],['Поражения',total(s.losses)],['Задачи',n(s.puzzles)],['!! ходы',n(s.brills)],['Серия дней',n(s.streak)],['Место','#'+n(p.rank)]];
  const recent=(p.recent||[]).slice(0,4).map(g=>`<li><b class="r-${g.res==='w'?'w':g.res==='l'?'l':'d'}">${g.res==='w'?'Победа':g.res==='l'?'Поражение':'Ничья'}</b> против ${esc(String(g.name).slice(0,24))}</li>`).join('');
  Hub.party(`<div class="coachface">${Art.owl('calm',c.wear)}</div><h2>${esc(c.name)}</h2><p>Уровень ${c.level} · ${n(p.xp)} опыта</p><div class="stats">${cells.map(([a,b])=>`<div><b>${b}</b><small>${a}</small></div>`).join('')}</div><p class="netline">По сети: побед ${n(v.w)} · ничьих ${n(v.d)} · поражений ${n(v.l)}</p>${recent?`<ul class="recent">${recent}</ul>`:''}`,[['Закрыть',null,1]]);
 },
 /* ---- лидерборд ---- */
 board(){
  const el=$('#v-top .wrap'),head=Hub.head('Лидеры'),why=this.blocked();
  if(why){el.innerHTML=head+`<div class="card"><p class="note">${why}</p></div>`;return}
  const draw=()=>{
   const d=this.topData,mine=d.me;
   const row=(p,own)=>{const c=this.safe(p);return`<button class="lrow ${own?'me':''} p${p.rank|0}" data-p="${esc(c.id)}"><b class="place">${p.rank|0}</b><span class="coachface">${Art.owl('calm',c.wear)}</span><span class="grow"><b>${esc(c.name)}</b><small>${Math.floor(+p.xp)||0} опыта</small></span><span class="lv">ур. ${c.level}</span></button>`};
   /* отдельная карточка сверху нужна, только если себя в списке без прокрутки не видно */
   el.innerHTML=head+`<div class="mine"><small>Твоё место: ${mine.rank|0} из ${d.total|0}</small>${mine.rank>7?row(mine,true):''}</div><div class="ladder">${d.list.map(p=>row(p,p.id===mine.id)).join('')}</div>`;
   el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>this.show(b.dataset.p));
  };
  if(this.topData)draw();else el.innerHTML=head+'<div class="card"><p class="note">Загружаю таблицу…</p></div>';
  this.api('top').then(d=>{this.topData=d;this.me=d.me;if(Ctl.view==='top')draw()}).catch(e=>{if(Ctl.view==='top'&&!this.topData)el.innerHTML=head+`<div class="card"><p class="note">${this.why(e)}</p></div>`});
 },
 rankCard(){
  const m=this.me;
  return`<button class="card rankcard" data-go="top">${Art.ico('trophy')}<span class="grow"><b>${m?`Место в лидерборде: ${m.rank|0}`:'Место в лидерборде'}</b><small>${m?`всего игроков: ${m.total|0}`:this.blocked()||'Загружаю…'}</small></span></button>`;
 }
};
