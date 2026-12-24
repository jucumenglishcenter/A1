/* A1 · m4 */
LEVELS.was2={key:'was2',label:'A1 · 📸 Past events',topic:'Was, were, ago',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('was · were')},{name:F('yesterday, last, ago')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Dónde estabas, cómo era',html:lines(['En español tenemos muchas formas para el pasado de <b>ser</b> y <b>estar</b>.'])+
     tarjetas([{em:'📍',w:'<b>estuve</b>, <b>estaba</b>',tr:'dónde'},{em:'🙂',w:'<b>era</b>, <b>fue</b>',tr:'cómo, qué'},{em:'🌧️',w:'<b>estuvo</b> lluvioso',tr:'el clima'},{em:'🎉',w:'<b>hubo</b> una fiesta',tr:'qué pasó'}]),
     rec:'era · fue · estaba · estuve · hubo'}),
   ()=>({t:'Inglés: dos palabras',html:formula([{t:'am · is'},'→',{t:'<em>was</em>',res:1}])+formula([{t:'are'},'→',{t:'<em>were</em>',res:1}])+
     neuro('no pienses si es «era» o «estuvo». En inglés las dos son <b>was</b>.'),
     rec:'era, fue, estaba, estuvo → <b>was</b>',res:['was','were']})],
  [()=>({t:'¿was o were?',html:tarjetasUno([{id:'PA-01',em:'✈️',w:'Joe <b>was</b> at the airport yesterday.',tr:'Joe estuvo en el aeropuerto ayer.',say:'Joe was at the airport yesterday.'},{id:'PA-02',em:'🎉',w:'Giuliana and Yoel <b>were</b> at a party two days ago.',tr:'Giuliana y Yoel estuvieron en una fiesta hace dos días.',say:'Giuliana and Yoel were at a party two days ago.'},{id:'PA-03',em:'🌧️',w:'It <b>was</b> rainy last night. Today it’s sunny.',tr:'Anoche estuvo lluvioso. Hoy está soleado.',say:"It was rainy last night. Today it's sunny."}]),
     rec:'I, he, she, it → <b>was</b> · you, we, they → <b>were</b>'}),
   ()=>({t:'No y preguntas',html:formula([{t:'She <em>wasn’t</em>'},'·',{t:'They <em>weren’t</em>'}])+
     dlg([{id:'adelaida',en:'<b>Were</b> you at home last night?',es:'¿Estuviste en casa anoche?'},{id:'joe',me:1,en:'No, I <b>wasn’t</b>. I <b>was</b> at the airport.',es:'No. Estuve en el aeropuerto.'},{id:'adelaida',en:'How <b>was</b> the flight?',es:'¿Qué tal estuvo el vuelo?'},{id:'joe',me:1,en:'It <b>was</b> long!',es:'¡Fue largo!'}]),
     rec:'<b>How was</b>…? = ¿Qué tal estuvo…?',res:['wasn’t','weren’t','Were you…?','How was…?']})],
  [()=>({t:'yesterday y last',html:tarjetas([{em:'📅',w:'<b>yesterday</b>',tr:'ayer',say:'yesterday'},{em:'🌅',w:'yesterday <b>morning</b>',tr:'ayer en la mañana',say:'yesterday morning'},{em:'🌙',w:'<b>last</b> night',tr:'anoche',say:'last night'},{em:'🗓️',w:'<b>last</b> week',tr:'la semana pasada',say:'last week'},{em:'📆',w:'<b>last</b> Monday',tr:'el lunes pasado',say:'last Monday'},{em:'🎆',w:'<b>last</b> year',tr:'el año pasado',say:'last year'}])+
     ojo('<b>last</b> va solo: <span class="no">the last week</span>, <span class="no">in last week</span> → <b>last week</b>.'),
     rec:'last + night, week, Monday, year'}),
   ()=>({t:'ago: hace…',html:lines(['«Hace dos días»: en inglés, <span class="k">ago</span> va <b>al final</b>.'])+
     formula([{t:'<em>hace</em> dos días'},'→',{t:'two days <em>ago</em>',res:1}])+
     ex('I was in Lima <b>three weeks ago</b>.','Estuve en Lima hace tres semanas.')+ex('He was here <b>five minutes ago</b>.','Estuvo aquí hace cinco minutos.')+
     neuro('cuenta hacia atrás desde hoy: <b>a week ago</b>, <b>a month ago</b>, <b>a year ago</b>.'),
     rec:'tiempo + <b>ago</b>',res:['yesterday','last week','two days ago']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · hace','«<b>hace</b> dos días»','al inicio','two days <b>ago</b>','al final','two days ago')+vsRow('2 · Nacer','«<b>Nací</b> en 1990.»','un verbo','I <b>was born</b> in 1990.','con was','I was born in 1990.')+vsRow('3 · hubo','«<b>Hubo</b> una fiesta.»','haber','<b>There was</b> a party.','there + was','There was a party.')+
     ojo('<span class="no">ago two days</span> → two days <b>ago</b>.'),
     rec:'hubo, había → <b>there was</b>, <b>there were</b>'})],
  [()=>({t:'Contar cómo estuvo algo',html:dlg([{id:'yoel',en:'<b>How was</b> your weekend?',es:'¿Qué tal tu fin de semana?'},{id:'giuliana',me:1,en:'It <b>was</b> great! I <b>was</b> at the river with my family.',es:'¡Estuvo genial! Estuve en el río con mi familia.'},{id:'giuliana',me:1,en:'<b>There were</b> a lot of people.',es:'Había mucha gente.'}]),
     rec:'<b>How was your</b>…? abre cualquier conversación'}),
   ()=>({t:'Antes y ahora',html:dosVs('Antes','Tingo María <b>was</b> small.','hace años','Ahora','It <b>is</b> bigger.','hoy','Tingo María was small.','It is bigger.')+ex('This café <b>was</b> a bank ten years ago.','Este café era un banco hace diez años.')+neuro('una buena historia compara <b>antes</b> y <b>ahora</b>.'),
     rec:'was → is · were → are',res:['How was…?','There was…']})]
 ],
 stepQ:[[],
  [Q1('ww',{ctx:fig('PA-02','🎉'),s:'Giuliana and Yoel ___ at a party.'},op('were',['was','Son dos: <b>were</b>.'],['are','La fiesta ya pasó: <b>were</b>.']),'ellos → <b>were</b>.',{tr:'Giuliana y Yoel estuvieron en una fiesta.'}),
   Q1('ww',{ctx:fig('PA-03','🌧️'),s:'It ___ rainy last night.'},op('was',['were','it → <b>was</b>.'],['is','<b>last night</b> ya pasó: <b>was</b>.']),'it + anoche → <b>was</b>.',{tr:'Anoche estuvo lluvioso.'}),
   Q1('ask',{ctx:fig('PA-01','✈️'),q:F('Was Joe at home yesterday?')},op('No, he wasn’t.',['No, he weren’t.','he → <b>wasn’t</b>.'],['No, he isn’t.','Preguntan con <b>Was</b>: wasn’t.']),'Was he…? → <b>wasn’t</b>.',{tr:'¿Joe estuvo en casa ayer?'})],
  [Q1('ago',hoy('«hace tres días» es…'),op('three days ago',['ago three days','<b>ago</b> va al final.'],['makes three days','Es palabra por palabra. Se dice three days <b>ago</b>.']),'tiempo + <b>ago</b>.'),
   Q1('last',{s:'She was in Cusco ___.'},op('last week',['the last week','<b>last week</b> va sin the.'],['in last week','<b>last week</b> va sin in.']),'<b>last</b> week, sin the.',{tr:'Ella estuvo en Cusco la semana pasada.'}),
   {type:'chips',tag:'ago',q:F('Arma la oración: «Estuve aquí hace una hora.»'),chunks:['I','was','here','an hour','ago'],ans:'I was here an hour ago',punct:'.',why:F('an hour <b>ago</b>.')}],
  [Q1('trap',hoy('¿Cómo se dice «Nací en Huánuco»?'),op('I was born in Huánuco.',['I born in Huánuco.','Falta <b>was</b>.'],['I did born in Huánuco.','Se dice <b>was born</b>.']),'I <b>was born</b>.'),
   Q1('trap',hoy('¿Cómo se dice «Hubo una reunión ayer»?'),op('There was a meeting yesterday.',['Had a meeting yesterday.','«Hubo» es <b>There was</b>.'],['It was a meeting yesterday.','Eso dice «Fue una reunión».']),'hubo → <b>There was</b>.'),
   Q1('last',hoy('«anoche» es…'),op('last night',['yesterday night','Se dice <b>last night</b>.'],['the past night','Se dice <b>last night</b>.']),'anoche → <b>last night</b>.')],
  [Q1('how',{q:F('How was the movie?')},op('It was very good.',['I was very good.','Hablas de la película: <b>It</b>.'],['It is at seven.','Pregunta qué tal <b>estuvo</b>.']),'How was…? → <b>It was</b>…',{tr:'¿Qué tal estuvo la película?'}),
   Q1('how',hoy('Un amigo vuelve de viaje. ¿Qué le preguntas?'),op('How was your trip?',['How is your trip?','El viaje ya terminó: <b>was</b>.'],['How were your trip?','trip es uno: <b>was</b>.']),'<b>How was</b> your trip?'),
   Q1('ww',oye('Joe was at the airport yesterday.'),opi(['PA-01','Aeropuerto'],['P-05','Casa','Escuchaste <b>at the airport</b> = en el aeropuerto.']),'<b>at the airport</b>.')]
 ],
 test:[
  G1('ww',{s:'My parents ___ at work last Monday.'},op('were',['was','parents = they.'],['are','<b>last Monday</b> ya pasó.']),'they → <b>were</b>.',{tr:'Mis padres estuvieron en el trabajo el lunes pasado.'}),
  G1('ask',{s:'___ you tired after the game?'},op('Were',['Was','you → <b>Were</b>.'],['Did','<b>tired</b> no es un verbo: Were.']),'you → <b>Were</b>.',{tr:'¿Estabas cansado después del partido?'}),
  G1('ago',{s:'The bus was here ten minutes ___.'},op('ago',['last','<b>last</b> va antes: last week.'],['before now','Se dice ten minutes <b>ago</b>.']),'hace diez minutos → ten minutes <b>ago</b>.',{tr:'El bus estuvo aquí hace diez minutos.'}),
  G1('last',{s:'We were in Lima ___ year.'},op('last',['the last','Sin <b>the</b>.'],['ago','<b>ago</b> va al final: a year ago.']),'<b>last</b> year.',{tr:'Estuvimos en Lima el año pasado.'}),
  G1('trap',{s:'___ two hotels here ten years ago.'},op('There were',['There was','Son dos: <b>were</b>.'],['They were','«Había» es <b>There were</b>.']),'había dos → <b>There were</b>.',{tr:'Había dos hoteles aquí hace diez años.'}),
  G1('trap',hoy('Elige la oración correcta.'),op('She was born in May.',['She born in May.','Falta <b>was</b>.'],['She is born in May.','Ya nació: <b>was</b>.']),'She <b>was born</b>.'),
  R1('ago',{ctx:()=>chatCtx('Hoy es viernes',[{id:'lillibella',en:'The party was three days ago!',es:'¡La fiesta fue hace tres días!'}]),q:F('¿Qué día fue la fiesta?')},op('El martes',['El lunes','Cuenta hacia atrás: jueves 1, miércoles 2, <b>martes 3</b>.'],['El próximo lunes','<b>ago</b> es hacia atrás.']),'viernes − 3 → <b>martes</b>.'),
  R1('how',{ctx:()=>noteCtx('⭐ Opinión de un hotel','The room was clean and the staff were friendly, but the breakfast was cold.'),q:F('¿Qué no le gustó?')},op('El desayuno',['El cuarto','<b>clean</b> = limpio.'],['El personal','<b>friendly</b> = amable.']),'the breakfast <b>was cold</b>.'),
  R1('ww',{ctx:()=>tableCtx('📋 Asistencia de ayer',['','Ayer'],[['Yoel','✅'],['Giuliana','❌'],['Lillibella','✅']]),q:F('¿Qué oración es correcta?')},op('Giuliana wasn’t in class yesterday.',['Yoel wasn’t in class yesterday.','Yoel tiene ✅.'],['Giuliana weren’t in class yesterday.','she → <b>wasn’t</b>.']),'❌ → <b>wasn’t</b>.'),
  R1('ask',oye("It was rainy last night. Today it's sunny.",'Escucha. ¿Cómo está el clima hoy?'),op('Soleado',['Lluvioso','Eso fue <b>last night</b> = anoche.'],['Frío','No habla de frío.']),'<b>Today it’s sunny.</b>')
 ],
 tags:{ww:[F('was o were'),1],ask:[F('Were you…? wasn’t'),1],last:[F('yesterday y last'),2],ago:[F('two days ago'),2],trap:[F('was born, there was'),3],how:[F('How was…?'),4]},
 matome:()=>tarjetasUno([{id:'PA-01',em:'✈️',w:'Joe <b>was</b> at the airport <b>yesterday</b>.',tr:'I, he, she, it',say:'Joe was at the airport yesterday.'},{id:'PA-02',em:'🎉',w:'They <b>were</b> at a party <b>two days ago</b>.',tr:'you, we, they',say:'They were at a party two days ago.'},{id:'PA-03',em:'🌧️',w:'It <b>was</b> rainy <b>last night</b>.',tr:'el clima',say:'It was rainy last night.'}])+ojo('<span class="no">ago two days</span> · <span class="no">the last week</span>')+enRes('was · were','last…','… ago')+neuro('pregúntale a alguien: <b>How was your weekend?</b>')
};
LEVELS.regp={key:'regp',label:'A1 · 📸 Past events',topic:'Regular past: ‑ed',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Cómo se escribe','Spelling')},{name:F('Cómo suena','Pronunciation')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Una acción terminada',html:lines(['Lavé, lavaste, lavó, lavaron…','En español, el final cambia con <b>cada persona</b>.'])+`<div class="fig1">${stk('PA-04','🚙')}</div>`+`<div class="sps">Yoel lav<b>ó</b> el auto.</div>`,
     rec:'lavé · lavaste · lavó · lavamos · lavaron'}),
   ()=>({t:'En inglés, un solo final',html:formula([{t:'wash'},'+',{t:'<em>‑ed</em>'},'=',{t:'wash<em>ed</em>',res:1}])+
     neuro('<b>washed</b> sirve para todos: I washed, she washed, they washed. Sin s, sin cambios.'),
     rec:'un final para <b>todas</b> las personas',res:['‑ed','igual para todos']})],
  [()=>({t:'Cuatro reglas',html:tarjetasUno([{id:'PA-04',em:'🚙',w:'wash → wash<b>ed</b>',tr:'casi siempre: + ed',say:'washed'},{em:'💃',w:'danc<b>e</b> → dance<b>d</b>',tr:'termina en e: solo + d',say:'danced'},{id:'P-07',em:'😢',w:'cr<b>y</b> → cr<b>ied</b>',tr:'consonante + y: ied',say:'cried'},{id:'PA-07',em:'🚌',w:'sto<b>p</b> → sto<b>pp</b>ed',tr:'corto, vocal + consonante: se duplica',say:'stopped'}]),
     rec:'+ ed · + d · ied · letra doble'}),
   ()=>({t:'En oraciones',html:tarjetasUno([{id:'PA-04',em:'🚙',w:'Yoel <b>washed</b> the car.',tr:'Yoel lavó el auto.',say:'Yoel washed the car.'},{id:'PA-05',em:'🪟',w:'Ariela <b>opened</b> the window.',tr:'Ariela abrió la ventana.',say:'Ariela opened the window.'},{id:'PA-06',em:'👵',w:'Giuliana <b>visited</b> her grandmother.',tr:'Giuliana visitó a su abuela.',say:'Giuliana visited her grandmother.'}])+
     ojo('vocal + y no cambia: pla<b>y</b> → play<b>ed</b>, enjo<b>y</b> → enjoy<b>ed</b>.'),
     rec:'visited no duplica la t: la fuerza está en <b>VI</b>sit',res:['washed','danced','cried','stopped']})],
  [()=>({t:'Tres sonidos',html:`<div class="ctx"><table><tr><th>suena</th><th>ejemplos</th></tr><tr><td><b class="mk">t</b></td><td>washed «uósht» ${SAY('washed')} · stopped «stopt» ${SAY('stopped')}</td></tr><tr><td><b class="mk">d</b></td><td>opened «óupend» ${SAY('opened')} · cried «craid» ${SAY('cried')}</td></tr><tr><td><b class="mk">id</b></td><td>visited «vísitid» ${SAY('visited')} · wanted «uóntid» ${SAY('wanted')}</td></tr></table></div>`+
     neuro('solo hay una regla que importa: la <b>e</b> suena únicamente después de <b>t</b> o <b>d</b>.'),
     rec:'después de t, d → <b>id</b> · los demás → una sola sílaba'}),
   ()=>({t:'Cuenta las sílabas',html:tarjetas([{em:'1️⃣',w:'<b>worked</b>',tr:'1: «uerkt»',say:'worked'},{em:'1️⃣',w:'<b>played</b>',tr:'1: «pleid»',say:'played'},{em:'1️⃣',w:'<b>watched</b>',tr:'1: «uócht»',say:'watched'},{em:'2️⃣',w:'<b>needed</b>',tr:'2: «níi-did»',say:'needed'}])+
     ojo('<span class="no">work-ed</span>, <span class="no">play-ed</span>, <span class="no">watch-ed</span>: no partas la palabra en dos.'),
     rec:'worked, played, watched = <b>1 sílaba</b>',res:['t','d','id']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Las personas','«lavé» · «lavó» · «lavaron»','cambia','<b>washed</b>','igual para todos','I washed. She washed. They washed.')+vsRow('2 · Sin was','«<b>Lavé</b> el auto.»','un verbo','I <b>washed</b> the car.','un verbo, sin was','I washed the car.')+vsRow('3 · ayudar','«Yo <b>ayudé</b>.»','','I <b>helped</b>.','«jelpt», 1 sílaba','I helped.')+
     ojo('<span class="no">I was washed the car.</span> → I <b>washed</b> the car.'),
     rec:'Un solo verbo: <b>I washed</b>.'})],
  [()=>({t:'Contar tu día',html:lines(['Une las acciones con <span class="k">then</span> (luego) y <span class="k">after that</span> (después de eso).'])+
     ex('Yesterday I <b>worked</b> until five.','Ayer trabajé hasta las cinco.')+ex('<b>Then</b> I <b>visited</b> my mother.','Luego visité a mi mamá.')+ex('<b>After that</b>, we <b>watched</b> a movie.','Después de eso, vimos una película.'),
     rec:'Yesterday… <b>Then</b>… <b>After that</b>…'}),
   ()=>({t:'¿Presente o pasado?',html:dosVs('Rutina','I <b>work</b> every day.','every day','Ayer','I <b>worked</b> yesterday.','yesterday','I work every day.','I worked yesterday.')+neuro('al escuchar, la diferencia es un sonido cortito al final. La <b>pista de tiempo</b> te ayuda.'),
     rec:'Busca la pista: <b>yesterday, last, ago</b>',res:['then','after that']})]
 ],
 stepQ:[[],
  [Q1('sp',{ctx:fig('PA-07','🚌'),s:'The bus ___.'},op('stopped',['stoped','Se duplica la p: sto<b>pp</b>ed.'],['stopt','Suena así, pero se escribe sto<b>pped</b>.']),'stop → sto<b>pp</b>ed.',{tr:'El bus se detuvo.'}),
   Q1('sp',{ctx:fig('P-07','😢'),s:'Lillibella ___.'},op('cried',['cryed','consonante + y → <b>ied</b>.'],['cryied','La y se va: cr<b>ied</b>.']),'cry → cr<b>ied</b>.',{tr:'Lillibella lloró.'}),
   Q1('sp',hoy('dance → …'),op('danced',['danceed','Ya termina en e: solo <b>+ d</b>.'],['dancied','Solo <b>+ d</b>: danced.']),'termina en e → <b>+ d</b>.')],
  [Q1('so',hoy('¿En cuál se pronuncia «id» al final?'),op('wanted',['washed','Suena «uósht»: la e no suena.'],['opened','Suena «óupend»: la e no suena.']),'después de t → <b>id</b>.'),
   Q1('so',hoy('¿Cuántas sílabas tiene «worked»?'),op('Una',['Dos','La <b>e</b> no suena: «uerkt».']),'worked = <b>1</b>.'),
   Q1('so',{say:'I watched TV.',hideSay:true,q:F('Escucha. ¿Qué dice?')},op('I watched TV.',['I watch TV.','Escucha el sonido <b>t</b> al final: watch<b>ed</b>.']),'«uóch<b>t</b>» → watch<b>ed</b>.')],
  [Q1('one',hoy('¿Cómo se dice «Ella limpió la casa»?'),op('She cleaned the house.',['She was cleaned the house.','Un solo verbo, sin was.'],['She cleaneds the house.','El pasado no lleva s.']),'She <b>cleaned</b>.'),
   Q1('one',{ctx:fig('PA-05','🪟'),s:'Ariela ___ the window.'},op('opened',['openned','No se duplica: la fuerza está en <b>O</b>pen.'],['did opened','Un solo verbo: <b>opened</b>.']),'open → open<b>ed</b>.',{tr:'Ariela abrió la ventana.'}),
   {type:'chips',tag:'one',q:F('Arma la oración: «Trabajamos ayer.»'),chunks:['We','worked','yesterday'],ans:'We worked yesterday',punct:'.',why:F('We <b>worked</b>, igual para todos.')}],
  [Q1('time',{s:'I ___ my grandmother last Sunday.'},op('visited',['visit','<b>last Sunday</b> ya pasó.'],['visitted','No se duplica la t: visi<b>t</b>ed.']),'last Sunday → visit<b>ed</b>.',{tr:'Visité a mi abuela el domingo pasado.'}),
   Q1('time',{s:'She ___ to music every night.'},op('listens',['listened','<b>every night</b> es rutina.'],['listen','she → listen<b>s</b>.']),'every night → listen<b>s</b>.',{tr:'Ella escucha música todas las noches.'}),
   Q1('story',hoy('¿Qué palabra une dos acciones en orden?'),op('Then',['Because','<b>Because</b> da una razón.'],['But','<b>But</b> muestra contraste.']),'luego → <b>Then</b>.')]
 ],
 test:[
  G1('sp',{s:'We ___ the trip very well.'},op('planned',['planed','Se duplica: pla<b>nn</b>ed.'],['plannied','La n se duplica y va ‑ed.']),'plan → pla<b>nn</b>ed.',{tr:'Planeamos el viaje muy bien.'}),
  G1('sp',{s:'He ___ English last year.'},op('studied',['studyed','consonante + y → <b>ied</b>.'],['studed','La y cambia a i: stud<b>ied</b>.']),'study → stud<b>ied</b>.',{tr:'Él estudió inglés el año pasado.'}),
  G1('sp',{s:'The children ___ in the park.'},op('played',['plaied','vocal + y no cambia: pla<b>yed</b>.'],['playd','Va <b>‑ed</b> completo.']),'play → play<b>ed</b>.',{tr:'Los niños jugaron en el parque.'}),
  G1('so',hoy('¿En cuál la «e» de ‑ed sí suena?'),op('needed',['cooked','Suena «cukt».'],['cleaned','Suena «clind».']),'después de d → <b>id</b>.'),
  G1('one',hoy('Elige la oración correcta.'),op('They helped my mother.',['They were helped my mother.','Un solo verbo, sin were.'],['They helpeds my mother.','El pasado no lleva s.']),'They <b>helped</b>.'),
  G1('time',{s:'Yoel ___ the car two hours ago.'},op('washed',['washes','<b>two hours ago</b> ya pasó.'],['is washing','<b>ago</b> es pasado.']),'ago → wash<b>ed</b>.',{ctx:fig('PA-04','🚙'),tr:'Yoel lavó el auto hace dos horas.'}),
  R1('story',{ctx:()=>chatCtx('Mensaje de Giuliana',[{id:'giuliana',en:'Yesterday I trained until six. Then I visited my grandmother. After that, I studied.',es:'Ayer entrené hasta las seis. Luego visité a mi abuela. Después estudié.'}]),q:F('¿Qué hizo al final?')},op('Estudió',['Entrenó','Eso fue primero.'],['Visitó a su abuela','Eso fue en segundo lugar: <b>Then</b>.']),'<b>After that</b>, I studied.'),
  R1('time',{ctx:()=>noteCtx('✅ Lista de hoy','<s>clean the office</s><br><s>call Joe</s><br>visit the bank'),q:F('Adelaida tachó lo que ya hizo. ¿Qué es verdad?')},op('She called Joe.',['She visited the bank.','El banco no está tachado.'],['She calls Joe.','Ya lo hizo: call<b>ed</b>.']),'tachado → <b>called</b>.'),
  R1('story',{ctx:()=>noteCtx('📰 Noticia corta','The bus to Huánuco stopped for two hours. The passengers waited in a restaurant.'),q:F('¿Dónde esperaron los pasajeros?')},op('En un restaurante',['En el bus','Dice <b>waited in a restaurant</b>.'],['En Huánuco','Allá iba el bus.']),'<b>waited in a restaurant</b>.'),
  R1('so',oye('Giuliana visited her grandmother.'),opi(['PA-06','Visitó a su abuela'],['PA-05','Abrió la ventana','Escuchaste <b>visited her grandmother</b>.']),'<b>visited her grandmother</b>.')
 ],
 tags:{sp:[F('cómo se escribe ‑ed'),1],so:[F('cómo suena ‑ed'),2],one:[F('un solo verbo, sin was'),3],time:[F('¿rutina o ayer?'),4],story:[F('then, after that'),4]},
 matome:()=>tarjetas([{id:'PA-04',em:'🚙',w:'wash<b>ed</b>',tr:'suena t',say:'washed'},{id:'PA-05',em:'🪟',w:'open<b>ed</b>',tr:'suena d',say:'opened'},{id:'PA-06',em:'👵',w:'visit<b>ed</b>',tr:'suena id',say:'visited'},{id:'PA-07',em:'🚌',w:'sto<b>pp</b>ed',tr:'letra doble',say:'stopped'},{id:'P-07',em:'😢',w:'cr<b>ied</b>',tr:'y → ied',say:'cried'},{em:'💃',w:'dance<b>d</b>',tr:'e + d',say:'danced'}])+ojo('<span class="no">I was washed the car</span> → I <b>washed</b> the car.')+enRes('igual para todos','t · d · id','then')+neuro('di en voz alta 5 cosas que hiciste ayer. Cuida la <b>‑ed</b>.')
};
LEVELS.irrp={key:'irrp',label:'A1 · 📸 Past events',topic:'Irregular past',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Los más usados','The most common')},{name:F('Familias de sonido','Sound families')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'También tenemos irregulares',html:lines(['No decimos «yo tení» ni «él hació». El español también tiene verbos rebeldes.'])+
     tarjetas([{em:'🎒',w:'tener → <b>tuve</b>'},{em:'🛠️',w:'hacer → <b>hice</b>'},{em:'🚶',w:'ir → <b>fui</b>'},{em:'📣',w:'decir → <b>dije</b>'}]),
     rec:'Los verbos más usados suelen ser <b>irregulares</b>.'}),
   ()=>({t:'Lo bueno del inglés',html:formula([{t:'fui · fue · fueron'},'→',{t:'<em>went</em>',res:1}])+
     neuro('aprendes <b>una</b> palabra y sirve para todas las personas. Hoy verás los que más se usan.'),
     rec:'una forma para <b>todos</b>',res:['go → went','have → had']})],
  [()=>({t:'Con su historia',html:tarjetasUno([{id:'PA-08',em:'🎣',w:'Joe <b>caught</b> a big fish.',tr:'catch → caught · atrapó, pescó',say:'Joe caught a big fish.'},{id:'PA-09',em:'🪙',w:'Lillibella <b>found</b> a coin.',tr:'find → found · encontró',say:'Lillibella found a coin.'},{id:'GIF-PA-01',em:'☕',w:'Ariela <b>broke</b> a cup.',tr:'break → broke · rompió',say:'Ariela broke a cup.'},{id:'PA-11',em:'🎂',w:'Adelaida <b>made</b> a cake.',tr:'make → made · hizo',say:'Adelaida made a cake.'},{id:'EX-13',em:'🧳',w:'Adelaida <b>went</b> to Lima last week.',tr:'go → went · fue',say:'Adelaida went to Lima last week.'}]),
     rec:'caught · found · broke · made · went'}),
   ()=>({t:'La lista de cada día',html:`<div class="ctx"><table><tr><th>hoy</th><th>ayer</th><th></th></tr>${[['go','went','ir'],['have','had','tener'],['do','did','hacer'],['get','got','conseguir, llegar'],['see','saw','ver'],['eat','ate','comer'],['come','came','venir'],['take','took','tomar, llevar'],['say','said','decir'],['give','gave','dar']].map(r=>`<tr><td>${r[0]}</td><td><b class="mk">${r[1]}</b> ${SAY(r[0]+'. '+r[1]+'.')}</td><td>${r[2]}</td></tr>`).join('')}</table></div>`+
     ojo('<b>said</b> suena «sed», no «seid».'),
     rec:'Apréndelos con una <b>frase</b>, no sueltos.',res:['went','had','did','got','saw']})],
  [()=>({t:'Agrúpalos por sonido',html:tarjetasUno([{em:'🎵',w:'bring → <b>brought</b> · buy → <b>bought</b> · catch → <b>caught</b>',tr:'suenan «-ot»',say:'brought, bought, caught'},{em:'🎵',w:'drink → <b>drank</b> · sing → <b>sang</b> · swim → <b>swam</b>',tr:'i → a',say:'drank, sang, swam'},{em:'🎵',w:'break → <b>broke</b> · speak → <b>spoke</b> · write → <b>wrote</b>',tr:'con o',say:'broke, spoke, wrote'},{em:'🎵',w:'cut → <b>cut</b> · put → <b>put</b>',tr:'no cambian',say:'cut, put'}]),
     rec:'Si ya sabes uno, tienes <b>toda la familia</b>.'}),
   ()=>({t:'Parecidos que confunden',html:tarjetas([{em:'👀',w:'see → <b>saw</b>',tr:'ver → vio',say:'saw'},{em:'🗣️',w:'say → <b>said</b>',tr:'decir → dijo',say:'said'},{em:'🧠',w:'think → <b>thought</b>',tr:'pensar → pensó',say:'thought'},{em:'🧑‍🏫',w:'teach → <b>taught</b>',tr:'enseñar → enseñó',say:'taught'}])+
     neuro('elige <b>tres</b> verbos hoy y repítelos mañana. Así se quedan.'),
     rec:'saw = vio · said = dijo',res:['-ought · -aught','i → a','con o']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · ser o ir','«<b>Fue</b> a Lima.» · «<b>Fue</b> bueno.»','la misma palabra','He <b>went</b>. · It <b>was</b> good.','dos palabras','He went. It was good.')+vsRow('2 · Sin ‑ed','«rompió»','','<b>broke</b>','no «breaked»','broke')+vsRow('3 · make o do','«<b>Hizo</b> una torta. <b>Hizo</b> su tarea.»','hacer','<b>made</b> a cake · <b>did</b> his homework','crear · cumplir','She made a cake. He did his homework.')+
     ojo('<span class="no">I was to Lima</span> → I <b>went</b> to Lima.'),
     rec:'fue (ir) → <b>went</b> · fue (ser) → <b>was</b>'})],
  [()=>({t:'Una anécdota',html:lines(['Lee cómo se mezclan regulares e irregulares.'])+
     noteCtx('🎣 El pez de Joe','Last Saturday Joe <b>went</b> to the river. He <b>waited</b> for two hours. Then he <b>caught</b> a big fish! He <b>was</b> very happy and <b>called</b> Ariela.')+`<div class="fig1">${stk('PA-08','🎣')}</div>`,
     rec:'cuándo + qué pasó + <b>cómo te sentiste</b>'}),
   ()=>({t:'Contar una mala noticia',html:dlg([{id:'ariela',en:'I’m sorry. I <b>broke</b> your cup.',es:'Lo siento. Rompí tu taza.'},{id:'adelaida',me:1,en:'Don’t worry! I <b>got</b> it for two soles.',es:'¡No te preocupes! Me costó dos soles.'}]),
     rec:'<b>I’m sorry. I</b> + pasado…',res:['anécdotas','disculpas']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('PA-09','🪙'),s:'Lillibella ___ a coin.'},op('found',['finded','find no lleva ‑ed: <b>found</b>.'],['finds','La moneda ya está en su mano: <b>found</b>.']),'find → <b>found</b>.',{tr:'Lillibella encontró una moneda.'}),
   Q1('form',{ctx:fig('PA-10','☕'),s:'Ariela ___ a cup.'},op('broke',['breaked','break no lleva ‑ed: <b>broke</b>.'],['was broke','Un solo verbo: <b>broke</b>.']),'break → <b>broke</b>.',{tr:'Ariela rompió una taza.'}),
   Q1('form',oye('Adelaida made a cake.'),opi(['PA-11','Hizo una torta'],['EX-13','Fue a Lima','Escuchaste <b>made a cake</b> = hizo una torta.']),'<b>made a cake</b>.')],
  [Q1('fam',hoy('drink → drank, sing → sang. Entonces swim → …'),op('swam',['swimmed','Es de la familia i → <b>a</b>.'],['swom','La i cambia a <b>a</b>: swam.']),'i → a: <b>swam</b>.'),
   Q1('fam',hoy('¿Cuál significa «dijo»?'),op('said',['saw','<b>saw</b> es «vio».'],['sat','<b>sat</b> es «se sentó».']),'say → <b>said</b>.'),
   Q1('fam',{s:'I ___ my keys on the table an hour ago.'},op('put',['putted','<b>put</b> no cambia.'],['puts','Hace una hora: <b>put</b>.']),'put → <b>put</b>.',{tr:'Puse mis llaves en la mesa hace una hora.'})],
  [Q1('go',hoy('¿Cómo se dice «Fuimos al mercado»?'),op('We went to the market.',['We were to the market.','«Fuimos» de ir es <b>went</b>.'],['We goed to the market.','go → <b>went</b>.']),'ir → <b>went</b>.'),
   Q1('md',{s:'Yoel ___ his homework last night.'},op('did',['made','La tarea se cumple: <b>do</b> → did.'],['doed','do → <b>did</b>.']),'do homework → <b>did</b>.',{tr:'Yoel hizo su tarea anoche.'}),
   Q1('go',hoy('«La fiesta fue divertida.»'),op('The party was fun.',['The party went fun.','Aquí «fue» es de ser: <b>was</b>.'],['The party did fun.','ser → <b>was</b>.']),'ser → <b>was</b>.')],
  [Q1('story',{ctx:()=>noteCtx('🎣','Joe went to the river. He waited for two hours. Then he caught a big fish.'),q:F('¿Qué pasó antes de atrapar el pez?')},op('Esperó dos horas',['Llamó a Ariela','Eso no está en este texto.'],['Comió pescado','No dice que comió.']),'<b>waited for two hours</b>.'),
   {type:'chips',tag:'form',q:F('Arma la oración: «Vi a tu hermano ayer.»'),chunks:['I','saw','your brother','yesterday'],ans:'I saw your brother yesterday',punct:'.',why:F('see → <b>saw</b>.')},
   Q1('mix',{s:'We ___ to the park and played soccer.'},op('went',['goed','go → <b>went</b>.'],['go','<b>played</b> es pasado: went.']),'go → <b>went</b>.',{tr:'Fuimos al parque y jugamos fútbol.'})]
 ],
 test:[
  G1('form',{ctx:fig('PA-08','🎣'),s:'Joe ___ a big fish.'},op('caught',['catched','catch no lleva ‑ed: <b>caught</b>.'],['catches','Ya lo tiene: <b>caught</b>.']),'catch → <b>caught</b>.',{tr:'Joe pescó un pez grande.'}),
  G1('form',{s:'I ___ the bus to work this morning.'},op('took',['taked','take → <b>took</b>.'],['taken','Aquí va <b>took</b>.']),'take → <b>took</b>.',{tr:'Tomé el bus al trabajo esta mañana.'}),
  G1('go',{s:'They ___ to church last Sunday.'},op('went',['were','«fueron» de ir es <b>went</b>.'],['go','<b>last Sunday</b> ya pasó.']),'ir → <b>went</b>.',{tr:'Fueron a la iglesia el domingo pasado.'}),
  G1('md',{ctx:fig('PA-11','🎂'),s:'Adelaida ___ a cake for the party.'},op('made',['did','Crear algo: <b>make</b> → made.'],['maked','make → <b>made</b>.']),'crear → <b>made</b>.',{tr:'Adelaida hizo una torta para la fiesta.'}),
  G1('fam',hoy('¿Cuál es el pasado de «write»?'),op('wrote',['writed','Es de la familia con <b>o</b>.'],['writ','Se escribe wr<b>ote</b>.']),'write → <b>wrote</b>.'),
  G1('mix',hoy('Elige la oración correcta.'),op('She had a headache and stayed at home.',['She haved a headache and stayed at home.','have → <b>had</b>.'],['She had a headache and stay at home.','Todo es pasado: stay<b>ed</b>.']),'<b>had</b> + stay<b>ed</b>.'),
  R1('story',{ctx:()=>chatCtx('Mensaje de Lillibella',[{id:'lillibella',en:'I went to the market and I found 10 soles! I gave the money to the lady.',es:'Fui al mercado y encontré 10 soles. Le di el dinero a la señora.'}]),q:F('¿Qué hizo Lillibella con el dinero?')},op('Se lo dio a la señora',['Lo gastó','<b>gave</b> = dio.'],['Lo perdió','<b>found</b> = encontró.']),'<b>gave</b> the money.'),
  R1('md',{ctx:()=>noteCtx('🚓 Reporte','On Monday at 9:00 a man broke a window and took a laptop.'),q:F('¿Qué se llevó el hombre?')},op('Una laptop',['Una ventana','La ventana la <b>rompió</b> (broke).'],['Dinero','No habla de dinero.']),'<b>took</b> a laptop = se llevó.'),
  R1('mix',{ctx:()=>chatCtx('Llegas tarde al trabajo',[{id:'adelaida',en:'What happened?',es:'¿Qué pasó?'}]),q:F('Perdiste el bus. ¿Qué dices?')},op('I’m sorry. I missed the bus.',['I’m sorry. I lost the bus.','«Perder el bus» es <b>miss</b>. lost = se te perdió.'],['I’m sorry. I miss the bus.','Ya pasó: miss<b>ed</b>.']),'perder el bus → <b>missed</b>.'),
  R1('form',oye('Ariela broke a cup.'),opi(['PA-10','Rompió una taza'],['PA-11','Hizo una torta','Escuchaste <b>broke a cup</b> = rompió una taza.']),'<b>broke a cup</b>.')
 ],
 tags:{form:[F('found, broke, caught, made'),1],fam:[F('familias de sonido'),2],go:[F('went o was'),3],md:[F('made o did'),3],story:[F('entender una anécdota'),4],mix:[F('regulares e irregulares juntos'),4]},
 matome:()=>tarjetas([{id:'PA-08',em:'🎣',w:'catch → <b>caught</b>',say:'caught'},{id:'PA-09',em:'🪙',w:'find → <b>found</b>',say:'found'},{id:'PA-10',em:'☕',w:'break → <b>broke</b>',say:'broke'},{id:'PA-11',em:'🎂',w:'make → <b>made</b>',say:'made'},{id:'EX-13',em:'🧳',w:'go → <b>went</b>',say:'went'},{em:'🏠',w:'have → <b>had</b>',say:'had'}])+ojo('fue a Lima = <b>went</b> · fue bueno = <b>was</b>')+enRes('igual para todos','sin ‑ed','familias')+neuro('cuenta una anécdota en 4 frases: <b>Last week I went</b>…')
};
LEVELS.did={key:'did',label:'A1 · 📸 Past events',topic:'Did and didn’t',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('didn’t')},{name:F('Did you…?')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'No estudié. ¿Estudiaste?',html:lines(['En español el verbo sigue en pasado: «no <b>estudió</b>», «¿<b>estudió</b>?».'])+`<div class="fig1">${stk('PA-12','🎮')}</div>`+`<div class="sps">Yoel <b>no estudió</b>. Jugó videojuegos.</div>`,
     rec:'no + verbo en <b>pasado</b>'}),
   ()=>({t:'El inglés usa un ayudante',html:formula([{t:'don’t · doesn’t'},'→',{t:'<em>didn’t</em>',res:1}])+formula([{t:'Do · Does…?'},'→',{t:'<em>Did</em>…?',res:1}])+
     neuro('<b>did</b> se pone el pasado encima. Así el verbo queda libre y vuelve a su forma normal.'),
     rec:'do, does → <b>did</b>',res:['didn’t','Did…?']})],
  [()=>({t:'didn’t + verbo normal',html:formula([{t:'He'},'+',{t:'<em>didn’t</em>'},'+',{t:'study',s:'sin pasado'}])+
     tarjetasUno([{id:'PA-12',em:'🎮',w:'Yoel <b>didn’t study</b>. He played video games.',tr:'Yoel no estudió. Jugó videojuegos.',say:"Yoel didn't study. He played video games."}])+
     ex('I <b>didn’t go</b> to work yesterday.','No fui al trabajo ayer.')+
     ojo('<span class="no">didn’t studied</span> · <span class="no">didn’t went</span> → didn’t <b>study</b>, didn’t <b>go</b>.'),
     rec:'didn’t + verbo <b>normal</b>, para todos'}),
   ()=>({t:'Un pasado basta',html:`<div class="ctx"><table><tr><th>✅</th><th>❌</th></tr><tr><td>She <b class="mk">washed</b> it.</td><td>She didn’t <b class="mk">wash</b> it. ${SAY("She didn't wash it.")}</td></tr><tr><td>He <b class="mk">went</b>.</td><td>He didn’t <b class="mk">go</b>. ${SAY("He didn't go.")}</td></tr><tr><td>They <b class="mk">saw</b> us.</td><td>They didn’t <b class="mk">see</b> us. ${SAY("They didn't see us.")}</td></tr><tr><td>I <b class="mk">had</b> time.</td><td>I didn’t <b class="mk">have</b> time. ${SAY("I didn't have time.")}</td></tr></table></div>`+
     neuro('es como la <b>s</b> de doesn’t: si el ayudante la tiene, el verbo no.'),
     rec:'went → didn’t <b>go</b> · saw → didn’t <b>see</b>',res:['didn’t go','didn’t see','didn’t have']})],
  [()=>({t:'Did + quién + verbo',html:formula([{t:'<em>Did</em>'},'+',{t:'the cat'},'+',{t:'eat',s:'normal'},'+',{t:'the fish?'}])+
     dlg([{id:'lillibella',en:'<b>Did</b> the cat <b>eat</b> the fish?',es:'¿El gato se comió el pescado?'},{id:'yoel',me:1,en:'Yes, it <b>did</b>!',es:'¡Sí!'}])+`<div class="fig1">${stk('GIF-PA-02','🐱')}</div>`,
     rec:'<b>Did</b> al inicio, verbo <b>normal</b>'}),
   ()=>({t:'Responder',html:tarjetasUno([{id:'PA-13',em:'🚕',w:'<b>Did</b> Joe take the bus? — No, he <b>didn’t</b>. He took a taxi.',tr:'¿Joe tomó el bus? — No. Tomó un taxi.',say:"Did Joe take the bus? No, he didn't. He took a taxi."},{id:'EX-04',em:'🏅',w:'<b>Did</b> Giuliana win? — Yes, she <b>did</b>.',tr:'¿Giuliana ganó? — Sí.',say:'Did Giuliana win? Yes, she did.'}])+
     lines(['Después de decir <b>didn’t</b>, cuenta qué pasó: el verbo <b>vuelve al pasado</b>.']),
     rec:'No, he <b>didn’t</b>. He <b>took</b> a taxi.',res:['Did you…?','Yes, I did.','No, I didn’t.']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Un pasado','«No <b>fui</b>.»','verbo en pasado','I didn’t <b>go</b>.','verbo normal',"I didn't go.")+vsRow('2 · Con be','«No <b>estuve</b>.»','','I <b>wasn’t</b> there.','sin did',"I wasn't there.")+vsRow('3 · Preguntar','«¿<b>Comiste</b>?»','solo la voz','<b>Did</b> you <b>eat</b>?','Did + normal','Did you eat?')+
     ojo('<span class="no">Did you went?</span> → Did you <b>go</b>? · <span class="no">I didn’t was</span> → I <b>wasn’t</b>.'),
     rec:'acción → <b>did</b> · ser, estar → <b>was, were</b>'})],
  [()=>({t:'¿Qué tal tu fin de semana?',html:dlg([{id:'joe',en:'<b>Did</b> you <b>have</b> a good weekend?',es:'¿Tuviste un buen fin de semana?'},{id:'ariela',me:1,en:'Yes, I <b>did</b>! I <b>went</b> to the river.',es:'¡Sí! Fui al río.'},{id:'joe',en:'<b>Did</b> you <b>swim</b>?',es:'¿Nadaste?'},{id:'ariela',me:1,en:'No, I <b>didn’t</b>. The water <b>was</b> cold!',es:'No. ¡El agua estaba fría!'}]),
     rec:'pregunta → respuesta → <b>un detalle más</b>'}),
   ()=>({t:'Explicar un problema',html:dlg([{em:'🧑‍💼',en:'<b>Did</b> you <b>receive</b> the package?',es:'¿Recibió el paquete?'},{id:'adelaida',me:1,en:'No, I <b>didn’t</b>. It <b>didn’t arrive</b>.',es:'No. No llegó.'}])+neuro('<b>It didn’t work.</b> = No funcionó. Muy útil para reclamos.'),
     rec:'It <b>didn’t arrive</b>. · It <b>didn’t work</b>.',res:['conversar','reclamar']})]
 ],
 stepQ:[[],
  [Q1('base',{ctx:fig('PA-12','🎮'),s:'Yoel didn’t ___.'},op('study',['studied','didn’t ya tiene el pasado: <b>study</b>.'],['studies','didn’t + verbo normal: <b>study</b>.']),'didn’t + <b>study</b>.',{tr:'Yoel no estudió.'}),
   Q1('base',{s:'We ___ to the party last night.'},op('didn’t go',['didn’t went','Un solo pasado: didn’t <b>go</b>.'],['don’t went','Anoche: <b>didn’t</b> go.']),'didn’t + <b>go</b>.',{tr:'No fuimos a la fiesta anoche.'}),
   Q1('all',hoy('¿«didn’t» cambia con he o she?'),op('No, es igual para todos',['Sí, es doesn’t','<b>doesn’t</b> es presente. En pasado: <b>didn’t</b>.']),'he <b>didn’t</b>, they <b>didn’t</b>.')],
  [Q1('ask',{ctx:fig('PA-14','🐱'),s:'___ the cat eat the fish?'},op('Did',['Does','El plato ya está vacío: <b>Did</b>.'],['Was','<b>eat</b> es una acción: <b>Did</b>.']),'acción pasada → <b>Did</b>…?',{tr:'¿El gato se comió el pescado?'}),
   Q1('short',{ctx:fig('EX-04','🏅'),q:F('Did Giuliana win?')},op('Yes, she did.',['Yes, she won it did.','La respuesta corta es: Yes, she <b>did</b>.'],['Yes, she was.','Preguntan con Did: <b>did</b>.']),'Did…? → <b>did</b>.',{tr:'¿Giuliana ganó?'}),
   Q1('back',{ctx:fig('PA-13','🚕'),s:'Joe didn’t take the bus. He ___ a taxi.'},op('took',['take','Aquí no hay didn’t: el verbo va en pasado, <b>took</b>.'],['did take','En afirmativo: <b>took</b>.']),'afirmativo → <b>took</b>.',{tr:'Joe no tomó el bus. Tomó un taxi.'})],
  [Q1('be',{s:'I ___ at home yesterday.'},op('wasn’t',['didn’t','«No estuve» = be: <b>wasn’t</b>.'],['didn’t was','be no usa did: <b>wasn’t</b>.']),'estar → <b>wasn’t</b>.',{tr:'No estuve en casa ayer.'}),
   Q1('ask',hoy('¿Cómo se dice «¿Viste la película?»?'),op('Did you see the movie?',['Did you saw the movie?','Did ya tiene el pasado: <b>see</b>.'],['You saw the movie?','Falta <b>Did</b> al inicio.']),'Did you <b>see</b>…?'),
   {type:'chips',tag:'base',q:F('Arma la oración: «No tuve tiempo.»'),chunks:['I','didn’t','have','time'],ans:'I didn’t have time',punct:'.',why:F('had → didn’t <b>have</b>.')}],
  [Q1('real',{q:F('Did you have a good weekend?')},op('Yes, I did. I visited my family.',['Yes, I had.','Repite el ayudante: Yes, I <b>did</b>.'],['Yes, I do.','Preguntan por el pasado: <b>did</b>.']),'<b>did</b> + un detalle.',{tr:'¿Tuviste un buen fin de semana?'}),
   Q1('real',hoy('Compraste una licuadora y no funciona. ¿Qué dices en la tienda?'),op('I bought this yesterday, but it didn’t work.',['I bought this yesterday, but it didn’t worked.','didn’t + <b>work</b>.'],['I didn’t bought this yesterday.','Sí la compraste, y sería didn’t <b>buy</b>.']),'<b>bought</b>… <b>didn’t work</b>.'),
   Q1('short',oye("Did Joe take the bus? No, he didn't. He took a taxi."),opi(['PA-13','En taxi'],['PR-06','En bus','Escuchaste <b>No, he didn’t. He took a taxi.</b>']),'He <b>took a taxi</b>.')]
 ],
 test:[
  G1('base',{s:'She ___ breakfast this morning.'},op('didn’t have',['didn’t had','Un solo pasado: didn’t <b>have</b>.'],['hadn’t','Con «desayunar»: <b>didn’t have</b>.']),'didn’t + <b>have</b>.',{tr:'Ella no desayunó esta mañana.'}),
  G1('ask',{s:'Did you ___ Joe yesterday?'},op('call',['called','Did ya tiene el pasado.'],['calls','Did + verbo normal.']),'Did you <b>call</b>…?',{tr:'¿Llamaste a Joe ayer?'}),
  G1('back',{s:'I didn’t buy the red shirt. I ___ the blue one.'},op('bought',['buy','Afirmativo en pasado: <b>bought</b>.'],['didn’t buy','Dices cuál <b>sí</b> compraste.']),'buy → <b>bought</b>.',{tr:'No compré la camisa roja. Compré la azul.'}),
  G1('be',{s:'___ you at school yesterday?'},op('Were',['Did','No hay verbo de acción: <b>Were</b>.'],['Was','you → <b>Were</b>.']),'estar → <b>Were</b>.',{tr:'¿Estuviste en la escuela ayer?'}),
  G1('short',{q:F('Did they arrive on time?')},op('No, they didn’t.',['No, they weren’t.','Preguntan con <b>Did</b>.'],['No, they don’t.','Es pasado: <b>didn’t</b>.']),'Did…? → <b>didn’t</b>.',{tr:'¿Llegaron a tiempo?'}),
  G1('base',hoy('Elige la oración correcta.'),op('He didn’t say anything.',['He didn’t said anything.','didn’t + <b>say</b>.'],['He didn’t say nothing.','Doble negación: didn’t… <b>anything</b>.']),'didn’t <b>say anything</b>.'),
  R1('real',{ctx:()=>chatCtx('Mensaje de la tienda',[{em:'🧑‍💼',en:'Hello. We sent your package on Monday. Did it arrive?',es:'Hola. Enviamos su paquete el lunes. ¿Llegó?'}]),q:F('No llegó. ¿Qué respondes?')},op('No, it didn’t.',['No, it wasn’t.','Preguntan con <b>Did</b>.'],['No, it doesn’t.','Es pasado: <b>didn’t</b>.']),'Did it…? → <b>No, it didn’t.</b>'),
  R1('back',{ctx:()=>noteCtx('📝 Nota de Adelaida','I went to the bank, but I didn’t have time to go to the market. Can you buy the rice?'),q:F('¿Qué falta hacer?')},op('Comprar el arroz',['Ir al banco','<b>I went to the bank</b> = ya fue.'],['Nada, ya hizo todo','<b>didn’t have time</b> to go to the market.']),'Falta el <b>rice</b>.'),
  R1('ask',{ctx:()=>noteCtx('🕵️ Eres detective','Alguien se comió la torta. Yoel estaba en la cocina.'),q:F('¿Qué le preguntas a Yoel?')},op('Did you eat the cake?',['Did you ate the cake?','Did + <b>eat</b>.'],['Do you eat cake?','Eso pregunta por su rutina.']),'<b>Did you eat</b>…?'),
  R1('short',oye("Yoel didn't study. He played video games.",'Escucha. ¿Qué hizo Yoel?'),opi(['PA-12','Jugó'],['VD-09','Estudió','Escuchaste <b>didn’t study</b> = no estudió.']),'He <b>played video games</b>.')
 ],
 tags:{base:[F('didn’t + verbo normal'),1],all:[F('igual para todos'),1],ask:[F('Did you…?'),2],short:[F('Yes, I did · No, I didn’t'),2],back:[F('volver al pasado: He took…'),2],be:[F('wasn’t, no didn’t'),3],real:[F('conversar y reclamar'),4]},
 matome:()=>formula([{t:'He'},'+',{t:'<em>didn’t</em>'},'+',{t:'study'}])+formula([{t:'<em>Did</em>'},'+',{t:'he'},'+',{t:'study?'}])+tarjetas([{id:'PA-12',em:'🎮',w:'He <b>didn’t study</b>.',tr:'He played.',say:"He didn't study. He played."},{id:'PA-13',em:'🚕',w:'He <b>didn’t take</b> the bus.',tr:'He took a taxi.',say:"He didn't take the bus. He took a taxi."},{id:'PA-14',em:'🐱',w:'<b>Did</b> the cat <b>eat</b>…?',tr:'Yes, it did.',say:'Did the cat eat the fish? Yes, it did.'},{id:'EX-04',em:'🏅',w:'<b>Did</b> she <b>win</b>?',tr:'Yes, she did.',say:'Did she win? Yes, she did.'}])+ojo('<span class="no">didn’t went</span> · <span class="no">Did you saw</span>')+enRes('un solo pasado','be → wasn’t')+neuro('di 2 cosas que hiciste ayer y 2 que <b>no</b>.')
};
LEVELS.whp={key:'whp',label:'A1 · 📸 Past events',topic:'Where did you go?',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Wh- + did')},{name:F('Wh- + was, were')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Pedir detalles',html:lines(['Las buenas historias responden a estas preguntas.'])+
     tarjetas([{id:'PA-15',em:'🏖️',w:'¿<b>Adónde</b> fuiste?'},{id:'PA-16',em:'🎈',w:'¿<b>Qué</b> compraste?'},{id:'PA-17',em:'🚌',w:'¿<b>Por qué</b> llegaste tarde?'},{em:'🗓️',w:'¿<b>Cuándo</b> volviste?'}]),
     rec:'adónde · qué · por qué · cuándo'}),
   ()=>({t:'Tres piezas que ya conoces',html:formula([{t:'<em>Where</em>'},'+',{t:'<em>did</em>'},'+',{t:'she go?'}])+
     neuro('sabes las palabras Wh- y sabes <b>did</b>. Solo hay que juntarlas en orden.'),
     rec:'Wh- + <b>did</b> + quién + verbo',res:['Where','What','Why','When']})],
  [()=>({t:'La fórmula',html:formula([{t:'<em>What</em>'},'+',{t:'did'},'+',{t:'Lillibella'},'+',{t:'buy?'}])+
     tarjetasUno([{id:'PA-15',em:'🏖️',w:'<b>Where did</b> Ariela <b>go</b>? — To the beach.',tr:'¿Adónde fue Ariela? — A la playa.',say:'Where did Ariela go? To the beach.'},{id:'PA-16',em:'🎈',w:'<b>What did</b> Lillibella <b>buy</b>? — A balloon.',tr:'¿Qué compró Lillibella? — Un globo.',say:'What did Lillibella buy? A balloon.'},{id:'PA-17',em:'🚌',w:'<b>Why did</b> Yoel <b>arrive</b> late? — Because the bus broke down.',tr:'¿Por qué llegó tarde Yoel? — Porque el bus se malogró.',say:'Why did Yoel arrive late? Because the bus broke down.'}]),
     rec:'el verbo va <b>normal</b>: go, buy, arrive'}),
   ()=>({t:'La respuesta vuelve al pasado',html:dlg([{id:'joe',en:'What time <b>did</b> you <b>get</b> home?',es:'¿A qué hora llegaste a casa?'},{id:'giuliana',me:1,en:'I <b>got</b> home at nine.',es:'Llegué a casa a las nueve.'},{id:'joe',en:'Who <b>did</b> you <b>go</b> with?',es:'¿Con quién fuiste?'},{id:'giuliana',me:1,en:'I <b>went</b> with Yoel.',es:'Fui con Yoel.'}]),
     rec:'did you <b>get</b>? → I <b>got</b> · did you <b>go</b>? → I <b>went</b>',res:['Where did…?','What did…?','Why did…?']})],
  [()=>({t:'Con ser y estar',html:formula([{t:'<em>Where</em>'},'+',{t:'<em>were</em>'},'+',{t:'you?'}])+
     ex('<b>Where were</b> you last night?','¿Dónde estuviste anoche?')+ex('<b>Who was</b> your first teacher?','¿Quién fue tu primer profesor?')+ex('<b>How was</b> the food?','¿Qué tal estuvo la comida?')+
     ojo('sin did: <span class="no">Where did you were?</span> → Where <b>were</b> you?'),
     rec:'estar, ser → Wh- + <b>was, were</b>'}),
   ()=>({t:'¿did o was?',html:`<div class="ctx"><table><tr><th>acción → did</th><th>ser, estar → was, were</th></tr><tr><td>Where <b class="mk">did</b> you <b>go</b>? ${SAY('Where did you go?')}</td><td>Where <b class="mk">were</b> you? ${SAY('Where were you?')}</td></tr><tr><td>What <b class="mk">did</b> he <b>say</b>? ${SAY('What did he say?')}</td><td>What <b class="mk">was</b> his name? ${SAY('What was his name?')}</td></tr><tr><td>When <b class="mk">did</b> it <b>start</b>? ${SAY('When did it start?')}</td><td>When <b class="mk">was</b> the party? ${SAY('When was the party?')}</td></tr></table></div>`+
     neuro('busca la acción. ¿Hay una (go, say, start)? Usa <b>did</b>.'),
     rec:'acción → <b>did</b>',res:['Where were you?','How was it?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Dos pasados','«¿Adónde <b>fuiste</b>?»','uno','Where <b>did</b> you <b>go</b>?','did tiene el pasado','Where did you go?')+vsRow('2 · Pasar','«¿Qué <b>pasó</b>?»','','What <b>happened</b>?','sin did','What happened?')+vsRow('3 · ¿Quién…?','«¿<b>Quién</b> llamó?»','','<b>Who</b> called?','sin did','Who called?')+
     ojo('<b>What happened?</b> y <b>Who called?</b> son especiales: What y Who <b>hacen</b> la acción.'),
     rec:'<b>What happened?</b> apréndela entera'})],
  [()=>({t:'Una entrevista',html:dlg([{em:'🎤',en:'When <b>did</b> you <b>start</b> karate?',es:'¿Cuándo empezaste karate?'},{id:'giuliana',me:1,en:'I <b>started</b> five years ago.',es:'Empecé hace cinco años.'},{em:'🎤',en:'Why <b>did</b> you <b>choose</b> it?',es:'¿Por qué lo elegiste?'},{id:'giuliana',me:1,en:'Because my friend <b>invited</b> me.',es:'Porque mi amiga me invitó.'}]),
     rec:'When did you start? → … <b>ago</b>'}),
   ()=>({t:'Mostrar interés',html:dlg([{id:'yoel',en:'I <b>lost</b> my phone.',es:'Perdí mi celular.'},{id:'ariela',me:1,en:'Oh no! <b>Where did you lose it?</b>',es:'¡Ay, no! ¿Dónde lo perdiste?'}])+neuro('para que una conversación siga, responde con <b>otra pregunta</b>.'),
     rec:'escucha y pregunta: Where? When? <b>What happened?</b>',res:['entrevistar','mostrar interés']})]
 ],
 stepQ:[[],
  [Q1('did',{ctx:fig('PA-15','🏖️'),s:'Where ___ Ariela go?'},op('did',['was','<b>go</b> es una acción: <b>did</b>.'],['does','Ya pasó: <b>did</b>.']),'acción → <b>did</b>.',{tr:'¿Adónde fue Ariela?'}),
   Q1('base',{ctx:fig('PA-16','🎈'),s:'What did Lillibella ___?'},op('buy',['bought','did ya tiene el pasado: <b>buy</b>.'],['buys','did + verbo normal.']),'did + <b>buy</b>.',{tr:'¿Qué compró Lillibella?'}),
   Q1('word',{ctx:fig('PA-17','🚌'),s:'___ did Yoel arrive late? — Because the bus broke down.'},op('Why',['When','<b>Because</b> da una razón: <b>Why</b>.'],['Where','<b>Because</b> da una razón: <b>Why</b>.']),'Because → <b>Why</b>.',{tr:'¿Por qué llegó tarde Yoel? — Porque el bus se malogró.'})],
  [Q1('was',{s:'Where ___ you yesterday at five?'},op('were',['did','No hay acción: <b>were</b>.'],['was','you → <b>were</b>.']),'estar → <b>were</b>.',{tr:'¿Dónde estabas ayer a las cinco?'}),
   Q1('was',{s:'What time ___ the class start?'},op('did',['was','<b>start</b> es una acción: <b>did</b>.'],['is','Ya pasó y hay acción: <b>did</b>.']),'start → <b>did</b>.',{tr:'¿A qué hora empezó la clase?'}),
   {type:'chips',tag:'did',q:F('Arma la pregunta: «¿Qué dijo él?»'),chunks:['What','did','he','say'],ans:'What did he say',punct:'?',why:F('What + <b>did</b> + he + say?')}],
  [Q1('hap',hoy('¿Cómo se dice «¿Qué pasó?»?'),op('What happened?',['What did happen?','Es especial: <b>What happened?</b>'],['What passed?','«pasar» aquí es <b>happen</b>.']),'<b>What happened?</b>'),
   Q1('base',hoy('¿Cómo se dice «¿Adónde fuiste?»?'),op('Where did you go?',['Where did you went?','Un solo pasado: <b>go</b>.'],['Where you went?','Falta <b>did</b>.']),'did you <b>go</b>?'),
   Q1('hap',hoy('Suena el teléfono y tu mamá contesta. ¿Cómo preguntas «¿Quién llamó?»?'),op('Who called?',['Who did call?','Who hace la acción: sin did.'],['Who was called?','Se dice <b>Who called?</b>']),'<b>Who called?</b>')],
  [Q1('talk',{ctx:()=>chatCtx('Un amigo te cuenta',[{id:'joe',en:'I went to Lima last week.',es:'Fui a Lima la semana pasada.'}]),q:F('¿Qué pregunta muestra interés?')},op('What did you do there?',['Where did you go?','Ya te lo dijo: a Lima.'],['When did you go?','Ya te lo dijo: last week.']),'pregunta algo <b>nuevo</b>.'),
   Q1('word',{q:F('When did you start this job?')},op('Two years ago.',['Because I like it.','Eso responde a <b>Why</b>.'],['In the office.','Eso responde a <b>Where</b>.']),'When…? → <b>two years ago</b>.',{tr:'¿Cuándo empezaste este trabajo?'}),
   Q1('word',oye('Where did Ariela go?','Escucha la pregunta. ¿Cuál es la respuesta?'),op('To the beach.',['A balloon.','Eso responde a <b>What</b>.'],['Yesterday.','Eso responde a <b>When</b>.']),'Where…? → <b>To the beach.</b>')]
 ],
 test:[
  G1('did',{s:'When ___ your parents meet?'},op('did',['were','<b>meet</b> es una acción.'],['do','Ya pasó: <b>did</b>.']),'acción → <b>did</b>.',{tr:'¿Cuándo se conocieron tus padres?'}),
  G1('base',{s:'Why did she ___?'},op('leave',['left','did ya tiene el pasado.'],['leaves','did + verbo normal.']),'did + <b>leave</b>.',{tr:'¿Por qué se fue?'}),
  G1('was',{s:'How ___ the concert?'},op('was',['did','No hay acción: <b>was</b>.'],['were','concert es uno: <b>was</b>.']),'¿qué tal? → <b>How was</b>.',{tr:'¿Qué tal estuvo el concierto?'}),
  G1('word',{s:'___ did you go with? — With my sister.'},op('Who',['Where','La respuesta es una persona.'],['What','La respuesta es una persona.']),'persona → <b>Who</b>.',{tr:'¿Con quién fuiste? — Con mi hermana.'}),
  G1('hap',{q:F('Ves a tu amigo con un vendaje. ¿Qué dices?')},op('Oh no! What happened?',['Oh no! What did happened?','Es especial: <b>What happened?</b>'],['Oh no! What are you happening?','Se dice <b>What happened?</b>']),'<b>What happened?</b>'),
  G1('base',hoy('Elige la pregunta correcta.'),op('What did you eat?',['What did you ate?','did + <b>eat</b>.'],['What you ate?','Falta <b>did</b>.']),'did you <b>eat</b>?'),
  R1('talk',{ctx:()=>noteCtx('🧳 Viaje de Adelaida','Place: Lima<br>When: last week<br>Transport: bus<br>Hotel: ___'),q:F('¿Qué pregunta completa la ficha?')},op('Where did you stay?',['How did you get there?','El transporte ya está: bus.'],['When did you go?','La fecha ya está: last week.']),'Hotel → <b>Where did you stay?</b>'),
  R1('word',{ctx:()=>chatCtx('Mensaje de tu jefe',[{id:'adelaida',en:'Why did you arrive late today?',es:'¿Por qué llegaste tarde hoy?'}]),q:F('¿Cuál responde bien?')},op('Because I missed the bus. I’m sorry.',['At nine thirty. I’m sorry.','Pregunta <b>por qué</b>, no a qué hora.'],['Yes, I did. I’m sorry.','<b>Why</b> no se responde con sí.']),'Why…? → <b>Because</b>…'),
  R1('talk',{ctx:()=>chatCtx('Conversación',[{id:'giuliana',en:'I had a competition on Saturday!',es:'¡Tuve una competencia el sábado!'}]),q:F('¿Cómo sigues la conversación?')},op('Great! Did you win?',['Great! Do you win?','Fue el sábado: <b>Did</b>.'],['Great! When was it?','Ya lo dijo: on Saturday.']),'pregunta algo nuevo: <b>Did you win?</b>'),
  R1('did',oye('What did Lillibella buy? A balloon.'),opi(['PA-16','Un globo'],['PA-09','Una moneda','Escuchaste <b>a balloon</b> = un globo.']),'<b>a balloon</b> = un globo.')
 ],
 tags:{did:[F('Wh- + did'),1],base:[F('did + verbo normal'),1],word:[F('elegir la palabra Wh-'),1],was:[F('¿did o was?'),2],hap:[F('What happened? Who called?'),3],talk:[F('seguir una conversación'),4]},
 matome:()=>formula([{t:'<em>Where</em>'},'+',{t:'did'},'+',{t:'you'},'+',{t:'go?'}])+formula([{t:'<em>Where</em>'},'+',{t:'were'},'+',{t:'you?'}])+tarjetas([{id:'PA-15',em:'🏖️',w:'<b>Where did</b> she go?',tr:'To the beach.',say:'Where did she go?'},{id:'PA-16',em:'🎈',w:'<b>What did</b> she buy?',tr:'A balloon.',say:'What did she buy?'},{id:'PA-17',em:'🚌',w:'<b>Why did</b> he arrive late?',tr:'Because…',say:'Why did he arrive late?'},{em:'❗',w:'<b>What happened?</b>',tr:'¿Qué pasó?',say:'What happened?'}])+ojo('<span class="no">Where did you went?</span> → Where did you <b>go</b>?')+enRes('acción → did','estar → were')+neuro('entrevista a tu mamá o papá: <b>Where did you meet?</b>')
};

