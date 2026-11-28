/* Профили и лидерборд. Опыт и достижения присылает приложение, сетевые победы считает сервер. */
const int=(v,max=1e6)=>Math.max(0,Math.min(max,Math.floor(Number(v))||0));
const key=v=>typeof v==='string'&&/^[a-z0-9_]{0,24}$/i.test(v)?v:'';
export const cleanName=v=>String(v||'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
/* та же формула уровней, что в js/meta.js */
export function level(xp){let l=1,need=100;while(xp>=need){xp-=need;l++;need=100+(l-1)*40}return l}

export class Players{
 constructor(storage){this.storage=storage;this.map=new Map();this.order=null}
 async load(){for(const[,p]of await this.storage.list({prefix:'p:'}))this.map.set(p.id,p)}
 save(p){this.map.set(p.id,p);this.order=null;return this.storage.put('p:'+p.id,p)}
 async update(user,data){
  const old=this.map.get(user.id),d=data&&typeof data==='object'?data:null;
  const p=old?{...old}:{id:user.id,name:'',xp:0,equip:{},stats:{},pvp:{w:0,l:0,d:0},recent:[],since:Date.now()};
  if(d){
   p.name=cleanName(d.name)||cleanName(user.name)||'Игрок';
   p.xp=int(d.xp,1e7);
   const e=d.equip||{},s=d.stats||{};
   p.equip={h:key(e.h),n:key(e.n),c:key(e.c),p:key(e.p)};
   p.stats={wins:int(s.wins),draws:int(s.draws),losses:int(s.losses),puzzles:int(s.puzzles),brills:int(s.brills),streak:int(s.streak,1e4),best:int(s.best,1e4)};
  }else if(!p.name)p.name=cleanName(user.name)||'Игрок';
  if(!old||JSON.stringify(old)!==JSON.stringify(p))await this.save(p);
  return p;
 }
 ranking(){
  if(!this.order){this.order=[...this.map.values()].sort((a,b)=>b.xp-a.xp||b.pvp.w-a.pvp.w||a.since-b.since);this.ranks=new Map(this.order.map((p,i)=>[p.id,i+1]))}
  return this.order;
 }
 rank(id){this.ranking();return this.ranks.get(id)||0}
 /* то, что видно другим игрокам */
 card(id){const p=this.map.get(id);return p&&{id,name:p.name,level:level(p.xp),equip:p.equip}}
 profile(id){const p=this.map.get(id);return p&&{...this.card(id),xp:p.xp,stats:p.stats,pvp:p.pvp,recent:p.recent,since:p.since,rank:this.rank(id),total:this.map.size}}
 top(id){return{list:this.ranking().slice(0,100).map((p,i)=>({...this.card(p.id),xp:p.xp,rank:i+1})),me:this.profile(id),total:this.map.size}}
 async result(ids,winner,reason){
  for(let c=0;c<2;c++){
   const p=this.map.get(ids[c]);if(!p)continue;
   const res=winner==='d'?'d':winner==='wb'[c]?'w':'l',rival=this.map.get(ids[c^1]);
   await this.save({...p,pvp:{...p.pvp,[res]:p.pvp[res]+1},recent:[{res,vs:ids[c^1],name:rival?rival.name:'?',reason,at:Date.now()},...p.recent].slice(0,8)});
  }
 }
}
