/* CHEES.UP — расцветки и темы досок и фигур (все рисунки сделаны для этого приложения) */
const Skins=(()=>{
 /* [id, название, цена, светлое поле, тёмное поле] */
 const BOARDS=[['club','Орех',0,'#eadcc0','#9a6b47'],['blue','Небо',0,'#e2ebf2','#5f86a8'],['green','Луг',0,'#eef0d8','#6f8f5a'],['wood','Дерево',0,'#f0d9b5','#a9764f'],['violet','Сирень',0,'#e9e4f5','#7d6ba8'],['gray','Камень',0,'#dfe3e6','#74808a'],
  ['ocean','Океан',200,'#d6ecef','#3f7f93'],['candy','Карамель',200,'#fbe6ea','#c9708c'],['mint','Мята',250,'#e4f6ec','#58a888'],['coral','Коралл',250,'#fde8dc','#d9705a'],['choco','Шоколад',300,'#d9bfa3','#6b432f'],['graphite','Графит',350,'#a9adb3','#4a4e55'],['night','Полночь',400,'#8f9bb8','#3b4563'],['gold','Золотой зал',600,'#fbecc0','#b58a2e']];
 /* [id, название, цена, белые: свет/середина/тень, чёрные: свет/середина/тень] */
 const PIECES=[['classic','Классика',0,'#fff #f6f5f1 #c6c3bb','#646a70 #43484d #24272b'],['amber','Янтарь',200,'#fff6d8 #f8dc92 #d3a24a','#8a5434 #603620 #34190e'],['ruby','Рубин и лёд',250,'#ffffff #e4f4fb #a9cfe0','#c4505a #95303d #561620'],
  ['emerald','Изумруд',250,'#fbfff5 #e6f2d8 #b3cd9c','#3f9a6c #23704a #0e3f28'],['sapphire','Сапфир',250,'#ffffff #eef1fb #bcc6e6','#5575d0 #324f9f #172a5c'],['amethyst','Аметист',300,'#fdf8ff #eedcf7 #c7a6dc','#8a5cb4 #643a8c #371c52'],['rose','Роза',300,'#fff8f8 #ffdfe4 #e8a7b5','#a8546e #7c344e #461a2a'],['copper','Медь',300,'#fff4ea #f6d3b5 #d29a72','#a5603a #7a4022 #441f0e'],
  ['jade','Нефрит',350,'#f4fffb #cdeee2 #8fcab5','#2f6f73 #1b4d52 #0a2a2e'],['sunset','Закат',350,'#fffbe0 #ffd98a #f29b55','#8e3f7e #632660 #341135'],['lagoon','Лагуна',350,'#efffff #bdf1ee #74cbd0','#2c5f8e #1a4068 #0b213a'],['candy','Леденец',400,'#ffffff #ffd9ef #f59ccd','#3fa9c9 #23809f #0f4a60'],['steel','Сталь',450,'#f5f8fa #cfd9df #8fa0ab','#59626e #363d47 #171b21'],['royal','Золото и уголь',600,'#fff7c9 #f6cf52 #b88718','#4a4640 #26231f #0d0c0a']];
 const THEME_PRICE=500,SET_PRICE=800;

 /* ---------- темы: цвета полей и фигур ---------- */
 const T={
  zombie:{n:'Зомби-апокалипсис',d:'Грязь, трещины, слизь и кости',l:'#b7bd92',dk:'#5b4a35',w:'#eef6c4 #bdd47c #7f9a47',b:'#8d6a8f #5c3f63 #2c1c33',line:['#25300f','#0f0712'],det:['#4a2414','#a8e05a']},
  space:{n:'Космос',d:'Звёзды, кратеры и орбиты',l:'#9d9ac4',dk:'#171a3d',w:'#ffffff #d5e6ff #8aa9dd',b:'#6a55b8 #3d2c82 #160f3d',line:['#1c2b55','#05031a'],det:['#2f6fd6','#7ff3ff']},
  pirate:{n:'Пираты',d:'Палуба, гвозди и чёрные флаги',l:'#d9b27a',dk:'#7d4e2b',w:'#fffdf0 #efe0bb #c3a870',b:'#6e4a33 #432a1c #1f120b',line:['#3a2412','#0f0704'],det:['#b0302a','#f2c14e']},
  ice:{n:'Ледяное королевство',d:'Снег, наст и ледяные грани',l:'#e9f6fc',dk:'#6ea9cc',w:'#ffffff #dff6ff #9fd6ee',b:'#4b86c4 #275a95 #0d2c55',line:['#22597d','#06182f'],det:['#3f9fd0','#c9f4ff']},
  lava:{n:'Вулкан',d:'Пепел, базальт и раскалённые трещины',l:'#bfa99a',dk:'#35252a',w:'#fff1e4 #dcc3b4 #a58576',b:'#4d3b42 #271b21 #0d070a',line:['#3b1d14','#000000'],det:['#d9461c','#ff9a1f']},
  egypt:{n:'Древний Египет',d:'Песчаник, знаки и лазурит',l:'#ecd9a0',dk:'#b5743c',w:'#fff6c8 #f2cd63 #bd8c24',b:'#3f67b0 #1f3f80 #0a1a42',line:['#5a3a0a','#050c24'],det:['#14877f','#f4c542']},
  cyber:{n:'Киберпанк',d:'Неон, платы и ночной город',l:'#8f8bb0',dk:'#1b1430',w:'#ffffff #e9e4ff #b3a6e0',b:'#3a3358 #1b1630 #07050f',line:['#3d1e66','#007f99'],det:['#ff2fb3','#00e5ff']},
  sakura:{n:'Сакура',d:'Татами, розовое дерево и лепестки',l:'#f3e6cf',dk:'#b5667a',w:'#ffffff #fdeef0 #e3bcc4',b:'#6d2f3c #431924 #1d080f',line:['#5a2634','#12040a'],det:['#e0668a','#ff9fbd']}
 };

 /* ---------- текстуры досок ---------- */
 function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
 const P=(d,stroke,w,o=1,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,fill,o=1)=>`<circle cx="${x|0}" cy="${y|0}" r="${r.toFixed(1)}" fill="${fill}" opacity="${o}"/>`;
 const crack=(R,x,y,color,w,o)=>{let a=x+R()*60+10,b=y+R()*20,d=`M${a|0} ${b|0}`;for(let i=0;i<4;i++){a+=R()*36-18;b+=R()*18+4;d+=`L${a|0} ${b|0}`;if(i===1)d+=`l${(R()*28-14)|0} ${(R()*12)|0}M${a|0} ${b|0}`}return P(d,color,w,o)};
 const dots=(R,x,y,n,color,r,o)=>{let s='';for(let i=0;i<n;i++)s+=C(x+R()*94+3,y+R()*94+3,r*(.4+R()),color,o);return s};
 const SQUARE={
  zombie(R,x,y,d){let s=dots(R,x,y,9,d?'#2e2316':'#6f7a4c',4,.45);if(R()<.45)s+=crack(R,x,y,d?'#1d150c':'#4f5535',3,.65);
   if(R()<.2){const a=x+20+R()*50,b=y+55+R()*25;s+=`<g transform="translate(${a|0} ${b|0}) rotate(${(R()*80-40)|0})" opacity=".55" fill="#ece6cd"><rect x="-15" y="-3" width="30" height="6"/><circle cx="-15" cy="-4" r="4.5"/><circle cx="-15" cy="4" r="4.5"/><circle cx="15" cy="-4" r="4.5"/><circle cx="15" cy="4" r="4.5"/></g>`}
   if(R()<.22)s+=P(`M${x} ${y}h100v8q-8 2-12 14t-12 2q-4-12-16-9t-14 14q-8 6-12-5q-3-14-18-12t-16-4Z`,'none',0,.55,'#76c433');
   return s},
  space(R,x,y,d){if(d){let s=dots(R,x,y,12,'#ffffff',1.6,.75);if(R()<.18){const a=x+25+R()*50,b=y+25+R()*50;s+=P(`M${a-9} ${b}H${a+9}M${a} ${b-9}V${b+9}`,'#bfe9ff',2,.8)}if(R()<.12)s+=C(x+50,y+50,34,'#7a4fd0',.28);return s}
   let s='';for(let i=0;i<4;i++){const a=x+12+R()*76,b=y+12+R()*76,r=4+R()*11;s+=C(a,b,r,'#6f6b9c',.5)+C(a+r*.18,b+r*.18,r*.7,'#b9b6da',.6)}return s},
  pirate(R,x,y,d){const c=d?'#4a2a14':'#a8783f';let s='';for(const k of[0,50]){s+=P(`M${x} ${y+k+1}h100`,c,2.5,.8)+P(`M${x} ${y+k+14+R()*8}q30 ${(R()*16-8)|0} 55 0t45 2M${x} ${y+k+34+R()*6}q35 ${(R()*14-7)|0} 62 1t38-3`,c,1.6,.55)+C(x+8,y+k+10,3,'#2b1a0d',.7)+C(x+92,y+k+40,3,'#2b1a0d',.7)}
   if(R()<.18){const a=x+30+R()*40,b=y+25+R()*40;s+=`<ellipse cx="${a|0}" cy="${b|0}" rx="9" ry="5" fill="none" stroke="${c}" stroke-width="2.5"/>`}return s},
  ice(R,x,y,d){let s='';for(let i=0;i<3;i++)s+=`<path d="M${x+R()*100|0} ${y}L${x+100} ${y+R()*100|0}L${x+R()*60|0} ${y+R()*60+40|0}Z" fill="#fff" opacity="${d?.13:.55}"/>`;
   if(R()<.4)s+=crack(R,x,y,d?'#dff4ff':'#7fb9d8',1.8,.8);if(R()<.2){const a=x+25+R()*50,b=y+25+R()*50;let p='';for(let k=0;k<3;k++){const an=k*Math.PI/3;p+=`M${(a-Math.cos(an)*13)|0} ${(b-Math.sin(an)*13)|0}L${(a+Math.cos(an)*13)|0} ${(b+Math.sin(an)*13)|0}`}s+=P(p,d?'#fff':'#5aa6cc',2,.65)}return s},
  lava(R,x,y,d){let s=dots(R,x,y,10,d?'#0d0709':'#7d675c',4,.5);if(d){if(R()<.6){const seed=R()*1e6|0;s+=crack(rng(seed+1),x,y,'#ff5a14',7,.4)+crack(rng(seed+1),x,y,'#ffc23a',2.2,.95)}}else if(R()<.45)s+=crack(R,x,y,'#6a4a3e',2.4,.7);if(d&&R()<.25)s+=C(x+R()*90+5,y+R()*90+5,3.5,'#ff8a1f',.8);return s},
  egypt(R,x,y,d){const c=d?'#6f3f18':'#b58c45';let s=dots(R,x,y,14,c,1.8,.45)+P(`M${x+3} ${y+3}h94v94h-94Z`,c,2.5,.55);
   if(R()<.3){const a=(x+50)|0,b=(y+50)|0,g=R()*4|0;s+=P([`M${a} ${b-4}c-18-26 18-26 0 0v30M${a-16} ${b}h32`,`M${a-24} ${b}q24-24 48 0q-24 18-48 0M${a-3} ${b+8}l-6 18M${a+8} ${b+7}q8 18 18 12`,`M${a-22} ${b+20}L${a} ${b-22}L${a+22} ${b+20}ZM${a-11} ${b-1}h22M${a-17} ${b+10}h34`,`M${a-24} ${b-10}l12 8 12-8 12 8 12-8M${a-24} ${b+10}l12 8 12-8 12 8 12-8`][g],c,4,.55)}return s},
  cyber(R,x,y,d){const c=d?(R()<.5?'#00e5ff':'#ff2fb3'):'#4a3f78';let s=P(`M${x+1} ${y+1}h98v98h-98Z`,d?'#6d4bd0':'#5c548a',1.5,.5);
   for(let i=0;i<2;i++){if(R()<.7){const a=x+10+(R()*5|0)*14,b=y+10+(R()*5|0)*14,e=x+90-(R()*3|0)*14,f=y+90-(R()*3|0)*14;s+=P(`M${a} ${b}H${e}L${e+6} ${b+6}V${f}`,c,2,d?.6:.45)+C(a,b,3.5,c,d?.9:.6)+C(e+6,f,3.5,c,d?.9:.6)}}return s},
  sakura(R,x,y,d){let s='';if(d)for(let i=0;i<4;i++)s+=P(`M${x} ${y+14+i*24+R()*6|0}q30 ${(R()*12-6)|0} 55 0t45 1`,'#7c3a4e',1.8,.5);else for(let i=0;i<9;i++)s+=P(`M${x+4} ${y+6+i*11}h92`,'#cdb78e',1.5,.55);
   const n=R()<.35?(R()*3|0)+1:0;for(let i=0;i<n;i++){const a=x+15+R()*70,b=y+15+R()*70;s+=`<path transform="translate(${a|0} ${b|0}) rotate(${R()*360|0})" d="M0 10C-11 4-10-9-3-11L0-6L3-11C10-9 11 4 0 10Z" fill="${d?'#ffc1d3':'#ee90ab'}" opacity=".75"/>`}return s}
 };
 const cache={};
 /* картинка всей доски 8×8; рисунок одинаковый при каждом запуске */
 function texture(id){
  if(!cache[id]){
   const t=T[id],R=rng(Object.keys(T).indexOf(id)*7919+101);let body='';
   for(let r=0;r<8;r++)for(let f=0;f<8;f++){const d=(r+f)&1,x=f*100,y=r*100;body+=`<rect x="${x}" y="${y}" width="100" height="100" fill="${d?t.dk:t.l}"/>`+SQUARE[id](R,x,y,d)}
   const clip='<defs><clipPath id="c"><rect width="800" height="800"/></clipPath></defs>';
   cache[id]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">${clip}<g clip-path="url(#c)">${body}</g></svg>`)}")`;
  }
  return cache[id];
 }

 /* ---------- украшения фигур: внутри силуэта (inside) и поверх (top) ---------- */
 const DECOR={
  zombie:(c,d)=>({inside:C(37,34,7,c?'#2c4a1e':'#6f8f2c',.55)+C(63,60,10,c?'#2c4a1e':'#6f8f2c',.5)+C(35,86,6,'#7a2e2a',.6)+C(70,40,5,'#7a2e2a',.45)+P('M30 68L70 54',d,2.6)+P('M36 61l5 9M47 57l5 9M58 54l5 9',d,2.2),
   top:P('M28 94q0 8 4 8t4-8M62 94q0 5 3 5t3-5',c?'#8fd43a':'#5fa024',3.5,1,'#8fd43a')+C(58,35,4.2,'#e8322a')+C(59,34,1.3,'#ffd0c0')}),
  space:(c,d)=>({inside:(c?[[40,30],[60,46],[35,66],[66,72],[30,88],[70,88],[50,56],[48,18]]:[[38,62],[64,40]]).map(([x,y],i)=>C(x,y,1.4+(i%3)*.7,'#fff')).join('')+P('M10 72Q50 52 90 66',d,4,.8)+P('M10 80Q50 60 90 74',d,1.6,.8),
   top:`<ellipse cx="50" cy="73" rx="40" ry="9" transform="rotate(-9 50 73)" fill="none" stroke="${d}" stroke-width="2.4" stroke-dasharray="62 40" stroke-dashoffset="8"/>`+C(86,66,4,c?'#ffd84d':'#ff8a3d')}),
  pirate:(c,d)=>({inside:P('M0 30h100M0 44h100M0 58h100M0 72h100',c?'#1a0d06':'#b39a68',1.4,.55)+`<rect x="0" y="76" width="100" height="9" fill="${d}"/>`,
   top:`<g transform="translate(50 88)"><path d="M-11-5L11 6M11-5L-11 6" stroke="#f6f0dc" stroke-width="2.6" stroke-linecap="round"/><circle cy="-2" r="5.6" fill="#f6f0dc" stroke="#241309" stroke-width="1.2"/><rect x="-3" y="1" width="6" height="4" fill="#f6f0dc"/><circle cx="-2.1" cy="-2.4" r="1.4" fill="#241309"/><circle cx="2.1" cy="-2.4" r="1.4" fill="#241309"/></g>`}),
  ice:(c,d)=>({inside:`<path d="M50 0L22 60L46 74Z" fill="#fff" opacity="${c?.2:.65}"/><path d="M100 22L55 52L82 96Z" fill="#fff" opacity="${c?.14:.5}"/>`+P('M34 40l12 16-6 14M62 62l10 20',d,1.8,.9),
   top:`<path d="M28 76h44l-3 4-3 10-4-9-5 5-4 12-4-11-5 4-4-7-5 8-3-9Z" fill="${c?'#bfeaff':'#ffffff'}" stroke="${c?'#0d3a63':'#4a93bb'}" stroke-width="1.4" stroke-linejoin="round"/>`}),
  lava:(c,d)=>({inside:P('M44 8l8 18-10 14 12 14-8 14 10 12-6 20M28 82l14-8M70 90l-14-12M66 36l-14 18',d,6,.4)+P('M44 8l8 18-10 14 12 14-8 14 10 12-6 20M28 82l14-8M70 90l-14-12M66 36l-14 18',c?'#ffd54a':'#ff7a1a',2.2),
   top:C(22,74,2.2,'#ff9a1f')+C(80,56,1.8,'#ffd54a')+C(75,70,1.3,'#ff6a1a')}),
  egypt:(c,d)=>({inside:`<g fill="${d}"><rect y="62" width="100" height="5"/><rect y="71" width="100" height="2.5"/><rect y="86" width="100" height="4"/></g>`+P('M0 24L50 44L100 24M0 34L50 54L100 34',d,3,.75),
   top:`<g transform="translate(50 52)"><path d="M-10 0Q0-9 10 0Q0 7-10 0Z" fill="#fff6d6" stroke="${c?'#f4c542':'#12403d'}" stroke-width="1.6"/><circle r="3" fill="${c?'#0a1a42':'#0f6b64'}"/></g>`}),
  cyber:(c,d)=>({inside:P('M20 88H40L46 82V64M80 80H62L56 72V40M30 30H44L50 38',d,2.2)+C(46,64,3,d)+C(56,40,3,d)+C(30,30,3,d)+P('M0 93h100',c?'#ff2fb3':'#00a8d6',2.6),
   top:`<rect x="37" y="76.5" width="26" height="4.6" rx="2.3" fill="${d}"/>`}),
  sakura:(c,d)=>{const fl=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0C-6-3-7-11-2-12L0-9L2-12C7-11 6-3 0 0Z" fill="${d}"/>`).join('')}<circle r="2" fill="#ffe08a"/></g>`;
   return{inside:P('M24 94C40 80 40 62 58 54S70 36 66 28',c?'#c98a5a':'#8a5a48',2,.8),top:fl(39,68,.75)+fl(61,50,.62)+fl(66,87,.55)}}
 };

 const find=(list,id)=>list.find(x=>x[0]===id);
 /* оформление набора фигур: id расцветки или t_<тема> */
 function pieceLook(id){
  if(id.startsWith('t_')&&T[id.slice(2)]){const k=id.slice(2),t=T[k];return{stops:[t.w.split(' '),t.b.split(' ')],line:t.line,det:t.det,decor:DECOR[k]}}
  const s=find(PIECES,id)||PIECES[0];return{stops:[s[3].split(' '),s[4].split(' ')],line:['#2b2f33','#0e1114'],det:['#2b2f33','#c9d1d9'],decor:null};
 }
 const boardLook=id=>{if(id.startsWith('t_')&&T[id.slice(2)]){const k=id.slice(2);return{l:T[k].l,d:T[k].dk,tex:k}}const b=find(BOARDS,id)||BOARDS[0];return{l:b[3],d:b[4],tex:null}};
 return{BOARDS,PIECES,THEMES:T,THEME_PRICE,SET_PRICE,texture,pieceLook,boardLook};
})();
