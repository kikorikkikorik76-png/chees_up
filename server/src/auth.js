/* Проверка подписи Telegram: только она доказывает, кто именно подключился */
const enc=new TextEncoder();
async function hmac(key,msg){
 const k=await crypto.subtle.importKey('raw',key,{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(msg)));
}
export async function sign(params,token){
 const check=[...params].filter(([k])=>k!=='hash').map(([k,v])=>k+'='+v).sort().join('\n');
 const secret=await hmac(enc.encode('WebAppData'),token);
 return [...await hmac(secret,check)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
const MAX_AGE=3*86400;
export async function verify(init,token,now=Date.now()){
 if(typeof init!=='string'||!init||init.length>4096)return null;
 const p=new URLSearchParams(init),hash=p.get('hash')||'',good=await sign(p,token);
 let diff=hash.length^good.length;for(let i=0;i<good.length;i++)diff|=good.charCodeAt(i)^hash.charCodeAt(i);
 if(diff)return null;
 const age=now/1000-Number(p.get('auth_date'));if(!(age<MAX_AGE))return null;
 try{const u=JSON.parse(p.get('user'));return u&&Number.isSafeInteger(u.id)?{id:String(u.id),name:[u.first_name,u.last_name].filter(Boolean).join(' ')}:null}catch(e){return null}
}
