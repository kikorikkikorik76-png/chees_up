/* CHEES.UP — расцветки и темы досок и фигур (все рисунки сделаны для этого приложения) */
const Skins=(()=>{
 /* [id, название, цена, светлое поле, тёмное поле] */
 const BOARDS=[['club','Орех',0,'#eadcc0','#9a6b47'],['blue','Небо',0,'#e2ebf2','#5f86a8'],['green','Луг',0,'#eef0d8','#6f8f5a'],['wood','Дерево',0,'#f0d9b5','#a9764f'],['violet','Сирень',0,'#e9e4f5','#7d6ba8'],['gray','Камень',0,'#dfe3e6','#74808a'],
  ['ocean','Океан',200,'#d6ecef','#3f7f93'],['candy','Карамель',200,'#fbe6ea','#c9708c'],['mint','Мята',250,'#e4f6ec','#58a888'],['coral','Коралл',250,'#fde8dc','#d9705a'],['choco','Шоколад',300,'#d9bfa3','#6b432f'],['graphite','Графит',350,'#a9adb3','#4a4e55'],['night','Полночь',400,'#8f9bb8','#3b4563'],['gold','Золотой зал',600,'#fbecc0','#b58a2e'],
  ['sand','Песок',200,'#f4e8c9','#c9a66b'],['olive','Олива',200,'#e8e6c4','#8c8a4a'],['sky','Рассвет',250,'#fdeedd','#7fa7d0'],['plum','Слива',250,'#ead9e6','#80456f'],['teal','Бирюза',250,'#d8f2ee','#2f8d86'],['rust','Ржавчина',300,'#eed6c2','#a44f2a'],['steelblue','Сталь',300,'#d5dde6','#4d6277'],['lemon','Лимон',300,'#fdf7c4','#d9a928'],
  ['berry','Ягода',350,'#f8dbe4','#a8385f'],['forestb','Чаща',350,'#cfe0c3','#3d6140'],['ink','Чернила',350,'#c7cbe6','#323a78'],['peach','Персик',350,'#ffeadb','#ee9a6c'],['mono','Чёрно-белая',400,'#f2f2f2','#555555'],['wine','Бордо',400,'#e6cfc4','#6e2430'],['aurora','Сияние',500,'#c9f5df','#4a4f9c'],['ruby','Рубиновый зал',700,'#f3d8c4','#8e1f2f']];
 /* [id, название, цена, белые: свет/середина/тень, чёрные: свет/середина/тень] */
 const PIECES=[['classic','Классика',0,'#fff #f6f5f1 #c6c3bb','#646a70 #43484d #24272b'],['amber','Янтарь',200,'#fff6d8 #f8dc92 #d3a24a','#8a5434 #603620 #34190e'],['ruby','Рубин и лёд',250,'#ffffff #e4f4fb #a9cfe0','#c4505a #95303d #561620'],
  ['emerald','Изумруд',250,'#fbfff5 #e6f2d8 #b3cd9c','#3f9a6c #23704a #0e3f28'],['sapphire','Сапфир',250,'#ffffff #eef1fb #bcc6e6','#5575d0 #324f9f #172a5c'],['amethyst','Аметист',300,'#fdf8ff #eedcf7 #c7a6dc','#8a5cb4 #643a8c #371c52'],['rose','Роза',300,'#fff8f8 #ffdfe4 #e8a7b5','#a8546e #7c344e #461a2a'],['copper','Медь',300,'#fff4ea #f6d3b5 #d29a72','#a5603a #7a4022 #441f0e'],
  ['jade','Нефрит',350,'#f4fffb #cdeee2 #8fcab5','#2f6f73 #1b4d52 #0a2a2e'],['sunset','Закат',350,'#fffbe0 #ffd98a #f29b55','#8e3f7e #632660 #341135'],['lagoon','Лагуна',350,'#efffff #bdf1ee #74cbd0','#2c5f8e #1a4068 #0b213a'],['candy','Леденец',400,'#ffffff #ffd9ef #f59ccd','#3fa9c9 #23809f #0f4a60'],['steel','Сталь',450,'#f5f8fa #cfd9df #8fa0ab','#59626e #363d47 #171b21'],['royal','Золото и уголь',600,'#fff7c9 #f6cf52 #b88718','#4a4640 #26231f #0d0c0a'],
  ['lime','Лайм',200,'#fdffe8 #e4f59a #acc845','#4d6b1f #324a10 #172404'],['sandp','Песчаные',200,'#fffaf0 #f1ddb4 #c7a56c','#7a5a34 #543b1c #2c1d0b'],['coralp','Коралл',250,'#fff6f2 #ffd2c2 #f0917a','#a53d32 #7a241e #430f0c'],['mintp','Мятные',250,'#f7fffb #d3f8e6 #94d9b9','#2e7a5e #19553f #082d20'],
  ['lilac','Лиловые',250,'#fcfaff #e6defc #b9a9ea','#5a47a8 #3d2e7c #1f1644'],['sunny','Солнечные',300,'#fffef0 #fff09a #f2c52e','#a8641a #7a4408 #422400'],['skyp','Небесные',300,'#f8fdff #d6efff #96ccf2','#1f6fa8 #0e4c7a #04283f'],['wine','Вино',300,'#fff5f0 #f3d3cc #cf9a92','#7a1f33 #551020 #2c050e'],
  ['silver','Серебро',350,'#ffffff #e6e9ee #aab2bd','#3c4048 #23262c #0b0c0f'],['bronze','Бронза',350,'#fdf0dc #e8c391 #ae7d46','#6b4524 #452a12 #211205'],['neonp','Неон',400,'#faffff #b6fff4 #35e6d0','#c0249e #8a0f70 #46033a'],['toxic','Токсик',400,'#fbffef #d8ff6a #8fd414','#5b2a8a #3d1565 #1d0636'],
  ['fire','Пламя',450,'#fff8d8 #ffc84a #f2761a','#8e1c10 #620a05 #300200'],['frost','Иней',450,'#ffffff #e8fbff #b4dde8','#3d5a73 #243b52 #0e1b29'],['pearlp','Перламутр',550,'#fffdfd #f6e9fb #cfe6f0','#6a5f7d #463d57 #221d2c'],['emperor','Император',700,'#fffbe6 #f8dd7a #c99a22','#6a1a52 #460c34 #230318']];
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
  sakura:{n:'Сакура',d:'Татами, розовое дерево и лепестки',l:'#f3e6cf',dk:'#b5667a',w:'#ffffff #fdeef0 #e3bcc4',b:'#6d2f3c #431924 #1d080f',line:['#5a2634','#12040a'],det:['#e0668a','#ff9fbd']},
  sweets:{n:'Сладкое царство',d:'Глазурь, посыпка и леденцы',l:'#ffe3ef',dk:'#8a4f3d',w:'#ffffff #ffe6f1 #f7a8cb',b:'#9a5f45 #6b3a28 #35180e',line:['#8a2f5c','#2a0f08'],det:['#e8468a','#7fe3d0']},
  deep:{n:'Подводный мир',d:'Волны, пузыри и ракушки',l:'#a9e4df',dk:'#14607a',w:'#f4fffb #c4f2e4 #7ccdbb',b:'#1f5f8a #0d3b60 #031a2f',line:['#0d4d55','#010c18'],det:['#ff7f6a','#ffd166']},
  jungle:{n:'Джунгли',d:'Листья, лианы и тропы',l:'#d6d79a',dk:'#3f6b34',w:'#fffbe0 #efe3a0 #c0a850',b:'#3f7a3a #215422 #0a2a0c',line:['#3a3410','#031505'],det:['#d8571f','#ffd23f']},
  halloween:{n:'Хэллоуин',d:'Тыквы, паутина и луна',l:'#f4a03c',dk:'#2d1b3d',w:'#fff6e6 #ffd59a #e8933a',b:'#5a3a78 #351f4c #160a22',line:['#4a2506','#07020c'],det:['#6a2f9c','#ff8a1f']},
  newyear:{n:'Новый год',d:'Ёлки, гирлянды и снег',l:'#f3f7f4',dk:'#1f6a47',w:'#ffffff #fbeaea #e0b4b4',b:'#c73a3a #8f1c22 #480a0e',line:['#7a1c22','#220204'],det:['#c8272f','#ffd24a']},
  steampunk:{n:'Стимпанк',d:'Шестерни, латунь и заклёпки',l:'#d2b483',dk:'#4e3a2c',w:'#fff1cf #e5bd6d #a87a30',b:'#7a5648 #4a3028 #20120e',line:['#3d2808','#0e0604'],det:['#1f6f6a','#e8b94a']},
  west:{n:'Дикий Запад',d:'Прерия, кактусы и звёзды шерифа',l:'#f0cf94',dk:'#a05a34',w:'#fff8e8 #ecd7ac #bd9a64',b:'#5e3f30 #3b241a #1a0d07',line:['#4a2a14','#0c0402'],det:['#2f5f8a','#e8b93e']},
  dino:{n:'Эра динозавров',d:'Следы, окаменелости и папоротники',l:'#d9c9a0',dk:'#6a7a46',w:'#fbf6e4 #e0d3ab #aa9a6a',b:'#5f7a4a #3a542a #172a0e',line:['#3a2f1a','#0c1605'],det:['#b4532a','#f0b43c']},
  marble:{n:'Мраморный дворец',d:'Полированный камень с прожилками',l:'#f1eee9',dk:'#4f6460',w:'#ffffff #f0ede8 #c6c0b6',b:'#4a5456 #272f31 #0c1112',line:['#4a443a','#020404'],det:['#b08a2a','#e8c660']},
  football:{n:'Стадион',d:'Газон, разметка и мячи',l:'#79c257',dk:'#2f7d34',w:'#ffffff #eef2f5 #b8c4cd',b:'#3a4048 #1f2329 #07090b',line:['#1a2a1a','#000000'],det:['#1f6fd0','#ffd23f']},
  school:{n:'Школьная тетрадь',d:'Клетка, чернила и каракули',l:'#fdfdf6',dk:'#9db4dd',w:'#ffffff #fffbe8 #e8dfb8',b:'#3f55b8 #22348a #0b1648',line:['#22348a','#050a24'],det:['#d63a3a','#ffb43d']},
  pixel:{n:'Пиксели',d:'Восемь бит и квадратные кочки',l:'#b8e07a',dk:'#5a3f8f',w:'#ffffff #ffe9a8 #ffb85a',b:'#4a6ad0 #2a3f98 #101a50',line:['#5a2a00','#04071c'],det:['#e0306a','#5affc0']}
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
 const E=(x,y,rx,ry,fill,o=1,a=0)=>`<ellipse cx="${x|0}" cy="${y|0}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${a|0} ${x|0} ${y|0})" fill="${fill}" opacity="${o}"/>`;
 const at=(R,x,y)=>[(x+22+R()*56)|0,(y+22+R()*56)|0];
 const star=(a,b,r,fill,o,n=5)=>`<path d="M${Array.from({length:n*2},(_,i)=>{const an=i*Math.PI/n-Math.PI/2,q=i&1?r*.45:r;return`${(a+Math.cos(an)*q)|0} ${(b+Math.sin(an)*q)|0}`}).join('L')}Z" fill="${fill}" opacity="${o}"/>`;
 Object.assign(SQUARE,{
  sweets(R,x,y,d){let s='';for(let i=0;i<9;i++){const a=x+8+R()*84,b=y+8+R()*84;s+=E(a,b,7,2.4,['#ff5fa2','#5ad0c0','#ffd23f','#8f7bff'][R()*4|0],d?.75:.65,R()*180)}if(R()<.18){const[a,b]=at(R,x,y);s+=C(a,b,15,'#fff',.7)+P(`M${a} ${b}q8-4 8 2t-10 8q-12-4-8-14t18-6`,'#ff5fa2',3.5,.9)}return s},
  deep(R,x,y,d){let s='';for(let k=0;k<3;k++)s+=P(`M${x} ${y+20+k*30}q25-14 50 0t50 0`,d?'#8fe0e6':'#3f9aa8',2.2,.45);for(let i=0;i<4;i++){const a=x+10+R()*80,b=y+10+R()*80,r=2+R()*6;s+=`<circle cx="${a|0}" cy="${b|0}" r="${r|0}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>`}if(R()<.14){const[a,b]=at(R,x,y);s+=P(`M${a} ${b+14}L${a-18} ${b-4}Q${a} ${b-24} ${a+18} ${b-4}ZM${a} ${b+14}V${b-14}M${a} ${b+14}L${a-10} ${b-11}M${a} ${b+14}L${a+10} ${b-11}`,'#ff9d86',2.4,.85)}return s},
  jungle(R,x,y,d){let s=dots(R,x,y,6,d?'#22441c':'#a8a85a',3,.5);const n=R()<.6?1+(R()*2|0):0;for(let i=0;i<n;i++){const[a,b]=at(R,x,y),an=R()*360;s+=`<g transform="translate(${a} ${b}) rotate(${an|0})" opacity=".65"><path d="M-26 0Q0-20 26 0Q0 20-26 0Z" fill="${d?'#6fae3f':'#6f9a35'}"/><path d="M-26 0H24M-8 0l8-9M4 0l8-8M-8 0l8 9M4 0l8 8" fill="none" stroke="#274a15" stroke-width="1.6"/></g>`}if(R()<.2)s+=P(`M${x+R()*100|0} ${y}q20 25 0 50t0 50`,'#2f5a1f',4,.5);return s},
  halloween(R,x,y,d){let s=dots(R,x,y,5,d?'#c9a8ff':'#8a3f06',1.8,.5);if(R()<.25)s+=P(`M${x} ${y}L${x+55} ${y+55}M${x} ${y}L${x+66} ${y+20}M${x} ${y}L${x+20} ${y+66}M${x+34} ${y+10}Q${x+24} ${y+24} ${x+10} ${y+34}M${x+55} ${y+17}Q${x+38} ${y+38} ${x+17} ${y+55}`,d?'#e8e0f5':'#3a1c05',1.5,.6);
   if(R()<.2){const[a,b]=at(R,x,y);s+=E(a,b,19,15,d?'#e8761a':'#5a2a70',.75)+P(`M${a} ${b-15}q2-8 8-9`,'#3f7a2a',4,.9)+`<path d="M${a-10} ${b-5}l4 6h-8ZM${a+10} ${b-5}l4 6h-8ZM${a-11} ${b+5}l5 3 3-3 3 3 3-3 3 3 5-3-6 8h-10Z" fill="#ffe08a"/>`}return s},
  newyear(R,x,y,d){let s=dots(R,x,y,9,d?'#ffffff':'#a8c8d8',2,.65);if(R()<.2){const[a,b]=at(R,x,y);s+=`<path d="M${a} ${b-26}L${a+14} ${b-6}H${a+8}L${a+20} ${b+12}H${a-20}L${a-8} ${b-6}H${a-14}Z" fill="${d?'#7fd09a':'#2f8a58'}" opacity=".55"/>`+star(a,b-28,6,'#ffd24a',.95)}if(R()<.18){s+=P(`M${x} ${y+8}q50 34 100 0`,'#2a2a2a',1.5,.6);for(let i=1;i<5;i++){const t=i/5;s+=C(x+t*100,y+8+t*(1-t)*68+4,4,['#ff4a4a','#ffd24a','#4ac8ff','#7aff7a'][i-1],.95)}}return s},
  steampunk(R,x,y,d){const c=d?'#d9a54a':'#7a5428';let s=P(`M${x+4} ${y+4}h92v92h-92Z`,c,2,.5)+[[12,12],[88,12],[12,88],[88,88]].map(([a,b])=>C(x+a,y+b,3.6,c,.85)).join('');
   if(R()<.35){const[a,b]=at(R,x,y),r=12+R()*12;s+=`<g opacity=".5" fill="none" stroke="${c}"><circle cx="${a}" cy="${b}" r="${r|0}" stroke-width="6" stroke-dasharray="5 4"/><circle cx="${a}" cy="${b}" r="${r-6|0}" stroke-width="3"/><circle cx="${a}" cy="${b}" r="3" stroke-width="3"/></g>`}return s},
  west(R,x,y,d){let s=dots(R,x,y,12,d?'#5a2c12':'#b8854a',1.8,.55)+P(`M${x} ${y+30+R()*40|0}q30-10 55 0t45-3`,d?'#c9804a':'#cf9e5e',2,.6);if(R()<.2){const[a,b]=at(R,x,y);s+=P(`M${a} ${b+24}V${b-22}M${a} ${b+6}h-13v-18M${a} ${b-2}h13v-14`,'#3f7a3a',8,.65)}else if(R()<.14){const[a,b]=at(R,x,y);s+=star(a,b,17,'#e8c04a',.75)+C(a,b,4,'#8a5a14',.9)}return s},
  dino(R,x,y,d){let s=dots(R,x,y,10,d?'#33401c':'#9c8a5a',2.4,.5);if(R()<.28){const[a,b]=at(R,x,y),an=R()*360;s+=`<g transform="translate(${a} ${b}) rotate(${an|0})" opacity=".55" fill="${d?'#d9c9a0':'#5a4a24'}"><ellipse cy="8" rx="9" ry="11"/><path d="M-9 2L-21-18L-3-6ZM-4-4L0-27L4-4ZM9 2L21-18L3-6Z"/></g>`}else if(R()<.14){const[a,b]=at(R,x,y);s+=P(`M${a} ${b}m-3 0a5 5 0 1 1 8 3a11 11 0 1 1-18-8a18 18 0 1 1 30 18`,d?'#e8ddb8':'#6a5630',3,.6)}return s},
  marble(R,x,y,d){let s='';for(let i=0;i<3;i++){let a=x+R()*100,b=y,p=`M${a|0} ${b}`;for(let k=0;k<4;k++){a+=R()*50-25;b+=25;p+=`Q${(a+R()*30-15)|0} ${b-14} ${a|0} ${b}`}s+=P(p,d?'#cfe0da':'#a59c8c',.8+R()*2.4,.4)}return s+P(`M${x+2} ${y+2}h96v96h-96Z`,'#d9b24a',1.2,.45)},
  football(R,x,y,d){let s='';for(let i=0;i<22;i++){const a=x+4+R()*92,b=y+10+R()*86;s+=P(`M${a|0} ${b|0}l${R()*6-3|0} -7`,d?'#4fa44f':'#a8e07a',1.8,.6)}if(R()<.14){const[a,b]=at(R,x,y);s+=C(a,b,15,'#fff',.75)+star(a,b,7,'#1f2329',.85)}else if(R()<.2)s+=`<circle cx="${x+50}" cy="${y+50}" r="32" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/>`;return s},
  school(R,x,y,d){let p='';for(let i=20;i<100;i+=20)p+=`M${x+i} ${y}v100M${x} ${y+i}h100`;let s=P(p,d?'#5f7ab8':'#a9c4e8',1.3,.7);if(R()<.22){const[a,b]=at(R,x,y),g=R()*4|0;s+=P([`M${a-16} ${b}q8-18 16 0t16 0`,`M${a} ${b-18}l5 13 14 1-11 9 4 13-12-8-12 8 4-13-11-9 14-1Z`,`M${a-14} ${b-14}l28 28M${a+14} ${b-14}l-28 28`,`M${a-16} ${b+12}L${a} ${b-16}L${a+16} ${b+12}Z`][g],d?'#2a3f88':'#d65a5a',2.5,.6)}return s},
  pixel(R,x,y,d){let s='';for(let i=0;i<14;i++){const a=x+(R()*10|0)*10,b=y+(R()*10|0)*10;s+=`<rect x="${a}" y="${b}" width="10" height="10" fill="${R()<.5?'#fff':'#000'}" opacity="${d?.14:.16}"/>`}if(R()<.14){const a=x+30,b=y+30;s+=`<path d="M${a} ${b+10}h10v-10h10v10h10v-10h10v10h10v20h-10v10h-10v10h-10v-10h-10v-10h-10Z" fill="${d?'#ff5a8a':'#e0306a'}" opacity=".55"/>`}return s}
 });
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

 /* украшения новых тем */
 const band=(y,h,fill,o=1)=>`<rect y="${y}" width="100" height="${h}" fill="${fill}" opacity="${o}"/>`;
 Object.assign(DECOR,{
  sweets:(c,d)=>({inside:`<path d="M0 0H100V30q-8 14-16 2t-16 6t-18-4t-18 6t-16-6t-16 2Z" fill="${c?'#ff8fc0':'#ff6aa8'}"/>`+[[30,18],[46,10],[58,24],[70,14],[38,28],[52,30]].map(([x,y],i)=>E(x,y,4,1.6,['#fff','#ffd23f','#7fe3d0'][i%3],1,i*47)).join('')+band(86,4,d),top:C(50,81,5,c?'#7fe3d0':'#ff4a8a')+C(48,79,1.6,'#fff')}),
  deep:(c,d)=>({inside:P('M0 62q12-9 25 0t25 0t25 0t25 0M0 72q12-9 25 0t25 0t25 0t25 0',c?'#6fe0e8':'#2f9a9a',3,.85)+C(38,40,3,'#fff',.8)+C(60,28,2,'#fff',.8)+C(55,52,4,'#fff',.35),top:`<g transform="translate(50 87)"><path d="M0 7L-12-3Q0-15 12-3Z" fill="${d}"/><path d="M0 7V-8M0 7L-6-7M0 7L6-7" stroke="#fff" stroke-width="1.2" fill="none"/></g>`}),
  jungle:(c,d)=>({inside:P('M20 92C60 76 24 56 60 40S58 20 70 8',c?'#7fd04a':'#4f8a24',4,.8)+C(40,66,5,d,.8)+C(62,38,4,d,.8),top:[[30,74,-30],[70,74,210],[50,79,90]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q9-9 20 0Q9 9 0 0Z" fill="${c?'#7fd04a':'#5a9a2a'}" stroke="#163306" stroke-width="1.2"/>`).join('')}),
  halloween:(c,d)=>({inside:P('M0 0L100 80M0 40L80 100M18 15q-6 14-14 20M44 36q-10 22-30 28',d,1.4,.75)+band(87,4,d),top:`<g transform="translate(50 52)">${E(0,0,10,8,'#ff8a1f')}<path d="M0-8q1-5 5-5" stroke="#3f7a2a" stroke-width="2.4" fill="none"/><path d="M-5-3l2.5 3.5h-5ZM5-3l2.5 3.5h-5ZM-5 3l3 2 2-2 2 2 3-2-3 4h-4Z" fill="#2a0f00"/></g>`}),
  newyear:(c,d)=>({inside:P('M0 62Q50 88 100 56M0 34Q50 56 100 28',c?'#ffd24a':'#2f8a58',3)+[[32,44,'#2f8a58'],[52,48,'#ffd24a'],[70,40,'#4aa8e8'],[34,72,'#4aa8e8'],[56,76,'#c8272f'],[70,68,'#ffd24a']].map(([x,y,f])=>C(x,y,3.6,f)).join(''),top:`<path d="M24 76q6 7 11 0q5 8 10 0q5 7 10 0q5 8 10 0q5 7 11 0v-2H24Z" fill="#fff" stroke="${c?'#7a1c22':'#9a6a6a'}" stroke-width="1.2"/>`+star(50,86,6,'#ffd24a',1)}),
  steampunk:(c,d)=>({inside:`<g fill="none" stroke="${d}"><circle cx="40" cy="58" r="13" stroke-width="5" stroke-dasharray="4 3"/><circle cx="40" cy="58" r="6" stroke-width="2.4"/><circle cx="62" cy="38" r="9" stroke-width="4" stroke-dasharray="3 3"/></g>`+band(86,6,c?'#a87a30':'#6a4a18',.8),top:[28,39,50,61,72].map(x=>C(x,89,2,c?'#ffe0a0':'#fff0c0')).join('')}),
  west:(c,d)=>({inside:P('M0 66h100M0 70h100',c?'#d9a56a':'#8a5a34',1.4,.8)+P('M24 40q26 18 52 0',d,3,.8),top:star(50,85,8.5,d,1)+C(50,85,2.2,c?'#5a3a0a':'#6a4a10')}),
  dino:(c,d)=>({inside:[24,38,52,66,80].map((x,i)=>`<path d="M${x-8} ${34+(i%2)*10}q8 12 16 0M${x-8} ${56+(i%2)*10}q8 12 16 0" fill="none" stroke="${c?'#c9e08a':'#7a6a40'}" stroke-width="2.4"/>`).join(''),top:`<path d="M26 76l5-8 5 8 5-8 4 8M56 76l4-8 5 8 5-8 5 8" fill="${d}" stroke="${c?'#0c1605':'#3a2f1a'}" stroke-width="1.4" stroke-linejoin="round"/>`}),
  marble:(c,d)=>({inside:P('M20 0q20 24 8 44t14 56M70 0q-18 30 4 50t-6 50M42 44q22 4 32 6',c?'#dfe9e6':'#a89a82',1.5,.75)+band(75.5,2.6,d)+band(82.5,2.2,d),top:''}),
  football:(c,d)=>({inside:band(52,7,d,.9)+band(61,3,d,.9)+P('M50 0V100',c?'#fff':'#9aa8b4',2,.45),top:`<g transform="translate(50 86)">${C(0,0,7.5,'#fff')}${star(0,0,4,'#111',1)}<circle r="7.5" fill="none" stroke="#111" stroke-width="1.2"/></g>`}),
  school:(c,d)=>({inside:P([20,32,44,56,68,80,92].map(y=>`M0 ${y}h100`).join(''),c?'#8fa4ff':'#9db4dd',1.1,.75)+P('M36 0V100',d,1.8,.85),top:P('M58 88q4-9 8 0t8-2',d,2.4)}),
  pixel:(c,d)=>({inside:[[24,30],[52,18],[66,36],[38,46],[56,58],[30,66],[68,70],[44,26]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="9" height="9" fill="${i%2?d:'#fff'}" opacity=".55"/>`).join(''),top:`<path d="M41 82h6v4h6v-4h6v4h-3v4h-3v4h-6v-4h-3v-4h-3Z" fill="${d}"/>`})
 });

 const find=(list,id)=>list.find(x=>x[0]===id);
 /* оформление набора фигур: id расцветки или t_<тема> */
 function pieceLook(id){
  if(id.startsWith('t_')&&T[id.slice(2)]){const k=id.slice(2),t=T[k];return{stops:[t.w.split(' '),t.b.split(' ')],line:t.line,det:t.det,decor:DECOR[k]}}
  const s=find(PIECES,id)||PIECES[0];return{stops:[s[3].split(' '),s[4].split(' ')],line:['#2b2f33','#0e1114'],det:['#2b2f33','#c9d1d9'],decor:null};
 }
 const boardLook=id=>{if(id.startsWith('t_')&&T[id.slice(2)]){const k=id.slice(2);return{l:T[k].l,d:T[k].dk,tex:k}}const b=find(BOARDS,id)||BOARDS[0];return{l:b[3],d:b[4],tex:null}};
 return{BOARDS,PIECES,THEMES:T,THEME_PRICE,SET_PRICE,texture,pieceLook,boardLook};
})();
