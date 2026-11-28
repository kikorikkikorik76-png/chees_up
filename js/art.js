/* CHEES.UP — рисунки: тренер Филин и значки наград (всё нарисовано для этого приложения) */
const Art=(()=>{
 /* перо-«язычок»: из точки (x,y) под углом a */
 const feather=(x,y,len,w,a,fill)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M${-w} 0C${-w} ${len*.55} ${-w*.35} ${len*.86} 0 ${len}C${w*.35} ${len*.86} ${w} ${len*.55} ${w} 0Z" fill="${fill}"/>`;
 const row=(list,len,w,fill)=>list.map(([x,y,a])=>feather(x,y,len,w,a,fill)).join('');
 /* ---------- гардероб: головной убор (h), на шею (n), одежда (c) ---------- */
 const K='stroke="#2a170d" stroke-width="2.2" stroke-linejoin="round"';
 const p=(d,fill,extra=K)=>`<path d="${d}" fill="${fill}" ${extra}/>`;
 const l=(d,c,w=2.2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const o=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
 const scarf=(a,b,c)=>p('M37 114C52 126 66 130 80 130C94 130 108 126 123 114L127 126C113 139 97 144 80 144C63 144 47 139 33 126Z',a)+p('M100 137L113 134L119 165L111 162L105 168Z',b)+`<path d="M40 123C54 133 67 137 80 137C93 137 106 133 120 123" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="1 6" stroke-linecap="round"/>`+o(105,136,6,c,K);
 /* силуэт одежды поверх груди */
 const torso=fill=>p('M31 112C46 127 62 133 80 133C98 133 114 127 129 112C140 128 137 148 120 159C100 171 60 171 40 159C23 148 20 128 31 112Z',fill);
 const WEAR={
  h:{
   monocle:{n:'Монокль',price:150,svg:o(103,78,19,'#bfe6ff','fill-opacity=".16" stroke="#e8b93e" stroke-width="3.6"')+l('M92 68q5-6 12-6','#fff',2.4)+l('M118 90C130 104 126 118 118 128','#e8b93e',1.8)},
   glasses:{n:'Очки учёного',price:150,svg:o(57,78,19,'#bfe6ff','fill-opacity=".12" stroke="#3a2a20" stroke-width="3.4"')+o(103,78,19,'#bfe6ff','fill-opacity=".12" stroke="#3a2a20" stroke-width="3.4"')+l('M75 74q5-5 10 0M38 76L24 68M122 76l14-8','#3a2a20',3.4)},
   shades:{n:'Тёмные очки',price:250,svg:p('M35 69H76L74 82Q70 94 56 94Q40 93 37 80ZM84 69H125L123 80Q120 93 104 94Q90 94 86 82Z','#15171c')+l('M76 72q4-4 8 0M35 71L23 65M125 71l12-6','#15171c',3.4)+l('M44 75l10 12M94 75l10 12','#6f7a8c',3)},
   cap:{n:'Кепка',price:150,svg:p('M42 42C42 14 62 6 80 6C98 6 118 14 118 42C95 34 65 34 42 42Z','#d1493c')+p('M45 40C65 30 105 31 132 41C140 48 126 53 112 47C92 38 66 38 45 40Z','#a8342b')+o(80,8,4,'#f4eee3',K)+l('M80 12v23','#a8342b')},
   tophat:{n:'Цилиндр',price:350,svg:p('M56 36L52-12Q80-22 108-12L104 36Z','#23242b')+p('M55 24Q80 18 105 24L104 34Q80 28 56 34Z','#9c3b34')+'<ellipse cx="80" cy="36" rx="43" ry="8" fill="#23242b" '+K+'/>'+l('M61-8L63 18','#555a68',3)},
   wizard:{n:'Колпак звездочёта',price:450,svg:p('M48 38Q66 10 74-14Q80-24 104-10Q90-8 92 0Q100 22 112 38Q80 28 48 38Z','#45409c')+'<path d="M68 14l2 5 5 1-4 3 1 6-4-3-5 3 2-6-4-3 5-1ZM88 22l1.5 3.5 3.5.5-3 2 1 4-3-2-3 2 1-4-3-2 4-.5ZM82-4l1 3 3 .5-2.5 2 .8 3-2.3-1.7-2.5 1.7 1-3-2.5-2 3-.5Z" fill="#ffd84d"/>'+'<ellipse cx="80" cy="37" rx="42" ry="7" fill="#34307d" '+K+'/>'},
   crown:{n:'Корона',price:900,svg:p('M50 36L46 4L63 18L80-8L97 18L114 4L110 36Q80 28 50 36Z','#f6cd5a')+l('M52 29Q80 22 108 29','#a86f14',3)+o(80,-8,4.5,'#e0453c',K)+o(46,4,4,'#4a8fd0',K)+o(114,4,4,'#4a8fd0',K)+o(80,17,4.5,'#14b8b0',K)},
   pirate:{n:'Треуголка пирата',price:400,svg:p('M28 36Q34 14 52 16Q60-10 80-10Q100-10 108 16Q126 14 132 36Q108 26 80 28Q52 26 28 36Z','#2b2320')+l('M32 33Q56 22 80 24Q104 22 128 33','#e8b93e',2.4)+o(80,7,7,'#f6f0dc')+'<rect x="76" y="11" width="8" height="6" fill="#f6f0dc"/>'+o(77,6,1.8,'#2b2320')+o(83,6,1.8,'#2b2320')+l('M68 15l24 8M92 15l-24 8','#f6f0dc',2.4)},
   santa:{n:'Новогодний колпак',price:300,svg:p('M48 36C52 6 72-12 98-8C122-4 132 14 134 34C122 20 112 16 106 20C110 26 112 30 112 36Z','#cf3630')+o(135,36,8,'#fff',K)+p('M44 34Q80 22 116 34L114 45Q80 34 46 45Z','#fdfbf6')},
   cowboy:{n:'Ковбойская шляпа',price:350,svg:p('M54 30Q50-6 66-4Q74 6 80 4Q86 6 94-4Q110-6 106 30Z','#9a6a3c')+p('M20 26Q40 46 80 36Q120 46 140 26Q132 50 80 46Q28 50 20 26Z','#7d5230')+l('M55 28Q80 21 105 28','#3d2414',4)},
   headphones:{n:'Наушники',price:250,svg:l('M26 74C14 10 146 10 134 74','#33363d',8)+l('M32 56C32 20 128 20 128 56','#6c7280',2)+'<rect x="13" y="60" width="20" height="34" rx="9" fill="#d1493c" '+K+'/><rect x="127" y="60" width="20" height="34" rx="9" fill="#d1493c" '+K+'/>'},
   beret:{n:'Берет художника',price:200,svg:p('M40 36Q34 6 84 4Q128 6 122 30Q96 22 40 36Z','#a8343a')+l('M86 5l4-11','#a8343a',5)},
   chef:{n:'Поварской колпак',price:300,svg:p('M54 24Q36 22 40 6Q46-8 60-2Q66-18 82-16Q98-18 102-2Q118-8 120 8Q122 22 106 24L104 38Q80 30 56 38Z','#fbfaf5')+l('M66 24V32M80 22V30M94 24V32','#b9b4a6')},
   viking:{n:'Шлем викинга',price:550,svg:p('M44 30C20 26 18 6 26-10C28 6 38 14 52 16ZM116 30C140 26 142 6 134-10C132 6 122 14 108 16Z','#efe4c8')+p('M44 40C44 10 62 2 80 2C98 2 116 10 116 40Q80 28 44 40Z','#8d99a8')+l('M80 4V32','#5d6a78',5)+o(60,28,3,'#e4ebf1')+o(100,28,3,'#e4ebf1')},
   fireman:{n:'Каска пожарного',price:400,svg:p('M46 36C46 8 62-2 80-2C98-2 114 8 114 36Z','#d22f27')+p('M36 36Q80 24 124 36Q130 46 112 44Q80 34 48 44Q30 46 36 36Z','#a51f1a')+p('M70 8H90V22Q80 30 70 22Z','#f6cd5a')+l('M80-2v9','#a51f1a',5)},
   party:{n:'Праздничный колпак',price:200,svg:p('M60 36L82-14L104 36Q82 28 60 36Z','#3fa9c9')+l('M68 18q14-8 26 0M63 29q19-10 37 0','#ffd84d',4)+o(82,-14,6,'#ff6aa8',K)},
   bow:{n:'Бантик',price:150,svg:p('M80 26L52 10Q44 26 52 40ZM80 26L108 10Q116 26 108 40Z','#ff5f98')+o(80,26,8,'#d93a73',K)},
   halo:{n:'Нимб',price:500,svg:'<ellipse cx="80" cy="-6" rx="34" ry="9" fill="none" stroke="#a86f14" stroke-width="8"/><ellipse cx="80" cy="-6" rx="34" ry="9" fill="none" stroke="#ffe27a" stroke-width="4.5"/>'},
   horns:{n:'Рожки чертёнка',price:350,svg:p('M52 34C36 24 36 8 44-6C46 10 56 16 66 22ZM108 34C124 24 124 8 116-6C114 10 104 16 94 22Z','#d2332d')},
   bunny:{n:'Заячьи уши',price:300,svg:p('M62 34C44 10 44-18 56-20C68-20 74 8 74 32ZM98 34C116 10 116-18 104-20C92-20 86 8 86 32Z','#f4eee8')+p('M62 24C52 6 52-10 57-12C63-12 67 6 68 24ZM98 24C108 6 108-10 103-12C97-12 93 6 92 24Z','#ffb3c8','')+l('M52 38Q80 24 108 38','#6a5a52',4)},
   propeller:{n:'Шапка с пропеллером',price:350,svg:p('M46 40C46 16 62 8 80 8C98 8 114 16 114 40Q80 30 46 40Z','#2f8f5b')+p('M66 11Q60 24 62 34L80 31L82 8Z','#f6cd5a')+p('M94 11Q104 22 102 34L112 38Q112 18 94 11Z','#d1493c')+l('M80 8V-6','#3d2414',3)+'<ellipse cx="64" cy="-8" rx="16" ry="5" fill="#4a8fd0" '+K+'/><ellipse cx="96" cy="-8" rx="16" ry="5" fill="#d1493c" '+K+'/>'+o(80,-8,4,'#f6cd5a',K)},
   sombrero:{n:'Сомбреро',price:450,svg:'<ellipse cx="80" cy="34" rx="76" ry="13" fill="#d9a54a" '+K+'/>'+p('M56 32Q60-14 80-14Q100-14 104 32Q80 40 56 32Z','#e8bc62')+l('M58 26Q80 34 102 26','#c93a32',5)+l('M16 36q8 7 16 4t16 5t16 1t16 2t16-2t16-1t16-5t16-3','#2f7d52',3)},
   eyepatch:{n:'Повязка пирата',price:200,svg:l('M24 56L136 92','#1b1612',3.4)+p('M86 66Q103 58 120 68Q122 92 104 96Q86 94 86 66Z','#1b1612')},
   hearts:{n:'Очки-сердечки',price:350,svg:[57,103].map(x=>p(`M${x} 96C${x-34} 76 ${x-14} 52 ${x} 70C${x+14} 52 ${x+34} 76 ${x} 96Z`,'#ff4a7a','fill-opacity=".55" stroke="#b01846" stroke-width="3.4" stroke-linejoin="round"')).join('')+l('M74 72q6-5 12 0','#b01846',3.4)},
   retro3d:{n:'3D-очки',price:250,svg:p('M32 66H76V92H34Z','#e8403a','fill-opacity=".6" stroke="#f4f2ea" stroke-width="5"')+p('M84 66H128L126 92H84Z','#2f8fe0','fill-opacity=".6" stroke="#f4f2ea" stroke-width="5"')+l('M76 72h8M32 70L22 64M128 70l10-6','#f4f2ea',5)},
   mustache:{n:'Усы джентльмена',price:300,svg:p('M80 108C70 98 56 104 52 112C46 120 36 114 38 106C30 122 50 132 62 122C70 116 76 116 80 114C84 116 90 116 98 122C110 132 130 122 122 106C124 114 114 120 108 112C104 104 90 98 80 108Z','#2f1c10')},
   flower:{n:'Цветок за ухом',price:150,svg:[0,72,144,216,288].map(a=>`<ellipse transform="translate(120 36) rotate(${a})" cy="-10" rx="7" ry="10" fill="#ff8fb4" stroke="#8a2f55" stroke-width="1.8"/>`).join('')+o(120,36,6,'#ffd84d',K)},
   grad:{n:'Шапочка магистра',price:500,svg:p('M56 20H104V38Q80 30 56 38Z','#22262f')+p('M30 14L80-6L130 14L80 32Z','#2f3441')+l('M80 12Q112 10 118 22V40','#f6cd5a',2.6)+p('M114 38H122L125 52H111Z','#f6cd5a')+o(80,12,3.5,'#f6cd5a')}
  },
  n:{
   scarf:{n:'Бордовый шарф',price:0,svg:scarf('#9c3b34','#7a2a27','#e8c069')},
   forest:{n:'Зелёный шарф',price:150,svg:scarf('#2f7d52','#215c3c','#e6dcc0')},
   night:{n:'Синий шарф',price:150,svg:scarf('#34518f','#25396a','#f0c64f')},
   sun:{n:'Жёлтый шарф',price:200,svg:scarf('#e2a522','#b57d10','#fff3cf')},
   rose:{n:'Розовый шарф',price:200,svg:scarf('#e0608c','#b83a66','#fff0f5')},
   plum:{n:'Фиолетовый шарф',price:200,svg:scarf('#7a4aa8','#562f7c','#f0e0ff')},
   snow:{n:'Белый шарф',price:250,svg:scarf('#eef1f4','#c9d0d8','#d23c3c')},
   coal:{n:'Чёрный шарф',price:250,svg:scarf('#2b2d33','#17181c','#f6cd5a')},
   lei:{n:'Гавайские цветы',price:300,svg:[[42,120],[51,130],[62,137],[74,141],[86,141],[98,137],[109,130],[118,120]].map(([x,y],i)=>[0,72,144,216,288].map(a=>`<circle transform="translate(${x} ${y}) rotate(${a})" cy="-5" r="4.4" fill="${['#ff6aa8','#ffd23f','#ff8a3d','#fff'][i%4]}" stroke="#6a2a2a" stroke-width=".8"/>`).join('')+o(x,y,2.8,'#c93a32')).join('')},
   whistle:{n:'Свисток тренера',price:250,svg:l('M50 120L76 148M110 120L84 148','#2f5fa8',4)+p('M66 148H90Q98 148 98 156Q98 164 90 164Q84 164 82 159H66Z','#cfd6dd')+o(90,156,3.4,'#5d6a78')},
   bell:{n:'Колокольчик',price:300,svg:l('M44 121Q80 148 116 121','#c93a32',8)+p('M68 156Q70 138 80 138Q90 138 92 156Z','#f6cd5a')+l('M66 156h28','#a86f14',4)+o(80,161,3.6,'#a86f14')},
   key:{n:'Золотой ключ',price:350,svg:l('M50 121L80 146L110 121','#3d2414',2.6)+'<circle cx="80" cy="147" r="7" fill="none" stroke="#f6cd5a" stroke-width="5"/>'+l('M80 154v14M80 162h7M80 168h6','#f6cd5a',4.5)},
   camera:{n:'Фотоаппарат',price:450,svg:l('M46 119L64 148M114 119L96 148','#2b2d33',5)+'<rect x="60" y="143" width="40" height="25" rx="5" fill="#3a3f48" '+K+'/>'+o(80,156,8.5,'#9fd0f5',K)+o(77,153,2.4,'#fff')+'<rect x="64" y="138" width="12" height="6" fill="#d1493c" '+K+'/>'},
   steth:{n:'Стетоскоп',price:350,svg:l('M52 118C52 156 90 160 94 140M108 118C108 128 104 136 94 140M94 140C94 156 108 156 108 150','#33414f',5)+o(108,148,8,'#cfd6dd',K)+o(108,148,3,'#5d6a78')},
   bowtie:{n:'Бабочка',price:200,svg:p('M80 133L60 123Q55 134 60 145ZM80 133L100 123Q105 134 100 145Z','#c93a32')+'<rect x="74" y="127" width="12" height="13" rx="4" fill="#9a2721" '+K+'/>'},
   tie:{n:'Галстук',price:200,svg:p('M70 127H90L85 137L92 158L80 168L68 158L75 137Z','#2f5fa8')+l('M74 146l12-6M72 155l17-9','#a9c6f0',3)},
   medal:{n:'Медаль клуба',price:350,svg:l('M52 120L78 148M108 120L82 148','#c93a32',7)+o(80,152,13,'#f6cd5a',K)+'<path d="M80 144l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6-5-2.9-5 2.9 1.2-5.6-4.2-3.8 5.6-.6Z" fill="#a86f14"/>'},
   chain:{n:'Золотая цепь',price:500,svg:'<path d="M43 118Q48 150 80 152Q112 150 117 118" fill="none" stroke="#a86f14" stroke-width="8" stroke-linecap="round" stroke-dasharray="3 7"/><path d="M43 118Q48 150 80 152Q112 150 117 118" fill="none" stroke="#ffd84d" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 7"/>'+o(80,154,10,'#ffd84d',K)+'<path d="M75 158H85L84 155L86 150L82 152L80 148L78 152L74 150L76 155Z" fill="#8a5a10"/>'},
   bandana:{n:'Бандана',price:250,svg:p('M38 116Q80 134 122 116L82 158Q80 160 78 158Z','#d1493c')+o(66,131,2.4,'#fff')+o(80,138,2.4,'#fff')+o(94,131,2.4,'#fff')+o(80,149,2.4,'#fff')},
   pearls:{n:'Жемчужное ожерелье',price:400,svg:[[44,121],[51,128],[60,133],[70,136],[80,137],[90,136],[100,133],[109,128],[116,121]].map(([x,y])=>o(x,y,5.2,'#f7f2ea','stroke="#8d7f6c" stroke-width="1.4"')+o(x-1.6,y-1.6,1.4,'#fff')).join('')}
  },
  c:{
   tux:{n:'Смокинг',price:600,svg:torso('#1d1f26')+p('M60 128L80 168L100 128Q80 137 60 128Z','#fdfbf6')+p('M60 128L80 164L66 163L52 140L62 142ZM100 128L80 164L94 163L108 140L98 142Z','#33363f')+o(80,146,2.2,'#1d1f26')+o(80,155,2.2,'#1d1f26')+p('M108 143l9-3 1 8-8 2Z','#fdfbf6')},
   mantle:{n:'Мантия чемпиона',price:900,svg:torso('#6a3a86')+p('M31 112C46 127 62 133 80 133C98 133 114 127 129 112L134 124C118 141 100 147 80 147C60 147 42 141 26 124Z','#fdfbf6')+[40,56,72,88,104,120].map((x,i)=>p(`M${x} ${[128,137,140,140,137,128][i]}l2 6-4 0Z`,'#22222a','')).join('')+l('M80 148V167','#ffd45c',4)},
   kimono:{n:'Кимоно',price:500,svg:torso('#2f4f8a')+p('M52 126L92 165L104 160L62 126ZM108 126L80 153L88 160L98 126Z','#e8e0cc')+l('M36 150Q80 168 124 150','#c93a32',9)+o(46,138,3,'#ffb3c8')+o(116,140,3,'#ffb3c8')},
   jersey:{n:'Футбольная форма',price:300,svg:torso('#e23d3a')+l('M56 133v34M104 133v34','#fff',8)+p('M64 128Q80 142 96 128Q80 135 64 128Z','#fff')+'<text x="80" y="163" font-size="23" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial">10</text>'},
   raincoat:{n:'Жёлтый дождевик',price:300,svg:torso('#f2c322')+l('M80 134V169','#a8801a',3)+[145,156,165].map(y=>o(87,y,3,'#5a4608')).join('')+p('M50 124L70 144L80 133ZM110 124L90 144L80 133Z','#ffd94a')},
   vest:{n:'Жилет с часами',price:400,svg:torso('#6a4a30')+p('M62 128L80 156L98 128Q80 137 62 128Z','#f4eee0')+[154,162].map(y=>o(80,y,2.8,'#f6cd5a')).join('')+'<path d="M82 156Q100 168 112 150" fill="none" stroke="#f6cd5a" stroke-width="2.4" stroke-dasharray="3 2"/>'+o(112,148,5,'#f6cd5a',K)},
   cook:{n:'Китель повара',price:350,svg:torso('#f6f5f0')+l('M80 134V169','#b9b4a6')+[[66,144],[66,155],[66,165],[94,144],[94,155],[94,165]].map(([x,y])=>o(x,y,2.8,'#2b2d33')).join('')+p('M62 127L80 140L98 127Q80 136 62 127Z','#d1493c')},
   hero:{n:'Костюм супергероя',price:700,svg:torso('#2458b8')+p('M31 112Q14 140 18 170L42 160Q32 138 44 126ZM129 112Q146 140 142 170L118 160Q128 138 116 126Z','#d22f27')+p('M80 137L100 148L80 169L60 148Z','#f6cd5a')+p('M85 142L72 156H80L76 165L90 150H82Z','#d22f27','')+l('M38 155q42 18 84 0','#d22f27',5)},
   ninja:{n:'Костюм ниндзя',price:600,svg:torso('#22252c')+p('M52 126L96 166L108 159L64 125ZM108 126L76 152L84 158L100 125Z','#343944')+l('M38 154Q80 170 122 154','#c93a32',6)+p('M106 152l9-9 3 4 6-1-6 7 3 6-8-3Z','#cfd6dd')},
   leather:{n:'Кожаная куртка',price:500,svg:torso('#2a2422')+p('M62 128L74 169H86L98 128Q80 137 62 128Z','#e8e2d8')+p('M50 124L72 150L60 146L44 132ZM110 124L88 150L100 146L116 132Z','#433a36')+l('M72 152l4 16M100 150l14-6M46 150l14 8','#cfd6dd',2.4)},
   overalls:{n:'Комбинезон',price:300,svg:torso('#f2d9b0')+p('M48 146H112L116 160Q80 176 44 160Z','#3f6fb0')+p('M60 140H100V150H60Z','#3f6fb0')+l('M62 142L46 122M98 142L114 122','#3f6fb0',7)+o(64,146,3.2,'#f6cd5a',K)+o(96,146,3.2,'#f6cd5a',K)},
   pajamas:{n:'Пижама в звёздах',price:250,svg:torso('#5a56a8')+l('M80 134V169','#c9c6f0')+[[50,142],[64,157],[102,146],[114,137],[94,163],[48,158]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-6l1.8 4 4.4.5-3.3 3 .9 4.5L0 3.7-3.8 6l.9-4.5-3.3-3 4.4-.5Z" fill="#ffe27a"/>`).join('')},
   pumpkin:{n:'Костюм тыквы',price:500,svg:torso('#ee7f1a')+l('M52 130Q40 150 54 165M108 130Q120 150 106 165M80 134v35','#b4560a',3)+p('M62 145l7 9H55ZM98 145l7 9H91ZM58 159l9 4 6-4 7 5 7-5 6 4 9-4-11 10H69Z','#33180a','')},
   sport:{n:'Спортивный костюм',price:250,svg:torso('#1f8f6a')+l('M80 134V169','#e8f0ea',4)+l('M40 130Q34 146 44 158M47 127Q41 146 52 162M120 130Q126 146 116 158M113 127Q119 146 108 162','#fff',3)+o(80,140,3.6,'#f6cd5a',K)},
   hoodie:{n:'Худи',price:300,svg:torso('#5b6f8f')+p('M34 114Q50 136 80 138Q110 136 126 114Q122 134 106 143Q80 154 54 143Q38 134 34 114Z','#4a5b78')+l('M72 142v16M88 142v16','#e8edf5',2.4)+p('M58 154Q80 148 102 154L106 164Q80 171 54 164Z','#4a5b78')},
   sweater:{n:'Свитер с оленями',price:350,svg:torso('#b83a34')+l('M30 140Q80 158 130 140','#fdfbf6',10)+l('M36 141l6 6 6-4 6 7 6-5 6 7 7-5 7 6 7-5 6 6 6-6 6 5 6-6 6 4 6-6','#2f7d52',3)+o(55,159,2.2,'#fdfbf6')+o(80,163,2.2,'#fdfbf6')+o(105,159,2.2,'#fdfbf6')},
   hawaii:{n:'Гавайская рубашка',price:350,svg:torso('#17979a')+[[45,139],[63,153],[103,151],[119,137],[86,163]].map(([x,y])=>[0,90,180,270].map(a=>`<circle transform="translate(${x} ${y}) rotate(${a})" cy="-4.5" r="3.6" fill="#ffb43d"/>`).join('')+o(x,y,2.6,'#e0453c')).join('')+p('M62 128L80 146L68 150L56 131ZM98 128L80 146L92 150L104 131Z','#2fc0bd')+l('M80 146v21','#0f6b6e')},
   labcoat:{n:'Халат профессора',price:400,svg:torso('#f2f4f6')+p('M62 128L80 150L98 128Q80 137 62 128Z','#7aa9d6')+l('M80 150v18','#8b97a3')+l('M62 128L72 152L80 150L88 152L98 128','#8b97a3')+o(86,158,2.2,'#8b97a3')+'<path d="M104 146h15v12h-15Z" fill="none" stroke="#8b97a3" stroke-width="2"/>'+l('M109 146v-7M114 146v-5','#d1493c',2.6)},
   armor:{n:'Рыцарские латы',price:700,svg:torso('#9aa7b4')+l('M80 134V168M42 134Q56 156 80 156Q104 156 118 134','#5d6a78',3)+l('M52 142Q58 150 68 153M108 142Q102 150 92 153','#e4ebf1',3)+p('M70 139H90V151Q88 159 80 162Q72 159 70 151Z','#c93a32')+l('M80 143v14M74 149h12','#f6cd5a',3)+o(38,133,3,'#e4ebf1',K)+o(122,133,3,'#e4ebf1',K)},
   astro:{n:'Скафандр',price:800,svg:torso('#e9edf2')+p('M31 112C46 127 62 133 80 133C98 133 114 127 129 112L132 120C116 137 99 143 80 143C61 143 44 137 28 120Z','#8d99a8')+'<rect x="64" y="147" width="32" height="17" rx="4" fill="#33415c" '+K+'/>'+o(72,155,3.4,'#e0453c')+o(82,155,3.4,'#f6cd5a')+o(90,155,2.6,'#3fa36b')+l('M44 146q8 12 20 12M116 146q-8 12-20 12','#e8832b',4)}
  }
 };
 function owl(mood='calm',wear={n:'scarf'}){
  const put=g=>{const v=WEAR[g][wear[g]];return v?v.svg:''};
  const happy=mood==='happy',shock=mood==='shock',think=mood==='think',sad=mood==='sad';
  /* глаз: янтарная радужка, зрачок, блик, веко по настроению */
  const eye=(cx,side)=>{
   const px=cx+(think?3.5:0)-side*(shock?0:1),py=78+(think?-4:sad?2.5:0),R=shock?15.5:14.5;
   let s=`<circle cx="${cx}" cy="78" r="${R+2.6}" fill="#2a170d"/><circle cx="${cx}" cy="78" r="${R}" fill="url(#owI)"/><circle cx="${px}" cy="${py}" r="${shock?4.6:8}" fill="#140b06"/><circle cx="${px+3}" cy="${py-3.4}" r="${shock?1.8:2.8}" fill="#fff"/><circle cx="${px-3}" cy="${py+3}" r="1.2" fill="#fff" opacity=".7"/>`;
   if(happy)s=`<circle cx="${cx}" cy="78" r="17" fill="#c9955c"/><path d="M${cx-13} 82Q${cx} 64 ${cx+13} 82" fill="none" stroke="#2a170d" stroke-width="5.5" stroke-linecap="round"/>`;
   if(sad)s+=`<path d="M${cx-side*19} 70Q${cx-side*2} 66 ${cx+side*19} 80L${cx+side*19} 57L${cx-side*19} 57Z" fill="#9a6335"/><path d="M${cx-side*17} 70.5Q${cx-side*1} 68 ${cx+side*16} 78.5" fill="none" stroke="#2a170d" stroke-width="2.6" stroke-linecap="round"/>`;
   if(think&&side<0)s+=`<path d="M${cx-18} 74Q${cx} 66 ${cx+18} 72L${cx+18} 58L${cx-18} 58Z" fill="#9a6335"/><path d="M${cx-16} 73.5Q${cx} 68 ${cx+16} 72" fill="none" stroke="#2a170d" stroke-width="2.6" stroke-linecap="round"/>`;
   return s;
  };
  /* брови-перья задают выражение */
  const by=shock?-7:happy?-3:0,tilt=sad?-13:think?0:shock?-4:9;
  const brow=(side)=>{const t=think&&side>0?-14:tilt,y=by+(think&&side>0?-5:0);
   return `<g transform="translate(0 ${y}) rotate(${side<0?t:-t} ${80+side*27} 57)"><path d="M${80+side*5} 66C${80+side*13} 55 ${80+side*30} 50 ${80+side*52} 40C${80+side*47} 50 ${80+side*46} 54 ${80+side*50} 55C${80+side*38} 58 ${80+side*22} 61 ${80+side*5} 66Z" fill="#3d2414"/><path d="M${80+side*9} 62C${80+side*19} 55 ${80+side*31} 52 ${80+side*42} 48" fill="none" stroke="#e8cfa4" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></g>`};
  const beak=shock||happy
   ?`<path d="M72 106Q80 120 88 106Q80 111 72 106Z" fill="#7b2f26"/><path d="M73 108Q80 125 87 108Q80 116 73 108Z" fill="#6d5237"/><path d="M80 82C88 87 91 96 87 104C84 108 82 109 80 113C78 109 76 108 73 104C69 96 72 87 80 82Z" fill="url(#owB)" stroke="#2a170d" stroke-width="1.8"/>`
   :`<path d="M80 83C89 89 91 99 86 106C83 110 82 112 80 118C78 112 77 110 74 106C69 99 71 89 80 83Z" fill="url(#owB)" stroke="#2a170d" stroke-width="1.8"/><path d="M75.5 105Q80 108 84.5 105" fill="none" stroke="#2a170d" stroke-width="1.3"/>`;
  return `<svg class="owl m-${mood}" viewBox="-4 -22 168 202" aria-hidden="true"><defs>
<linearGradient id="owBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8713f"/><stop offset="1" stop-color="#5a3720"/></linearGradient>
<radialGradient id="owI" cx=".5" cy=".62" r=".65"><stop offset="0" stop-color="#ffd357"/><stop offset=".6" stop-color="#f59a1d"/><stop offset="1" stop-color="#b9560c"/></radialGradient>
<linearGradient id="owB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d7759"/><stop offset=".5" stop-color="#57452f"/><stop offset="1" stop-color="#2f2418"/></linearGradient></defs>
<ellipse cx="80" cy="172" rx="48" ry="6" fill="#000" opacity=".25"/>
<path d="M80 36C61 36 50 31 38 22C30 16 22 9 14 5C17 22 20 33 25 43C19 54 18 68 22 83C15 99 17 125 29 143C42 162 61 168 80 168C99 168 118 162 131 143C143 125 145 99 138 83C142 68 141 54 135 43C140 33 143 22 146 5C138 9 130 16 122 22C110 31 99 36 80 36Z" fill="url(#owBody)" stroke="#2a170d" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M18 9C27 20 35 28 49 36L34 44C27 34 22 22 18 9ZM142 9C133 20 125 28 111 36L126 44C133 34 138 22 142 9Z" fill="#3d2414"/>
<path d="M24 18C30 27 36 32 42 36M136 18C130 27 124 32 118 36" stroke="#d9a86b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M80 105C57 105 44 122 45 138C47 156 62 165 80 165C98 165 113 156 115 138C116 122 103 105 80 105Z" fill="#e6c795"/>
<g stroke="#8a5a33" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M62 132l5 6 5-6M88 132l5 6 5-6M75 141l5 6 5-6M62 150l5 6 5-6M88 150l5 6 5-6M52 141l4 5 4-5M100 141l4 5 4-5"/></g>
<g stroke="#2a170d" stroke-width="1.4">${row([[27,100,14],[31,113,6],[37,124,-3]],38,9,'#6b4124')}${row([[133,100,-14],[129,113,-6],[123,124,3]],38,9,'#6b4124')}${row([[27,92,22],[33,100,10],[41,108,0]],27,8,'#8d5a31')}${row([[133,92,-22],[127,100,-10],[119,108,0]],27,8,'#8d5a31')}</g>
<g stroke="#d9a86b" stroke-width="1.5" stroke-linecap="round" opacity=".8"><path d="M24 108l-3 18M32 121l-1 19M136 108l3 18M128 121l1 19"/></g>
<path d="M80 58C70 47 47 47 36 60C25 73 28 96 43 107C54 115 70 114 80 104C90 114 106 115 117 107C132 96 135 73 124 60C113 47 90 47 80 58Z" fill="#c9955c" stroke="#4a2c17" stroke-width="2.4"/>
<path d="M80 63C71 55 54 55 45 65C37 75 39 92 50 101C59 108 72 106 80 97C88 106 101 108 110 101C121 92 123 75 115 65C106 55 89 55 80 63Z" fill="#ecd6ac"/>
<g stroke="#b98a55" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".75"><path d="M40 90l8-3M42 98l8-6M50 105l5-7M120 90l-8-3M118 98l-8-6M110 105l-5-7"/></g>
<path d="M80 38C76 46 75 53 77 60L80 57L83 60C85 53 84 46 80 38Z" fill="#e8cfa4"/>
<g stroke="#4a2c17" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"><path d="M66 41l3 8M94 41l-3 8M56 44l4 6M104 44l-4 6"/></g>
${eye(57,-1)}${eye(103,1)}${brow(-1)}${brow(1)}${beak}
${put('c')}${put('n')}
<g fill="#e0a33c" stroke="#2a170d" stroke-width="1.6" stroke-linejoin="round"><path d="M55 163q1-7 8-6q4-5 9 0q7 0 6 7l-5 7-3-6-3 7-3-7-5 6Z"/><path d="M82 163q1-7 8-6q4-5 9 0q7 0 6 7l-5 7-3-6-3 7-3-7-5 6Z"/></g>
${put('h')}
</svg>`;
 }
 /* маленькие значки интерфейса: заливные, в одном стиле */
 const ICO={
  flame:'<path fill="#e8652b" d="M25 3C28 13 40 18 40 30C40 40 33 46 24 46S8 40 8 30C8 23 12 19 15 15C15 20 17 23 20 24C18 15 20 9 25 3Z"/><path fill="#ffc94d" d="M25 22C27 28 33 30 33 36C33 41 29 44 24 44S15 41 15 36C15 32 18 29 20 27C20 31 22 32 23 33C22 28 23 25 25 22Z"/>',
  coin:'<circle cx="24" cy="24" r="20" fill="#d9a12e"/><circle cx="24" cy="24" r="15" fill="#f6cd5a"/><path fill="#a86f14" d="M24 13L33 22H28V25H20V22H15ZM19 28H29V31H27L31 36H17L21 31H19Z"/>',
  gift:'<path fill="#c8503a" d="M7 20H41V43Q41 45 39 45H9Q7 45 7 43Z"/><path fill="#e0674c" d="M5 13H43V22H5Z"/><path fill="#f6cd5a" d="M21 13H27V45H21Z"/><path fill="none" stroke="#f6cd5a" stroke-width="4" d="M24 13C19 3 9 5 14 11C17 14 24 13 24 13S31 14 34 11C39 5 29 3 24 13Z"/>',
  trophy:'<path fill="#f6cd5a" d="M13 5H35V19C35 27 30 31 24 31S13 27 13 19Z"/><path fill="none" stroke="#d9a12e" stroke-width="4" d="M13 9H6C6 18 9 21 15 22M35 9H42C42 18 39 21 33 22"/><path fill="#d9a12e" d="M21 30H27L29 38H19ZM13 38H35V44H13Z"/>',
  shield:'<path fill="#4a8fd0" d="M24 3L42 10V22C42 34 34 42 24 46C14 42 6 34 6 22V10Z"/><path fill="#9fd0f5" d="M24 10L35 14V23C35 30 31 36 24 39Z"/>',
  bolt:'<path fill="#f6cd5a" stroke="#d9a12e" stroke-width="2" stroke-linejoin="round" d="M28 3L9 27H21L18 45L39 19H26Z"/>',
  star:'<path fill="#f6cd5a" stroke="#d9a12e" stroke-width="2" stroke-linejoin="round" d="M24 4L30 17L44 19L34 29L36 43L24 36L12 43L14 29L4 19L18 17Z"/>',
  lock:'<rect x="9" y="21" width="30" height="23" rx="4" fill="#8d8272"/><path d="M15 22V15C15 3 33 3 33 15V22" fill="none" stroke="#8d8272" stroke-width="5"/><circle cx="24" cy="32" r="4" fill="#38312a"/>',
  check:'<circle cx="24" cy="24" r="20" fill="#3fa36b"/><path d="M13 25L21 33L36 17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  target:'<circle cx="24" cy="24" r="20" fill="#c8503a"/><circle cx="24" cy="24" r="13" fill="#f2ebdf"/><circle cx="24" cy="24" r="6" fill="#c8503a"/>',
  gem:'<path fill="#14b8b0" d="M12 7H36L45 18L24 43L3 18Z"/><path fill="#7ee6df" d="M12 7L18 18H3ZM18 18H30L24 43ZM18 18L24 7L30 18Z"/>',
  clock:'<circle cx="24" cy="24" r="20" fill="#4a8fd0"/><circle cx="24" cy="24" r="15" fill="#f2ebdf"/><path d="M24 14V24L31 29" fill="none" stroke="#25201b" stroke-width="4" stroke-linecap="round"/>',
  crown:'<path fill="#f6cd5a" stroke="#d9a12e" stroke-width="2" stroke-linejoin="round" d="M6 13L16 23L24 7L32 23L42 13L38 36H10ZM10 39H38V44H10Z"/>',
  puzzle:'<path fill="#7c68c4" d="M7 13H18C14 3 34 3 30 13H41V24C31 20 31 40 41 36V43H7Z"/>',
  sword:'<path fill="#cfd6dd" d="M38 4H44V10L22 32L16 26Z"/><path fill="none" stroke="#a86f14" stroke-width="5" stroke-linecap="round" d="M11 25L23 37M15 33L7 41"/>'
 };
 const ico=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 48 48" aria-hidden="true">${ICO[n]||ICO.star}</svg>`;
 return{owl,ico,WEAR};
})();
