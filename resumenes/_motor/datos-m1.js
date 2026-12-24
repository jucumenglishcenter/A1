/* A1 · m1 */
LEVELS.freq={key:'freq',label:'A1 · 🌅 Daily life',topic:'Adverbs of frequency',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('De always a never','From always to never')},{name:F('¿Dónde van?','Where do they go?')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'¿Con qué frecuencia?',html:lines(['Estas palabras dicen <b>cada cuánto</b> hacemos algo.'])+
     tarjetas([{id:'DP-01',em:'☕',w:'<b>Siempre</b> toma café.'},{id:'VD-01',em:'🏃',w:'<b>A menudo</b> llega tarde.'},{id:'VD-02',em:'🍽️',w:'<b>A veces</b> ayuda.'},{id:'VD-03',em:'🍳',w:'<b>Nunca</b> se salta el desayuno.'}]),
     rec:'siempre · a menudo · a veces · nunca'}),
   ()=>({t:'En español se mueven',html:lines(['El español es libre: la palabra puede ir en varios lugares.'])+
     `<div class="sps"><b>A veces</b> ayudo en casa.</div><div class="sps">Ayudo <b>a veces</b> en casa.</div><div class="sps">Ayudo en casa <b>a veces</b>.</div>`+
     neuro('en inglés casi siempre tienen <b>un lugar fijo</b>. Ese lugar es lo que vas a aprender.'),
     rec:'Español: lugar libre · inglés: <b>lugar fijo</b>',res:['siempre','a veces','nunca']})],
  [()=>({t:'La escala',html:`<div class="bars">${[['always',100,'siempre'],['usually',85,'normalmente'],['often',65,'a menudo'],['sometimes',40,'a veces'],['hardly ever',12,'casi nunca'],['never',0,'nunca']].map(r=>`<div class="bar" style="grid-template-columns:142px minmax(0,1fr)"><span style="display:flex;align-items:center;gap:6px">${SAY(r[0])}<span style="line-height:1.2"><b class="mk" style="font-size:16px">${r[0]}</b><br><small style="font-weight:600;color:var(--suave)">${r[2]}</small></span></span><span class="b"><i style="width:${r[1]}%"></i></span></div>`).join('')}</div>`+
     ojo('en <b>often</b> muchas personas no pronuncian la <b>t</b>: «ófen».'),
     rec:'always → usually → often → sometimes → never'}),
   ()=>({t:'Con la familia JUCUM',html:tarjetasUno([{id:'DP-01',em:'☕',w:'Joe <b>always</b> drinks coffee in the morning.',tr:'Joe siempre toma café en la mañana.',say:'Joe always drinks coffee in the morning.'},{id:'VD-01',em:'🏃',w:'Yoel is <b>often</b> late for class.',tr:'Yoel a menudo llega tarde a clase.',say:'Yoel is often late for class.'},{id:'VD-02',em:'🍽️',w:'Lillibella <b>sometimes</b> helps in the kitchen.',tr:'Lillibella a veces ayuda en la cocina.',say:'Lillibella sometimes helps in the kitchen.'},{id:'VD-03',em:'🍳',w:'Giuliana <b>never</b> skips breakfast.',tr:'Giuliana nunca se salta el desayuno.',say:'Giuliana never skips breakfast.'}]),
     rec:'El verbo sigue llevando su <b>s</b>: Joe always drink<b>s</b>.',res:['always','often','sometimes','never']})],
  [()=>({t:'Antes del verbo',html:formula([{t:'Joe'},'+',{t:'<em>always</em>'},'+',{t:'drinks',s:'verbo'}])+
     ex('She <b>usually</b> gets up at six.','Normalmente se levanta a las seis.')+ex('We <b>never</b> work on Sunday.','Nunca trabajamos el domingo.')+
     lines(['Con <span class="k">don’t</span> y <span class="k">can</span>, va en medio:'])+ex('I don’t <b>usually</b> eat meat.','Normalmente no como carne.')+ex('You can <b>always</b> call me.','Siempre me puedes llamar.'),
     rec:'quién + <b>always</b> + verbo'}),
   ()=>({t:'Después de am, is, are',html:formula([{t:'Yoel'},'+',{t:'is',s:'be'},'+',{t:'<em>often</em>'},'+',{t:'late'}])+
     dosVs('Verbo','Joe <b>always</b> drinks tea.','antes','am, is, are','Joe is <b>always</b> happy.','después','Joe always drinks tea.','Joe is always happy.')+
     neuro('dos reglas: <b>antes</b> de un verbo, <b>después</b> de am, is, are.'),
     rec:'verbo → <b>antes</b> · be → <b>después</b>',res:['always drinks','is always'] })],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El lugar','«Tomo <b>siempre</b> café.»','después del verbo','I <b>always</b> drink coffee.','antes del verbo','I always drink coffee.')+vsRow('2 · Nunca','«<b>No</b> como <b>nunca</b> carne.»','dos negaciones','I <b>never</b> eat meat.','una sola','I never eat meat.')+vsRow('3 · Preguntar','«¿Cada cuánto…?»','','<b>How often</b> do you…?','','How often do you cook?')+
     ojo('<span class="no">I don’t never eat</span> → I <b>never</b> eat.'),
     rec:'<b>never</b> ya es negativo: no lleva don’t.'})],
  [()=>({t:'Cada cuánto, con números',html:lines(['Para ser más exactos, usamos otras frases. Estas van <b>al final</b>.'])+
     tarjetas([{em:'1️⃣',w:'<b>once</b> a week',tr:'una vez por semana',say:'once a week'},{em:'2️⃣',w:'<b>twice</b> a week',tr:'dos veces por semana',say:'twice a week'},{em:'3️⃣',w:'<b>three times</b> a week',tr:'tres veces por semana',say:'three times a week'},{em:'📅',w:'<b>every</b> day',tr:'todos los días',say:'every day'}])+
     ex('Giuliana trains <b>three times a week</b>.','Giuliana entrena tres veces por semana.'),
     rec:'una palabra → en medio · una frase → <b>al final</b>'}),
   ()=>({t:'Hablar de tus hábitos',html:dlg([{id:'adelaida',en:'<b>How often</b> do you exercise?',es:'¿Cada cuánto haces ejercicio?'},{id:'giuliana',me:1,en:'<b>Every day</b>. I <b>never</b> miss karate!',es:'Todos los días. ¡Nunca falto a karate!'},{id:'yoel',en:'I <b>hardly ever</b> exercise.',es:'Yo casi nunca hago ejercicio.'}]),
     rec:'<b>How often…?</b> → always, twice a week, every day…',res:['once','twice','every day','How often…?']})]
 ],
 stepQ:[[],
  [Q1('mean',hoy('Ordena de más a menos: ¿cuál es correcto?'),op('usually → sometimes → never',['sometimes → usually → never','<b>usually</b> (normalmente) es más que <b>sometimes</b> (a veces).'],['never → sometimes → usually','Ese orden va de menos a más.']),'usually 85 % · sometimes 40 % · never 0 %.'),
   Q1('mean',{ctx:fig('VD-03','🍳'),s:'Giuliana ___ skips breakfast. She eats every day.'},op('never',['always','Come todos los días: <b>nunca</b> se salta el desayuno.'],['often','Come todos los días: <b>never</b>.']),'nunca → <b>never</b>.',{tr:'Giuliana nunca se salta el desayuno. Come todos los días.'}),
   Q1('mean',oye('Lillibella sometimes helps in the kitchen.','Escucha. ¿Cada cuánto ayuda Lillibella?'),op('A veces',['Siempre','Escuchaste <b>sometimes</b> = a veces. Siempre es <b>always</b>.'],['Nunca','Escuchaste <b>sometimes</b> = a veces. Nunca es <b>never</b>.']),'<b>sometimes</b> = a veces.')],
  [Q1('pos',{ctx:fig('DP-01','☕'),q:F('¿Dónde va «always»?')},op('Joe always drinks coffee.',['Joe drinks always coffee.','Así va en español. En inglés va <b>antes</b> del verbo.'],['Always Joe drinks coffee.','<b>always</b> no va al inicio: va antes del verbo.']),'<b>always</b> + drinks.'),
   Q1('be',{ctx:fig('VD-01','🏃'),q:F('¿Dónde va «often»?')},op('Yoel is often late.',['Yoel often is late.','Con is, la palabra va <b>después</b>.'],['Yoel is late often.','Va justo después de <b>is</b>.']),'is + <b>often</b>.'),
   {type:'chips',tag:'pos',q:F('Arma la oración: «Normalmente no como carne.»'),chunks:['I','don’t','usually','eat','meat'],ans:'I don’t usually eat meat',punct:'.',why:F('don’t + <b>usually</b> + verbo.')}],
  [Q1('neg2',hoy('¿Cómo se dice «No tomo nunca café»?'),op('I never drink coffee.',['I don’t never drink coffee.','<b>never</b> ya es negativo: sin don’t.'],['I never don’t drink coffee.','Con <b>never</b> no va don’t.']),'Una sola negación: <b>never</b>.'),
   Q1('pos',hoy('¿Cómo se dice «Estudio a veces en la noche»?'),op('I sometimes study at night.',['I study sometimes at night.','Colócala <b>antes</b> del verbo: sometimes study.'],['I sometimes am study at night.','Un solo verbo: sometimes <b>study</b>.']),'<b>sometimes</b> + study.'),
   Q1('how',hoy('¿Cómo se dice «¿Cada cuánto cocinas?»?'),op('How often do you cook?',['How many do you cook?','<b>How many</b> es «cuántos».'],['How often you cook?','Falta <b>do</b>.']),'¿Cada cuánto? → <b>How often</b>…?')],
  [Q1('times',{s:'I visit my grandmother ___ a week: on Tuesday and Saturday.'},op('twice',['once','Son dos días: <b>twice</b>.'],['two','«Dos veces» es <b>twice</b>.']),'dos veces → <b>twice</b>.',{tr:'Visito a mi abuela dos veces por semana.'}),
   Q1('times',hoy('¿Dónde va «every day»?'),op('She runs every day.',['She every day runs.','Es una <b>frase</b>: va al final.'],['She runs always every day.','Basta con una de las dos.']),'frase → <b>al final</b>.'),
   Q1('how',{q:F('How often do you play soccer?')},op('Once a week.',['At five o’clock.','Eso responde a <b>What time…?</b>'],['Yes, I do.','<b>How often</b> pide cada cuánto.']),'How often…? → <b>Once a week.</b>',{tr:'¿Cada cuánto juegas fútbol?'})]
 ],
 test:[
  G1('pos',{q:F('Elige la oración correcta.')},op('We usually have lunch at one.',['We have usually lunch at one.','Va <b>antes</b> del verbo have.'],['Usually we lunch have at one.','El orden es: we + usually + have.']),'<b>usually</b> + have.'),
  G1('be',{s:'My class ___ interesting.'},op('is always',['always is','Con is, va <b>después</b>.'],['always','Falta <b>is</b>.']),'is + <b>always</b>.',{tr:'Mi clase siempre es interesante.'}),
  G1('neg2',{s:'He ___ eats fish. He doesn’t like it.'},op('never',['doesn’t never','Una sola negación: <b>never</b>.'],['always','No le gusta: <b>never</b>.']),'nunca → <b>never</b>.',{tr:'Nunca come pescado. No le gusta.'}),
  G1('mean',hoy('«casi nunca» es…'),op('hardly ever',['almost always','Eso es «casi siempre».'],['sometimes','Eso es «a veces».']),'casi nunca → <b>hardly ever</b>.'),
  G1('times',{s:'The bus comes ___.'},op('every hour',['always hour','«cada hora» es <b>every</b> hour.'],['all hour','«cada» es <b>every</b>.']),'cada → <b>every</b>.',{tr:'El bus pasa cada hora.'}),
  G1('how',{s:'___ do you call your parents? — Every Sunday.'},op('How often',['How many','<b>Every Sunday</b> dice cada cuánto: How often.'],['How long','<b>How long</b> es cuánto tiempo dura.']),'Every Sunday → <b>How often</b>.',{tr:'¿Cada cuánto llamas a tus padres? — Todos los domingos.'}),
  R1('mean',{ctx:()=>tableCtx('🗓️ La semana de Adelaida',['','L','M','M','J','V'],[['☕ coffee','✅','✅','✅','✅','✅'],['🚌 bus','✅','','✅','',''],['🍕 pizza','','','','','']]),q:F('Según la tabla, ¿qué es verdad?')},op('She always drinks coffee.',['She never takes the bus.','Toma el bus dos días: <b>sometimes</b>.'],['She often eats pizza.','No comió pizza ningún día: <b>never</b>.']),'5 de 5 días → <b>always</b>.'),
  R1('how',{ctx:()=>chatCtx('En el consultorio',[{id:'ariela',em:'👩‍⚕️',en:'How often do you drink water?',es:'¿Cada cuánto toma agua?'}]),q:F('¿Qué respuesta tiene sentido?')},op('I drink eight glasses every day.',['I drink at seven o’clock.','Pregunta <b>cada cuánto</b>, no a qué hora.'],['Yes, I like water.','<b>How often</b> no se responde con sí o no.']),'How often…? → <b>every day</b>.'),
  R1('times',{ctx:()=>noteCtx('💊 Etiqueta de un jarabe','Take one spoon twice a day, after meals.'),q:F('¿Cuántas veces al día se toma?')},op('Dos',['Una','Dice <b>one spoon</b> (una cuchara), pero <b>twice</b> a day.'],['Después de cada comida, tres','Dice <b>twice</b> a day = dos veces.']),'<b>twice a day</b> = dos veces al día.'),
  R1('pos',oye('Joe always drinks coffee in the morning.','Escucha. ¿Qué dice de Joe?'),op('Toma café todas las mañanas',['A veces toma café','Escuchaste <b>always</b> = siempre.'],['Toma café en la noche','Escuchaste <b>in the morning</b>.']),'<b>always… in the morning</b>.')
 ],
 tags:{mean:[F('qué significa cada palabra'),1],pos:[F('antes del verbo'),2],be:[F('después de am, is, are'),2],neg2:[F('never sin don’t'),3],how:[F('How often…?'),3],times:[F('once, twice, every day'),4]},
 matome:()=>formula([{t:'quién'},'+',{t:'<em>always</em>'},'+',{t:'verbo'}])+formula([{t:'quién'},'+',{t:'is'},'+',{t:'<em>always</em>'}])+tarjetas([{id:'DP-01',em:'☕',w:'<b>always</b>',tr:'siempre',say:'always'},{id:'VD-01',em:'🏃',w:'<b>often</b>',tr:'a menudo',say:'often'},{id:'VD-02',em:'🍽️',w:'<b>sometimes</b>',tr:'a veces',say:'sometimes'},{id:'VD-03',em:'🍳',w:'<b>never</b>',tr:'nunca',say:'never'}])+ojo('<span class="no">I don’t never</span> → I <b>never</b>.')+enRes('How often…?','once a week','every day')+neuro('di 3 hábitos tuyos: uno con <b>always</b>, uno con <b>sometimes</b> y uno con <b>never</b>.')
};
LEVELS.negq={key:'negq',label:'A1 · 🌅 Daily life',topic:'Negatives and questions',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Tres familias','Three families')},{name:F('Preguntas con Wh-','Wh- questions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Un solo truco',html:lines(['En español, para negar ponemos <b>no</b>. Para preguntar cambiamos la <b>voz</b>.','Sirve con cualquier verbo.'])+
     `<div class="sps">Cocina. → <b>No</b> cocina. → <b>¿</b>Cocina<b>?</b></div><div class="sps">Es alto. → <b>No</b> es alto. → <b>¿</b>Es alto<b>?</b></div>`,
     rec:'Español: el mismo truco para todos los verbos.'}),
   ()=>({t:'Inglés: mira el verbo',html:lines(['En inglés primero miramos <b>qué verbo</b> hay. Hay tres familias.'])+
     tarjetas([{em:'🟡',w:'<b>be</b>',tr:'am · is · are'},{em:'🔵',w:'<b>can</b>',tr:'poder, saber'},{em:'🟢',w:'<b>los demás</b>',tr:'work, live, like…'}],'tres')+
     neuro('be y can son fuertes: lo hacen <b>solos</b>. Los demás piden ayuda a <b>do</b>.'),
     rec:'be, can → solos · los demás → <b>do, does</b>',res:['be','can','do · does']})],
  [()=>({t:'Decir que no',html:`<div class="ctx"><table><tr><th>familia</th><th>✅</th><th>❌</th></tr><tr><td>be</td><td>He is tired.</td><td>He <b class="mk">isn’t</b> tired. ${SAY("He isn't tired.")}</td></tr><tr><td>can</td><td>He can cook.</td><td>He <b class="mk">can’t</b> cook. ${SAY("He can't cook.")}</td></tr><tr><td>otros</td><td>He works.</td><td>He <b class="mk">doesn’t</b> work. ${SAY("He doesn't work.")}</td></tr></table></div>`+
     tarjetasUno([{id:'VD-04',em:'🍳',w:'Yoel <b>can’t</b> cook.',tr:'Yoel no sabe cocinar.',say:"Yoel can't cook."},{id:'AH-04',em:'🏖️',w:'Joe <b>doesn’t</b> work on Sundays.',tr:'Joe no trabaja los domingos.',say:"Joe doesn't work on Sundays."}]),
     rec:'isn’t · can’t · doesn’t + verbo <b>sin s</b>'}),
   ()=>({t:'Preguntar y responder',html:dlg([{id:'ariela',en:'<b>Can</b> Yoel cook?',es:'¿Yoel sabe cocinar?'},{id:'giuliana',me:1,en:'No, he <b>can’t</b>!',es:'¡No!'}])+`<div class="fig1">${stk('VD-04','🍳')}</div>`+
     dlg([{id:'adelaida',en:'<b>Does</b> Joe work on Sundays?',es:'¿Joe trabaja los domingos?'},{id:'yoel',me:1,en:'No, he <b>doesn’t</b>.',es:'No.'}])+
     lines(['La respuesta corta repite <b>el mismo ayudante</b> de la pregunta.']),
     rec:'Can…? → can’t · Does…? → doesn’t · Is…? → isn’t',res:['Is he…?','Can he…?','Does he…?']})],
  [()=>({t:'Una palabra adelante',html:formula([{t:'<em>Where</em>'},'+',{t:'does'},'+',{t:'Ariela'},'+',{t:'live?'}])+
     tarjetasUno([{id:'EX-10',em:'🏡',w:'<b>Where does</b> Ariela live? — In Tingo María.',tr:'¿Dónde vive Ariela? — En Tingo María.',say:'Where does Ariela live? In Tingo María.'},{id:'VD-05',em:'🛺',w:'<b>How do</b> you get to class? — By mototaxi.',tr:'¿Cómo llegas a clase? — En mototaxi.',say:'How do you get to class? By mototaxi.'},{id:'RU-09',em:'🎂',w:'<b>Why is</b> Lillibella happy? — <b>Because</b> it’s her birthday.',tr:'¿Por qué está feliz? — Porque es su cumpleaños.',say:"Why is Lillibella happy? Because it's her birthday."}]),
     rec:'Wh- + <b>ayudante</b> + quién + verbo'}),
   ()=>({t:'Todas las palabras',html:tarjetas([{em:'📦',w:'<b>What</b>',tr:'qué',say:'What'},{em:'👤',w:'<b>Who</b>',tr:'quién',say:'Who'},{em:'📍',w:'<b>Where</b>',tr:'dónde',say:'Where'},{em:'🗓️',w:'<b>When</b>',tr:'cuándo',say:'When'},{em:'💡',w:'<b>Why</b>',tr:'por qué',say:'Why'},{em:'🛠️',w:'<b>How</b>',tr:'cómo',say:'How'}])+
     ojo('<b>Why…?</b> = ¿por qué? · <b>Because</b>… = porque…'),
     rec:'Pregunta con <b>Why</b>, responde con <b>Because</b>.',res:['What','Who','Where','When','Why','How']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · ¿Por qué? / porque','«por qué» · «porque»','suenan igual','<b>why</b> · <b>because</b>','dos palabras','why. because.')+vsRow('2 · El ayudante','«¿Dónde vives?»','sin ayudante','Where <b>do</b> you live?','con do','Where do you live?')+vsRow('3 · El verbo','«¿Dónde <b>vive</b>?»','','Where does she <b>live</b>?','sin s','Where does she live?')+
     ojo('<span class="no">Where she lives?</span> → Where <b>does</b> she <b>live</b>?'),
     rec:'Si no es be ni can, busca <b>do</b> o <b>does</b>.'})],
  [()=>({t:'Conocer a alguien',html:dlg([{id:'joe',en:'<b>Where are</b> you from?',es:'¿De dónde eres?'},{id:'yoel',me:1,en:'I’m from Peru.',es:'Soy de Perú.'},{id:'joe',en:'<b>What do</b> you do?',es:'¿A qué te dedicas?'},{id:'yoel',me:1,en:'I’m a student.',es:'Soy estudiante.'}])+
     neuro('<b>What do you do?</b> no es «¿qué haces ahora?». Pregunta por tu trabajo u ocupación.'),
     rec:'<b>What do you do?</b> = ¿A qué te dedicas?'}),
   ()=>({t:'Pedir información',html:dlg([{id:'giuliana',en:'Excuse me. <b>What time does</b> the class start?',es:'Disculpe. ¿A qué hora empieza la clase?'},{id:'adelaida',me:1,en:'At four.',es:'A las cuatro.'},{id:'giuliana',en:'<b>How much is</b> it?',es:'¿Cuánto cuesta?'},{id:'adelaida',me:1,en:'It’s free!',es:'¡Es gratis!'}]),
     rec:'What time…? · How much is it?',res:['Where are you from?','What do you do?','What time…?']})]
 ],
 stepQ:[[],
  [Q1('fam',{ctx:fig('AH-04','🏖️'),s:'Joe ___ on Sundays.'},op('doesn’t work',['isn’t work','<b>work</b> no es be: pide <b>doesn’t</b>.'],['doesn’t works','Después de doesn’t, el verbo va sin s.']),'otros verbos → <b>doesn’t</b> + verbo.',{tr:'Joe no trabaja los domingos.'}),
   Q1('fam',{s:'Adelaida ___ at home. She’s at the office.'},op('isn’t',['doesn’t','«No está» = be: <b>isn’t</b>.'],['can’t','«No está» = <b>isn’t</b>.']),'be → <b>isn’t</b>.',{tr:'Adelaida no está en casa. Está en la oficina.'}),
   Q1('short',{ctx:fig('VD-04','🍳'),q:F('Can Yoel cook?')},op('No, he can’t.',['No, he doesn’t.','Repite el ayudante de la pregunta: <b>can’t</b>.'],['No, he isn’t.','Repite el ayudante de la pregunta: <b>can’t</b>.']),'Can…? → <b>can’t</b>.',{tr:'¿Yoel sabe cocinar?'})],
  [Q1('wh',{ctx:fig('EX-10','🏡'),s:'___ does Ariela live? — In Tingo María.'},op('Where',['When','La respuesta es un lugar: <b>Where</b>.'],['Who','<b>Who</b> es para personas.']),'lugar → <b>Where</b>.',{tr:'¿Dónde vive Ariela? — En Tingo María.'}),
   Q1('why',{ctx:fig('RU-09','🎂'),s:'Why is Lillibella happy? — ___ it’s her birthday.'},op('Because',['Why','<b>Why</b> pregunta. Para responder: <b>Because</b>.'],['For','«porque» es <b>Because</b>.']),'porque → <b>Because</b>.',{tr:'¿Por qué está feliz? — Porque es su cumpleaños.'}),
   {type:'chips',tag:'order',q:F('Arma la pregunta: «¿Cómo llegas a clase?»'),ctx:fig('VD-05','🛺'),chunks:['How','do','you','get','to class'],ans:'How do you get to class',punct:'?',why:F('How + <b>do</b> + you + verbo.')}],
  [Q1('order',hoy('¿Cómo se dice «¿Dónde trabaja ella?»?'),op('Where does she work?',['Where she works?','Falta <b>does</b>, y el verbo va sin s.'],['Where does she works?','La s ya está en does: <b>work</b>.']),'Where <b>does</b> she <b>work</b>?'),
   Q1('order',hoy('¿Cuál es correcta?'),op('Where is my phone?',['Where does my phone?','«está» = be: <b>is</b>.'],['Where my phone is?','El ayudante va antes: Where <b>is</b> my phone?']),'be → Where <b>is</b>…?'),
   Q1('why',hoy('¿Cómo se dice «¿Por qué estudias inglés?»?'),op('Why do you study English?',['Because do you study English?','<b>Because</b> responde. Para preguntar: <b>Why</b>.'],['Why you study English?','Falta <b>do</b>.']),'<b>Why do</b> you…?')],
  [Q1('real',{q:F('What do you do?')},op('I’m a nurse.',['I’m cooking.','Eso responde a <b>What are you doing?</b> (ahora).'],['Fine, thanks.','Eso responde a <b>How are you?</b>']),'Pregunta por tu <b>ocupación</b>.',{tr:'¿A qué te dedicas?'}),
   Q1('real',hoy('Quieres saber la hora de una clase. ¿Qué preguntas?'),op('What time does the class start?',['What time the class starts?','Falta <b>does</b>.'],['How much is the class?','Eso pregunta por el precio.']),'What time <b>does</b>… start?'),
   Q1('wh',oye('Where are you from?','Escucha la pregunta. ¿Qué respondes?'),op('I’m from Peru.',['I’m fine.','Escuchaste <b>Where</b> = dónde, de dónde.'],['I’m a student.','Escuchaste <b>Where… from</b> = de dónde.']),'Where… from? → <b>I’m from</b>…')]
 ],
 test:[
  G1('fam',{s:'I ___ swim. I’m afraid of water.'},op('can’t',['don’t can','can no pide ayuda: <b>can’t</b>.'],['’m not','<b>swim</b> es una habilidad: <b>can’t</b>.']),'can → <b>can’t</b>.',{tr:'No sé nadar. Le tengo miedo al agua.'}),
  G1('fam',{s:'They ___ like spicy food.'},op('don’t',['aren’t','<b>like</b> no es be: <b>don’t</b>.'],['doesn’t','they → <b>don’t</b>.']),'they + verbo → <b>don’t</b>.',{tr:'No les gusta la comida picante.'}),
  G1('short',{q:F('Is your teacher from Peru?')},op('No, she isn’t.',['No, she doesn’t.','Preguntan con <b>Is</b>: <b>isn’t</b>.'],['No, she can’t.','Preguntan con <b>Is</b>: <b>isn’t</b>.']),'Is…? → <b>isn’t</b>.',{tr:'¿Tu profesora es de Perú?'}),
  G1('order',{s:'What time ___ your brother get up?'},op('does',['do','your brother = he: <b>does</b>.'],['is','<b>get up</b> es un verbo: <b>does</b>.']),'he → <b>does</b>.',{tr:'¿A qué hora se levanta tu hermano?'}),
  G1('wh',{s:'___ is that woman? — She’s my aunt.'},op('Who',['What','Es una persona: <b>Who</b>.'],['Where','Es una persona: <b>Who</b>.']),'persona → <b>Who</b>.',{tr:'¿Quién es esa mujer? — Es mi tía.'}),
  G1('why',{q:F('Why are you tired?')},op('Because I work at night.',['Why I work at night.','Para responder: <b>Because</b>.'],['Yes, I am.','<b>Why</b> pide una razón.']),'Why…? → <b>Because</b>…',{tr:'¿Por qué estás cansado?'}),
  R1('wh',{ctx:()=>noteCtx('📋 Ficha de inscripción','Name: Carla Ruiz<br>City: Huánuco<br>Job: nurse<br>Phone: ___'),q:F('¿Qué dato falta y cómo lo pides?')},op('What’s your phone number?',['Where do you live?','La ciudad ya está: Huánuco.'],['What do you do?','La ocupación ya está: nurse.']),'Phone → <b>What’s your phone number?</b>'),
  R1('real',{ctx:()=>chatCtx('WhatsApp de un nuevo amigo',[{id:'joe',en:'Hi! Where are you from and what do you do?',es:'¡Hola! ¿De dónde eres y a qué te dedicas?'}]),q:F('¿Cuál responde a las dos preguntas?')},op('I’m from Tingo María and I’m a student.',['I’m in class and I’m studying.','Eso dice qué haces <b>ahora</b>.'],['I’m from Tingo María and I’m fine.','Falta la ocupación: <b>I’m a</b> student.']),'from… + <b>I’m a</b>…'),
  R1('real',{ctx:()=>noteCtx('🥋 Cartel','Karate class · Tuesdays and Thursdays · S/ 50 a month'),q:F('¿Qué pregunta NO responde el cartel?')},op('What time does it start?',['How much is it?','Sí responde: <b>S/ 50 a month</b>.'],['When is the class?','Sí responde: <b>Tuesdays and Thursdays</b>.']),'Falta la hora → <b>What time…?</b>'),
  R1('short',oye('Does Joe work on Sundays?','Escucha la pregunta. Mira el dibujo y responde.'),op('No, he doesn’t.',['No, he isn’t.','Escuchaste <b>Does</b>: responde con <b>doesn’t</b>.'],['Yes, he does.','Míralo: está descansando.']),'Does…? → <b>doesn’t</b>.',{ctx:fig('AH-04','🏖️')})
 ],
 tags:{fam:[F('be, can o do'),1],short:[F('la respuesta corta'),1],wh:[F('What, Who, Where, When, How'),2],why:[F('Why y Because'),2],order:[F('el orden de la pregunta'),3],real:[F('What do you do?, What time…?'),4]},
 matome:()=>`<div class="ctx"><table><tr><th>familia</th><th>no</th><th>¿?</th></tr><tr><td>be</td><td><b class="mk">isn’t, aren’t</b></td><td><b class="mk">Is</b> he…?</td></tr><tr><td>can</td><td><b class="mk">can’t</b></td><td><b class="mk">Can</b> he…?</td></tr><tr><td>otros</td><td><b class="mk">don’t, doesn’t</b></td><td><b class="mk">Does</b> he…?</td></tr></table></div>`+formula([{t:'<em>Where</em>'},'+',{t:'does'},'+',{t:'she'},'+',{t:'live?'}])+tarjetas([{id:'VD-05',em:'🛺',w:'<b>How</b> do you get to class?',tr:'By mototaxi.',say:'How do you get to class? By mototaxi.'},{id:'RU-09',em:'🎂',w:'<b>Why</b>…? <b>Because</b>…',tr:'¿por qué? porque…',say:"Why is she happy? Because it's her birthday."}])+ojo('<span class="no">Where she lives?</span> → Where <b>does</b> she <b>live</b>?')+enRes('be','can','do · does')+neuro('hazle 5 preguntas a un compañero: una con cada palabra Wh-.')
};
LEVELS.rutnow={key:'rutnow',label:'A1 · 🌅 Daily life',topic:'Routine or now?',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Los dos presentes','The two presents')},{name:F('Las pistas','The clues')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Dos momentos',html:lines(['En español tenemos <span class="k">trabajo</span> y <span class="k">estoy trabajando</span>.'])+
     tarjetasUno([{id:'EX-07',em:'🏢',w:'Adelaida <b>trabaja</b> en la oficina.',tr:'siempre: su rutina'},{id:'VD-06',em:'🛋️',w:'Hoy <b>está trabajando</b> en casa.',tr:'ahora, por hoy'}]),
     rec:'rutina → trabaja · ahora → está trabajando'}),
   ()=>({t:'Pero el español mezcla',html:lines(['En español también decimos «¿Qué haces? — <b>Cocino</b>.» para ahora mismo.','En inglés <b>no se puede</b>: ahora siempre es -ing.'])+
     neuro('pregúntate: ¿es <b>siempre</b> o es <b>ahora</b>? Tu respuesta elige el verbo.'),
     rec:'inglés: ahora = <b>am, is, are + ‑ing</b>, siempre',res:['siempre','ahora']})],
  [()=>({t:'Lado a lado',html:dosVs('Siempre','Yoel walk<b>s</b>.','verbo + s','Ahora','Yoel <b>is</b> wait<b>ing</b>.','is + ‑ing')+
     tarjetasUno([{id:'GIF-VD-01',em:'🚶',w:'Yoel <b>walks</b> to class every day.',tr:'Yoel va caminando a clase todos los días.',say:'Yoel walks to class every day.'},{id:'VD-08',em:'🚏',w:'Right now, Yoel <b>is waiting</b> for the bus.',tr:'Ahora mismo, Yoel está esperando el bus.',say:'Right now, Yoel is waiting for the bus.'}]),
     rec:'walk<b>s</b> = rutina · <b>is</b> wait<b>ing</b> = ahora'}),
   ()=>({t:'No y preguntas',html:`<div class="ctx"><table><tr><th></th><th>rutina</th><th>ahora</th></tr><tr><td>✅</td><td>She works.</td><td>She is working.</td></tr><tr><td>❌</td><td>She <b class="mk">doesn’t</b> work.</td><td>She <b class="mk">isn’t</b> working.</td></tr><tr><td>❓</td><td><b class="mk">Does</b> she work?</td><td><b class="mk">Is</b> she working?</td></tr></table></div>`+
     ojo('no mezcles: <span class="no">She is work</span> · <span class="no">Does she working?</span>'),
     rec:'verbo solo → <b>do, does</b> · ‑ing → <b>am, is, are</b>',res:['works','is working']})],
  [()=>({t:'Palabras que avisan',html:`<div class="ctx"><table><tr><th>🔁 rutina</th><th>⏱️ ahora</th></tr><tr><td>always, usually, never</td><td><b class="mk">now</b>, right now</td></tr><tr><td>every day, on Mondays</td><td><b class="mk">at the moment</b></td></tr><tr><td>in the morning</td><td><b class="mk">today</b>, this week</td></tr><tr><td>twice a week</td><td><b class="mk">Look!</b> · Listen!</td></tr></table></div>`+
     tarjetasUno([{id:'EX-07',em:'🏢',w:'Adelaida <b>usually works</b> in the office.',tr:'Normalmente trabaja en la oficina.',say:'Adelaida usually works in the office.'},{id:'VD-06',em:'🛋️',w:'<b>Today</b> Adelaida <b>is working</b> at home.',tr:'Hoy está trabajando en casa.',say:'Today Adelaida is working at home.'}]),
     rec:'usually, every → verbo · now, today → <b>‑ing</b>'}),
   ()=>({t:'Verbos sin -ing',html:lines(['Algunos verbos no son acciones: son <b>gustos</b>, <b>ideas</b> o <b>posesión</b>.','Van sin -ing, aunque sea ahora.'])+
     tarjetas([{em:'❤️',w:'<b>like</b> · love',tr:'gustar, amar',say:'like. love.'},{em:'🙏',w:'<b>want</b> · need',tr:'querer, necesitar',say:'want. need.'},{em:'🧠',w:'<b>know</b> · understand',tr:'saber, entender',say:'know. understand.'},{em:'🎒',w:'<b>have</b>',tr:'tener',say:'have'}])+
     ojo('<span class="no">I’m wanting water now.</span> → I <b>want</b> water now.'),
     rec:'like, want, need, know → <b>sin ‑ing</b>',res:['now','every day','I want']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Ahora mismo','«¿Qué <b>haces</b>?»','presente','What <b>are</b> you do<b>ing</b>?','-ing','What are you doing?')+vsRow('2 · Tu trabajo','«¿Qué <b>haces</b>?» (trabajo)','la misma frase','What <b>do</b> you do?','sin -ing','What do you do?')+vsRow('3 · Querer','«<b>Quiero</b> agua.»','','I <b>want</b> water.','sin -ing','I want water.')+
     ojo('las dos primeras son la misma pregunta en español y <b>dos</b> distintas en inglés.'),
     rec:'What are you doing? = ahora · What do you do? = trabajo'})],
  [()=>({t:'Contar un cambio',html:lines(['Muy útil para decir que hoy es <b>diferente</b>.'])+
     ex('I <b>usually take</b> the bus, but today I’<b>m walking</b>.','Normalmente tomo el bus, pero hoy voy caminando.')+ex('She <b>usually drinks</b> coffee, but today she’<b>s drinking</b> tea.','Normalmente toma café, pero hoy está tomando té.'),
     rec:'usually + verbo, <b>but today</b> + ‑ing'}),
   ()=>({t:'Por teléfono',html:dlg([{id:'joe',en:'Hi, Adelaida! <b>Are</b> you work<b>ing</b>?',es:'¡Hola, Adelaida! ¿Estás trabajando?'},{id:'adelaida',me:1,en:'Yes, I’<b>m working</b> at home today.',es:'Sí, hoy estoy trabajando en casa.'},{id:'joe',en:'<b>Do</b> you often <b>work</b> at home?',es:'¿Trabajas a menudo en casa?'},{id:'adelaida',me:1,en:'No, I usually <b>go</b> to the office.',es:'No, normalmente voy a la oficina.'}]),
     rec:'Una conversación usa <b>los dos</b>.',res:['usually…','but today…']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('VD-08','🚏'),s:'Look! Yoel ___ for the bus.'},op('is waiting',['waits','<b>Look!</b> = ahora: is wait<b>ing</b>.'],['waiting','Falta <b>is</b>.']),'ahora → <b>is waiting</b>.',{tr:'¡Mira! Yoel está esperando el bus.'}),
   Q1('form',{ctx:fig('VD-07','🚶'),s:'Yoel ___ to class every day.'},op('walks',['is walking','<b>every day</b> = rutina: <b>walks</b>.'],['walk','Yoel = he: walk<b>s</b>.']),'every day → <b>walks</b>.',{tr:'Yoel camina a clase todos los días.'}),
   Q1('mix',hoy('¿Cuál es correcta?'),op('She isn’t working today.',['She doesn’t working today.','Con -ing: <b>isn’t</b>.'],['She isn’t work today.','Falta <b>‑ing</b>.']),'<b>isn’t</b> + work<b>ing</b>.')],
  [Q1('clue',hoy('¿Qué palabra avisa «ahora»?'),op('at the moment',['usually','<b>usually</b> = normalmente: rutina.'],['twice a week','Dos veces por semana es rutina.']),'<b>at the moment</b> = en este momento.'),
   Q1('clue',{ctx:fig('VD-06','🛋️'),s:'Adelaida usually works in the office, but today she ___ at home.'},op('is working',['works','<b>today</b> es diferente: <b>is working</b>.'],['work','<b>today</b>: is work<b>ing</b>.']),'but today → <b>is working</b>.',{tr:'Normalmente trabaja en la oficina, pero hoy está trabajando en casa.'}),
   Q1('state',{s:'I ___ your help now.'},op('need',['am needing','<b>need</b> no lleva -ing.'],['needs','I → <b>need</b>.']),'need → <b>sin ‑ing</b>.',{tr:'Necesito tu ayuda ahora.'})],
  [Q1('do',{ctx:()=>noteCtx('📞 Llamas a un amigo','Quieres saber qué hace en este momento.'),q:F('¿Qué preguntas?')},op('What are you doing?',['What do you do?','Eso pregunta por su <b>trabajo</b>.'],['What you are doing?','El orden: What <b>are you</b> doing?']),'ahora → What <b>are</b> you do<b>ing</b>?'),
   Q1('state',hoy('¿Cómo se dice «Quiero un café»?'),op('I want a coffee.',['I’m wanting a coffee.','<b>want</b> no lleva -ing.'],['I’m want a coffee.','Un solo verbo: I <b>want</b>.']),'want → <b>sin ‑ing</b>.'),
   Q1('form',hoy('Suena el teléfono. «Cocino, te llamo después.» ¿Cómo empiezas?'),op('I’m cooking.',['I cook.','Eso dice que cocinas siempre. Ahora: <b>I’m cooking</b>.'],['I cooking.','Falta <b>am</b>.']),'ahora → I<b>’m</b> cook<b>ing</b>.')],
  [Q1('change',hoy('¿Cuál cuenta un cambio de hoy?'),op('I usually walk, but today I’m taking a taxi.',['I usually walk every day.','Eso es solo rutina.'],['I’m walking and I’m taking a taxi.','No dice qué haces normalmente.']),'usually… <b>but today</b>…'),
   {type:'chips',tag:'change',q:F('Arma la oración: «Hoy ella está estudiando en casa.»'),chunks:['Today','she','is','studying','at home'],ans:'Today she is studying at home',punct:'.',why:F('Today + <b>is studying</b>.')},
   Q1('clue',oye('Today Adelaida is working at home.'),opi(['VD-06','En casa, hoy'],['EX-07','En la oficina','Escuchaste <b>today… at home</b>.']),'<b>today… at home</b>.')]
 ],
 test:[
  G1('form',{s:'My parents ___ TV right now.'},op('are watching',['watch','<b>right now</b>: are watch<b>ing</b>.'],['is watching','parents = they: <b>are</b>.']),'right now → <b>are watching</b>.',{tr:'Mis padres están viendo televisión ahora mismo.'}),
  G1('form',{s:'She ___ to church on Sundays.'},op('goes',['is going','<b>on Sundays</b> = rutina.'],['go','she → go<b>es</b>.']),'rutina → <b>goes</b>.',{tr:'Ella va a la iglesia los domingos.'}),
  G1('mix',{s:'___ he sleeping?'},op('Is',['Does','<b>sleeping</b> lleva -ing: <b>Is</b>.'],['Do','<b>sleeping</b> lleva -ing: <b>Is</b>.']),'‑ing → <b>Is</b>…?',{tr:'¿Está durmiendo?'}),
  G1('state',{s:'Sorry, I ___ the question.'},op('don’t understand',['’m not understanding','<b>understand</b> no lleva -ing.'],['not understand','Falta el ayudante: <b>don’t</b>.']),'understand → <b>sin ‑ing</b>.',{tr:'Disculpe, no entiendo la pregunta.'}),
  G1('clue',{s:'Joe is reading ___.'},op('at the moment',['every night','<b>is reading</b> = ahora. every night es rutina.'],['twice a week','<b>is reading</b> = ahora.']),'is reading → <b>at the moment</b>.',{tr:'Joe está leyendo en este momento.'}),
  G1('do',{q:F('What do you do?')},op('I’m a teacher.',['I’m eating.','Eso responde a What <b>are</b> you do<b>ing</b>?'],['I do my homework now.','Pregunta por tu ocupación.']),'ocupación → <b>I’m a</b>…',{tr:'¿A qué te dedicas?'}),
  R1('change',{ctx:()=>chatCtx('Mensaje de Joe',[{id:'joe',en:'I usually teach in room 2, but today I’m teaching in room 5.',es:'Normalmente enseño en el salón 2, pero hoy estoy enseñando en el 5.'}]),q:F('Tienes clase con Joe hoy. ¿A qué salón vas?')},op('Al salón 5',['Al salón 2','Ese es el de siempre (<b>usually</b>). Hoy: <b>today</b>… room 5.']),'<b>but today</b>… room 5.'),
  R1('form',{ctx:()=>chatCtx('Llamada de Giuliana',[{id:'giuliana',en:'Can you talk now?',es:'¿Puedes hablar ahora?'}]),q:F('Estás manejando. ¿Qué respondes?')},op('Sorry, I’m driving.',['Sorry, I drive.','Eso dice que manejas siempre. Ahora: <b>I’m driving</b>.'],['Sorry, I driving.','Falta <b>am</b>.']),'ahora → <b>I’m driving</b>.'),
  R1('clue',{ctx:()=>noteCtx('🚪 Cartel en la puerta','Adelaida is not in the office today. She is working at home. She usually comes at 9.'),q:F('¿Qué haces si quieres hablar con ella hoy?')},op('La llamo a su casa',['La espero hasta las 9','Las 9 es lo normal (<b>usually</b>). Hoy no viene.'],['Entro a la oficina','<b>is not in the office today</b> = hoy no está.']),'<b>today</b>… working at home.'),
  R1('clue',oye('Yoel walks to class every day.','Escucha. ¿De qué habla?'),op('De su rutina',['De lo que hace ahora','Escuchaste <b>walks… every day</b>. Ahora sería <b>is walking</b>.']),'walk<b>s</b>… every day → <b>rutina</b>.')
 ],
 tags:{form:[F('walks o is walking'),1],mix:[F('no mezclar do con -ing'),1],clue:[F('las palabras que avisan'),2],state:[F('verbos sin -ing'),2],do:[F('What are you doing? / What do you do?'),3],change:[F('usually… but today…'),4]},
 matome:()=>dosVs('Siempre','He <b>walks</b> every day.','rutina','Ahora','He <b>is waiting</b> now.','is + ‑ing')+tarjetas([{id:'VD-07',em:'🚶',w:'<b>every day</b>, usually',tr:'verbo + s',say:'Yoel walks to class every day.'},{id:'VD-08',em:'🚏',w:'<b>now</b>, today',tr:'is + ‑ing',say:'Right now, Yoel is waiting for the bus.'},{em:'🧠',w:'like, want, need, know',tr:'sin ‑ing',say:'like, want, need, know'},{em:'🔄',w:'usually… <b>but today</b>…',tr:'contar un cambio',say:"I usually walk, but today I'm taking a taxi."}])+ojo('What <b>are you doing</b>? = ahora · What <b>do you do</b>? = trabajo')+enRes('¿siempre?','¿ahora?')+neuro('completa sobre ti: <b>I usually… but today I’m…</b>')
};
LEVELS.haveto={key:'haveto',label:'A1 · 🌅 Daily life',topic:'Have to, don’t have to',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('have to · has to')},{name:F('don’t have to')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Tener que',html:lines(['Cuando algo es <b>obligatorio</b> o necesario decimos <span class="k">tener que</span>.'])+
     tarjetas([{id:'VD-09',em:'📚',w:'<b>Tiene que</b> hacer su tarea.'},{id:'VD-10',em:'🐱',w:'<b>Tiene que</b> darle de comer.'}]),
     rec:'tener que = es <b>necesario</b>'}),
   ()=>({t:'No tener que',html:lines(['«No tengo que» significa que <b>no es necesario</b>. Puedo hacerlo o no.'])+
     tarjetasUno([{id:'VD-11',em:'😴',w:'Es domingo. Joe <b>no tiene que</b> levantarse temprano.',tr:'puede, pero no es necesario'}])+
     neuro('buena noticia: el inglés funciona casi igual. <b>have to</b> = tener que.'),
     rec:'no tener que = <b>no es necesario</b>',res:['tener que','no tener que']})],
  [()=>({t:'have to + verbo',html:formula([{t:'I'},'+',{t:'<em>have to</em>',s:'tengo que'},'+',{t:'study',s:'estudiar'}])+formula([{t:'He'},'+',{t:'<em>has to</em>',s:'tiene que'},'+',{t:'study',s:'estudiar'}])+
     tarjetasUno([{id:'VD-09',em:'📚',w:'Yoel <b>has to</b> do his homework.',tr:'Yoel tiene que hacer su tarea.',say:'Yoel has to do his homework.'},{id:'GIF-VD-02',em:'🐱',w:'Lillibella <b>has to</b> feed her cat.',tr:'Lillibella tiene que darle de comer a su gato.',say:'Lillibella has to feed her cat.'}]),
     rec:'I, you, we, they <b>have to</b> · he, she <b>has to</b>'}),
   ()=>({t:'Cómo suena',html:tarjetasUno([{em:'🔉',w:'have to',tr:'suena «jáf-tu»: la v suena como f',say:'have to'},{em:'🔉',w:'has to',tr:'suena «jás-tu»',say:'has to'}])+
     ex('I <b>have to</b> go.','Me tengo que ir.')+ex('She <b>has to</b> work tomorrow.','Ella tiene que trabajar mañana.')+
     ojo('el segundo verbo va <b>sin s</b>: <span class="no">He has to studies</span> → He has to <b>study</b>.'),
     rec:'has to + verbo <b>solo</b>',res:['have to','has to']})],
  [()=>({t:'No es necesario',html:formula([{t:'I'},'+',{t:'<em>don’t have to</em>'},'+',{t:'work'}])+formula([{t:'He'},'+',{t:'<em>doesn’t have to</em>'},'+',{t:'work'}])+
     tarjetasUno([{id:'VD-11',em:'😴',w:'It’s Sunday. Joe <b>doesn’t have to</b> get up early.',tr:'Es domingo. Joe no tiene que levantarse temprano.',say:"It's Sunday. Joe doesn't have to get up early."}])+
     neuro('la <b>s</b> de has se muda a do<b>es</b>n’t: doesn’t <b>have</b> to.'),
     rec:'don’t have to = <b>no es necesario</b>'}),
   ()=>({t:'¿Tienes que…?',html:formula([{t:'<em>Do</em>'},'+',{t:'you'},'+',{t:'<em>have to</em>'},'+',{t:'work?'}])+
     dlg([{id:'giuliana',en:'<b>Do</b> you <b>have to</b> work today?',es:'¿Tienes que trabajar hoy?'},{id:'joe',me:1,en:'No, I <b>don’t</b>. It’s Sunday!',es:'No. ¡Es domingo!'},{id:'giuliana',en:'What time <b>does</b> Ariela <b>have to</b> leave?',es:'¿A qué hora tiene que salir Ariela?'},{id:'joe',me:1,en:'At seven.',es:'A las siete.'}]),
     rec:'<b>Do</b> you have to…? · <b>Does</b> he have to…?',res:['don’t have to','doesn’t have to','Do you have to…?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · «que»','«tengo <b>que</b> ir»','que','I have <b>to</b> go.','to, no «that»','I have to go.')+vsRow('2 · Sin to','«tengo un gato»','tener algo','I <b>have</b> a cat.','sin to: posesión','I have a cat.')+vsRow('3 · La negación','«<b>No</b> tengo que…»','','I <b>don’t</b> have to…','no: haven’t to',"I don't have to go.")+
     ojo('<span class="no">I have that go</span> → I have <b>to</b> go.'),
     rec:'have + cosa = tener · have <b>to</b> + verbo = tener que'})],
  [()=>({t:'Hablar de tus deberes',html:`<div class="ctx"><div class="ch">🧹 ${B('Tareas de la casa','Chores')}</div><table><tr><th></th><th>Yoel</th><th>Lillibella</th></tr><tr><td>wash the dishes</td><td>✅</td><td>❌</td></tr><tr><td>feed the cat</td><td>❌</td><td>✅</td></tr></table></div>`+
     ex('Yoel <b>has to</b> wash the dishes. Lillibella <b>doesn’t have to</b>.','Yoel tiene que lavar los platos. Lillibella no.'),
     rec:'✅ has to · ❌ doesn’t have to'}),
   ()=>({t:'Decir que no con amabilidad',html:dlg([{id:'yoel',en:'Can you play soccer now?',es:'¿Puedes jugar fútbol ahora?'},{id:'giuliana',me:1,en:'Sorry, I can’t. I <b>have to</b> study.',es:'Lo siento, no puedo. Tengo que estudiar.'}])+
     neuro('<b>Sorry, I can’t. I have to…</b> es la forma más natural de decir que no.'),
     rec:'Sorry, I can’t. <b>I have to</b>…',res:['deberes','excusas amables']})]
 ],
 stepQ:[[],
  [Q1('has',{ctx:fig('VD-10','🐱'),s:'Lillibella ___ feed her cat.'},op('has to',['have to','Lillibella = she: <b>has to</b>.'],['has','Falta <b>to</b>: has <b>to</b> feed.']),'she → <b>has to</b>.',{tr:'Lillibella tiene que darle de comer a su gato.'}),
   Q1('base',{ctx:fig('VD-09','📚'),s:'Yoel has to ___ his homework.'},op('do',['does','Después de to, el verbo va solo: <b>do</b>.'],['doing','Después de to, el verbo va solo: <b>do</b>.']),'has to + <b>do</b>.',{tr:'Yoel tiene que hacer su tarea.'}),
   Q1('has',{s:'We ___ get up at five tomorrow.'},op('have to',['has to','we → <b>have to</b>.'],['are have to','Sin are: we <b>have to</b>.']),'we → <b>have to</b>.',{tr:'Mañana tenemos que levantarnos a las cinco.'})],
  [Q1('dont',{ctx:fig('VD-11','😴'),s:'It’s Sunday. Joe ___ get up early.'},op('doesn’t have to',['has to','Míralo: sigue durmiendo. <b>No</b> es necesario.'],['doesn’t has to','La s ya está en doesn’t: <b>have</b> to.']),'no es necesario → <b>doesn’t have to</b>.',{tr:'Es domingo. Joe no tiene que levantarse temprano.'}),
   Q1('mean',hoy('«You don’t have to pay.» ¿Qué significa?'),op('No es necesario pagar: es gratis.',['Está prohibido pagar.','Prohibido sería <b>you can’t</b>. Aquí solo <b>no es necesario</b>.'],['Tienes que pagar.','<b>don’t</b> have to = no es necesario.']),'don’t have to = <b>no es necesario</b>.'),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Tienes que trabajar hoy?»'),chunks:['Do','you','have to','work','today'],ans:'Do you have to work today',punct:'?',why:F('<b>Do</b> + you + have to + verbo.')}],
  [Q1('to',hoy('¿Cómo se dice «Me tengo que ir»?'),op('I have to go.',['I have that go.','«que» aquí es <b>to</b>.'],['I have go.','Falta <b>to</b>.']),'tener que → have <b>to</b>.'),
   Q1('to',hoy('¿En cuál «have» significa solo «tener»?'),op('I have two brothers.',['I have to help my brother.','Hay <b>to</b> + verbo: tener que.']),'have + cosa → <b>tener</b>.'),
   Q1('dont',hoy('¿Cómo se dice «Ella no tiene que cocinar»?'),op('She doesn’t have to cook.',['She hasn’t to cook.','La negación va con <b>doesn’t</b>.'],['She doesn’t have to cooks.','El verbo va sin s: <b>cook</b>.']),'<b>doesn’t have to</b> + verbo.')],
  [Q1('real',{ctx:()=>chatCtx('Invitación de Yoel',[{id:'yoel',en:'Can you come to the river today?',es:'¿Puedes venir al río hoy?'}]),q:F('No puedes: tienes que ayudar a tu mamá. ¿Qué respondes?')},op('Sorry, I can’t. I have to help my mom.',['No. I don’t have to help my mom.','Eso dice que <b>no</b> tienes que ayudarla.'],['Sorry, I can’t. I have help my mom.','Falta <b>to</b>.']),'<b>Sorry, I can’t. I have to</b>…'),
   Q1('mean',hoy('Mañana es feriado. ¿Qué es verdad?'),op('We don’t have to go to school.',['We have to go to school.','En feriado no es necesario ir.'],['We doesn’t have to go to school.','we → <b>don’t</b>.']),'feriado → <b>don’t have to</b>.'),
   Q1('ask',{q:F('Does Adelaida have to work on Saturday?')},op('Yes, she does.',['Yes, she has.','Repite el ayudante: <b>does</b>.'],['Yes, she have to.','Repite el ayudante: <b>does</b>.']),'Does…? → <b>does</b>.',{tr:'¿Adelaida tiene que trabajar el sábado?'})]
 ],
 test:[
  G1('has',{s:'My father ___ work at night.'},op('has to',['have to','he → <b>has to</b>.'],['has','Falta <b>to</b>.']),'he → <b>has to</b>.',{tr:'Mi papá tiene que trabajar de noche.'}),
  G1('base',{s:'She has to ___ the bus at six.'},op('take',['takes','Después de to, verbo solo.'],['taking','Después de to, verbo solo.']),'has to + <b>take</b>.',{tr:'Ella tiene que tomar el bus a las seis.'}),
  G1('dont',{s:'You ___ bring food. We have a lot!'},op('don’t have to',['have to','Hay mucha comida: <b>no</b> es necesario.'],['doesn’t have to','you → <b>don’t</b>.']),'no es necesario → <b>don’t have to</b>.',{tr:'No tienes que traer comida. ¡Tenemos mucha!'}),
  G1('ask',{s:'___ he have to wear a uniform?'},op('Does',['Has','La pregunta va con <b>Does</b>… have to.'],['Is','La pregunta va con <b>Does</b>… have to.']),'he → <b>Does</b>…?',{tr:'¿Él tiene que usar uniforme?'}),
  G1('to',hoy('Elige la oración correcta.'),op('I have to buy bread.',['I have buy bread.','Falta <b>to</b>.'],['I have that buy bread.','«que» aquí es <b>to</b>.']),'have <b>to</b> + verbo.'),
  G1('mean',hoy('«You don’t have to wait.»'),op('Puedes esperar, pero no es necesario.',['No debes esperar: está prohibido.','Eso sería <b>You can’t wait</b>.']),'don’t have to → <b>opcional</b>.'),
  R1('mean',{ctx:()=>noteCtx('🏛️ Museo','Adults: S/ 10. Children under 12 don’t have to pay.'),q:F('Vas con tu hijo de 8 años. ¿Cuánto pagan?')},op('S/ 10',['S/ 20','El niño tiene 8: <b>doesn’t have to pay</b>.'],['Nada','El adulto sí paga: <b>S/ 10</b>.']),'El niño no paga → <b>S/ 10</b>.'),
  R1('real',{ctx:()=>chatCtx('Mensaje de Ariela',[{id:'ariela',en:'Tomorrow you have to bring your book, but you don’t have to bring your laptop.',es:'Mañana tienen que traer su libro, pero no tienen que traer su laptop.'}]),q:F('¿Qué es obligatorio llevar?')},op('El libro',['La laptop','<b>don’t have to</b> bring your laptop: no es necesario.'],['Los dos','Solo el libro es obligatorio.']),'<b>have to</b> bring your book.'),
  R1('has',{ctx:()=>tableCtx('🧹 Tareas de hoy',['','Yoel','Giuliana'],[['cook','❌','✅'],['wash the dishes','✅','❌']]),q:F('¿Qué oración es correcta?')},op('Giuliana has to cook.',['Yoel has to cook.','Yoel tiene ❌ en cook.'],['Giuliana doesn’t have to cook.','Giuliana tiene ✅ en cook.']),'✅ → <b>has to</b>.'),
  R1('dont',oye("It's Sunday. Joe doesn't have to get up early."),opi(['VD-11','Sigue durmiendo'],['RU-01','Se levanta temprano','Escuchaste <b>doesn’t have to get up early</b> = no tiene que levantarse temprano.']),'<b>doesn’t have to</b> = no es necesario.')
 ],
 tags:{has:[F('have to · has to'),1],base:[F('to + verbo solo'),1],dont:[F('don’t have to · doesn’t have to'),2],mean:[F('no es necesario'),2],ask:[F('Do you have to…?'),2],to:[F('have to no es have'),3],real:[F('Sorry, I can’t. I have to…'),4]},
 matome:()=>tarjetasUno([{id:'VD-09',em:'📚',w:'Yoel <b>has to</b> do his homework.',tr:'obligatorio, necesario',say:'Yoel has to do his homework.'},{id:'VD-11',em:'😴',w:'Joe <b>doesn’t have to</b> get up early.',tr:'no es necesario',say:"Joe doesn't have to get up early."}])+formula([{t:'<em>Do</em>'},'+',{t:'you'},'+',{t:'have to'},'+',{t:'work?'}])+ojo('<span class="no">I have that go</span> → I have <b>to</b> go.')+enRes('have to','has to','don’t have to')+neuro('di 2 cosas que <b>tienes que</b> hacer mañana y 1 que <b>no</b>.')
};
LEVELS.should={key:'should',label:'A1 · 🌅 Daily life',topic:'Should, shouldn’t',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('should + verbo','should + verb')},{name:F('shouldn’t y preguntas','shouldn’t and questions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Dar un consejo',html:lines(['Para decir lo que es <b>buena idea</b> usamos <span class="k">debería</span>.'])+
     tarjetas([{id:'VD-12',em:'🤕',w:'<b>Debería</b> descansar.'},{id:'VD-13',em:'🚲',w:'<b>Deberías</b> usar casco.'},{id:'VD-14',em:'🍬',w:'<b>No deberías</b> comer tantos dulces.'},{id:'PL-03',em:'💧',w:'<b>Deberías</b> tomar más agua.'}]),
     rec:'debería = es <b>buena idea</b>'}),
   ()=>({t:'Consejo no es obligación',html:tarjetasUno([{em:'💡',w:'<b>Deberías</b> estudiar.',tr:'consejo: tú decides'},{em:'❗',w:'<b>Tienes que</b> estudiar.',tr:'obligación: es necesario'}])+
     neuro('el español cambia: debería, deberías, deberían… El inglés usa <b>una sola</b>: <b>should</b>.'),
     rec:'consejo → <b>should</b> · obligación → <b>have to</b>',res:['debería','no debería']})],
  [()=>({t:'should + verbo solo',html:formula([{t:'He'},'+',{t:'<em>should</em>',s:'debería'},'+',{t:'rest',s:'descansar'}])+
     tarjetasUno([{id:'VD-12',em:'🤕',w:'Joe has a headache. He <b>should rest</b>.',tr:'A Joe le duele la cabeza. Debería descansar.',say:'Joe has a headache. He should rest.'},{id:'VD-13',em:'🚲',w:'You <b>should wear</b> a helmet.',tr:'Deberías usar casco.',say:'You should wear a helmet.'},{id:'PL-03',em:'💧',w:'You <b>should drink</b> more water.',tr:'Deberías tomar más agua.',say:'You should drink more water.'}]),
     rec:'Todos: <b>should</b> + verbo'}),
   ()=>({t:'Como can: nunca cambia',html:lines(['<span class="k">should</span> es de la familia de <span class="k">can</span>: sin s, sin to, sin do.'])+
     ojo('<span class="no">He shoulds rest</span> · <span class="no">He should to rest</span> → He should <b>rest</b>.')+
     tarjetasUno([{em:'🔉',w:'should',tr:'suena «shud»: la l no se pronuncia',say:'should'}]),
     rec:'sin s · sin to · la <b>l</b> no suena',res:['I should','he should','they should']})],
  [()=>({t:'No es buena idea',html:formula([{t:'should + not'},'=',{t:'<em>shouldn’t</em>',res:1}])+
     tarjetasUno([{id:'VD-14',em:'🍬',w:'You <b>shouldn’t</b> eat so much candy.',tr:'No deberías comer tantos dulces.',say:"You shouldn't eat so much candy."}])+
     ex('He <b>shouldn’t</b> work today.','No debería trabajar hoy.'),
     rec:'no debería → <b>shouldn’t</b> + verbo'}),
   ()=>({t:'Pedir un consejo',html:formula([{t:'<em>Should</em>'},'+',{t:'I'},'+',{t:'call'},'+',{t:'her?'}])+
     dlg([{id:'yoel',en:'I’m sick. What <b>should</b> I do?',es:'Estoy enfermo. ¿Qué debería hacer?'},{id:'adelaida',me:1,en:'You <b>should</b> see a doctor.',es:'Deberías ver a un doctor.'},{id:'yoel',en:'<b>Should</b> I go to class?',es:'¿Debería ir a clase?'},{id:'adelaida',me:1,en:'No, you <b>shouldn’t</b>.',es:'No.'}]),
     rec:'<b>What should I do?</b> = ¿Qué debería hacer?',res:['shouldn’t','Should I…?','What should I do?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Una palabra','«debería», «deberías», «deberían»','cambia','<b>should</b>','nunca cambia','should')+vsRow('2 · Sin to','«debería descans<b>ar</b>»','','should <b>rest</b>','sin to','should rest')+vsRow('3 · Doler','«Me <b>duele</b> la cabeza.»','doler','I <b>have</b> a headache.','tener','I have a headache.')+
     ojo('<b>have to</b> lleva to. <b>should</b> no: He should <span class="no">to</span> rest.'),
     rec:'should + verbo, <b>sin to</b>'})],
  [()=>({t:'Problema y consejo',html:`<div class="ctx"><table><tr><th>problema</th><th>consejo</th></tr><tr><td>🤕 a headache</td><td>You should <b class="mk">rest</b>. ${SAY('You should rest.')}</td></tr><tr><td>🤒 a fever</td><td>You should <b class="mk">see a doctor</b>. ${SAY('You should see a doctor.')}</td></tr><tr><td>😴 tired</td><td>You should <b class="mk">go to bed early</b>. ${SAY('You should go to bed early.')}</td></tr></table></div>`+
     neuro('empieza con <b>I think</b> y suena más amable: <b>I think you should rest</b>.'),
     rec:'I think you <b>should</b>…'}),
   ()=>({t:'Recomendar un lugar',html:dlg([{id:'joe',en:'I’m new in Tingo María. What <b>should</b> I visit?',es:'Soy nuevo en Tingo María. ¿Qué debería visitar?'},{id:'ariela',me:1,en:'You <b>should</b> visit the Cave of the Owls. And you <b>should</b> try juane!',es:'Deberías visitar la Cueva de las Lechuzas. ¡Y deberías probar el juane!'}]),
     rec:'También sirve para <b>recomendar</b>.',res:['consejos','recomendaciones']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('VD-12','🤕'),s:'Joe has a headache. He should ___.'},op('rest',['rests','Después de should, verbo solo.'],['to rest','should va <b>sin to</b>.']),'should + <b>rest</b>.',{tr:'A Joe le duele la cabeza. Debería descansar.'}),
   Q1('form',{ctx:fig('VD-13','🚲'),s:'You ___ a helmet.'},op('should wear',['should to wear','Sin <b>to</b>.'],['shoulds wear','should nunca lleva s.']),'<b>should wear</b>.',{tr:'Deberías usar casco.'}),
   Q1('mean',{q:F('«You should drink more water.» ¿Qué es?'),ctx:fig('PL-03','💧')},op('Un consejo',['Una obligación','La obligación es <b>have to</b>.'],['Una rutina','should da un <b>consejo</b>.']),'should → <b>consejo</b>.')],
  [Q1('neg',{ctx:fig('VD-14','🍬'),s:'You ___ eat so much candy.'},op('shouldn’t',['should','Mira su barriga: <b>no</b> es buena idea.'],['don’t should','should no usa do: <b>shouldn’t</b>.']),'no es buena idea → <b>shouldn’t</b>.',{tr:'No deberías comer tantos dulces.'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Qué debería hacer?»'),chunks:['What','should','I','do'],ans:'What should I do',punct:'?',why:F('What + <b>should</b> + I + verbo.')},
   Q1('ask',{q:F('Should I take an umbrella? (Está lloviendo.)')},op('Yes, you should.',['Yes, you do.','Repite el ayudante: <b>should</b>.'],['No, you shouldn’t.','Llueve: sí es buena idea.']),'Should I…? → Yes, you <b>should</b>.',{tr:'¿Debería llevar paraguas?'})],
  [Q1('form',hoy('¿Cómo se dice «Ella debería estudiar más»?'),op('She should study more.',['She should to study more.','Sin <b>to</b>.'],['She should studies more.','El verbo va sin s.']),'should + <b>study</b>.'),
   Q1('pain',hoy('¿Cómo se dice «Me duele la cabeza»?'),op('I have a headache.',['I am a headache.','Con dolores usamos <b>have</b>.'],['Me hurt the head.','Es palabra por palabra. Se dice <b>I have a headache</b>.']),'dolor → <b>I have a</b>…'),
   Q1('mean',hoy('Tu profesor dice que la tarea es obligatoria. ¿Qué dice?'),op('You have to do your homework.',['You should do your homework.','Eso es solo un consejo. Obligación: <b>have to</b>.']),'obligación → <b>have to</b>.')],
  [Q1('advice',{q:F('Tu amigo dice: «I’m very tired.» ¿Qué le aconsejas?')},op('You should go to bed early.',['You should go to bed late.','Tarde lo cansaría más.'],['You shouldn’t sleep.','Está cansado: sí debería dormir.']),'tired → <b>go to bed early</b>.'),
   Q1('advice',hoy('¿Cuál suena más amable?'),op('I think you should call her.',['You have to call her.','Eso suena a orden.'],['Call her now!','Eso es una orden.']),'<b>I think you should</b>…'),
   Q1('ask',oye('What should I visit?','Escucha a un turista. ¿Qué te pide?'),op('Una recomendación',['El precio','Escuchaste <b>What should I visit?</b> = ¿Qué debería visitar?'],['La hora','Escuchaste <b>What should I visit?</b> = ¿Qué debería visitar?']),'<b>What should I…?</b> pide consejo.')]
 ],
 test:[
  G1('form',{s:'He ___ see a doctor.'},op('should',['shoulds','should nunca lleva s.'],['should to','Sin <b>to</b>.']),'he + <b>should</b>.',{tr:'Debería ver a un doctor.'}),
  G1('neg',{s:'It’s late. The children ___ watch TV now.'},op('shouldn’t',['should','Es tarde: no es buena idea.'],['not should','El not va después: <b>shouldn’t</b>.']),'no debería → <b>shouldn’t</b>.',{tr:'Es tarde. Los niños no deberían ver televisión ahora.'}),
  G1('ask',{s:'___ I bring food to the party?'},op('Should',['Do','Pide un consejo: <b>Should</b> I…?'],['Am','<b>bring</b> es un verbo: <b>Should</b> I…?']),'consejo → <b>Should I</b>…?',{tr:'¿Debería llevar comida a la fiesta?'}),
  G1('pain',{s:'I ___ a toothache.'},op('have',['am','Con dolores: <b>have</b>.'],['hurt','Con dolores: I <b>have</b> a toothache.']),'dolor → <b>have</b>.',{tr:'Me duele una muela.'}),
  G1('mean',{s:'You ___ have a ticket to enter. No ticket, no entry!'},op('have to',['should','No es consejo: es <b>obligatorio</b>.'],['shouldn’t','Sin entrada no pasas: <b>have to</b>.']),'obligación → <b>have to</b>.',{tr:'Tienes que tener una entrada. ¡Sin entrada no se pasa!'}),
  G1('form',hoy('Elige la oración correcta.'),op('We should leave now.',['We should leaving now.','Después de should, verbo solo.'],['We should to leave now.','Sin <b>to</b>.']),'should + <b>leave</b>.'),
  R1('advice',{ctx:()=>chatCtx('Mensaje de Yoel',[{id:'yoel',en:'I have a fever and I can’t sleep.',es:'Tengo fiebre y no puedo dormir.'}]),q:F('¿Cuál es el mejor consejo?')},op('You should see a doctor.',['You should play soccer.','Con fiebre no es buena idea.'],['You shouldn’t rest.','Está enfermo: sí debería descansar.']),'fever → <b>see a doctor</b>.'),
  R1('mean',{ctx:()=>noteCtx('🏊 Reglas de la piscina','You have to take a shower first.<br>You should bring a towel.'),q:F('¿Qué es obligatorio?')},op('Ducharse antes',['Llevar una toalla','<b>should</b> = consejo. Obligatorio: <b>have to</b>.'],['Las dos cosas','Solo la ducha lleva <b>have to</b>.']),'<b>have to</b> take a shower.'),
  R1('neg',{ctx:()=>noteCtx('🌧️ Aviso del tiempo','Heavy rain tonight in Tingo María. The river is very high.'),q:F('¿Qué le dices a tu amigo que quiere nadar en el río?')},op('You shouldn’t swim today.',['You should swim today.','El río está muy alto: es peligroso.'],['You don’t have to swim today.','Eso dice «no es necesario». Aquí es <b>mala idea</b>.']),'mala idea → <b>shouldn’t</b>.'),
  R1('form',oye('You should wear a helmet.'),opi(['VD-13','Usar casco'],['PL-03','Tomar agua','Escuchaste <b>wear a helmet</b> = usar casco.']),'<b>wear a helmet</b> = usar casco.')
 ],
 tags:{form:[F('should + verbo solo'),1],mean:[F('consejo u obligación'),1],neg:[F('shouldn’t'),2],ask:[F('Should I…?'),2],pain:[F('I have a headache'),3],advice:[F('elegir un buen consejo'),4]},
 matome:()=>formula([{t:'quién'},'+',{t:'<em>should</em>'},'+',{t:'verbo solo'}])+tarjetas([{id:'VD-12',em:'🤕',w:'He <b>should</b> rest.',tr:'es buena idea',say:'He should rest.'},{id:'VD-14',em:'🍬',w:'You <b>shouldn’t</b> eat so much candy.',tr:'no es buena idea',say:"You shouldn't eat so much candy."},{id:'VD-13',em:'🚲',w:'You <b>should</b> wear a helmet.',tr:'consejo',say:'You should wear a helmet.'},{em:'❓',w:'What <b>should</b> I do?',tr:'pedir consejo',say:'What should I do?'}])+ojo('<span class="no">should to</span> · <span class="no">shoulds</span> → <b>should</b> rest.')+enRes('consejo → should','obligación → have to')+neuro('piensa en un amigo y dale un consejo: <b>I think you should</b>…')
};
LEVELS.timex={key:'timex',spot:true,label:'A1 · 🌅 Daily life · ★ Spotlight',topic:'Before, after, from… to',pass:75,rate:0.85,
 steps:[{name:F('Más palabras de tiempo','More time words')}],
 slides:[
  [()=>({t:'before y after',html:lines(['Ya conoces <b>at</b>, <b>on</b>, <b>in</b>. Ahora, el <b>orden</b> de las cosas.'])+
     tarjetasUno([{id:'VD-15',em:'🪥',w:'Yoel brushes his teeth <b>before</b> bed.',tr:'antes de dormir',say:'Yoel brushes his teeth before bed.'},{id:'VD-16',em:'🎲',w:'They play a board game <b>after</b> lunch.',tr:'después de almorzar',say:'They play a board game after lunch.'}])+
     ojo('sin «of»: <span class="no">after of lunch</span> → <b>after</b> lunch.'),
     rec:'antes de → <b>before</b> · después de → <b>after</b>'}),
   ()=>({t:'from… to y until',html:formula([{t:'<em>from</em>',s:'desde'},'+',{t:'five'},'+',{t:'<em>to</em>',s:'hasta'},'+',{t:'seven'}])+
     tarjetasUno([{id:'EX-08',em:'🥋',w:'Giuliana trains <b>from</b> five <b>to</b> seven.',tr:'Entrena de cinco a siete.',say:'Giuliana trains from five to seven.'},{em:'🏪',w:'The shop is open <b>until</b> nine.',tr:'La tienda está abierta hasta las nueve.',say:'The shop is open until nine.'}]),
     rec:'de… a → <b>from… to</b> · hasta → <b>until</b>'}),
   ()=>({t:'Con acciones: -ing',html:lines(['Después de <b>before</b> y <b>after</b>, un verbo va con <span class="k">‑ing</span>.'])+
     vsRow('','antes de <b>comer</b>','infinitivo','before eat<b>ing</b>','‑ing','before eating')+
     ex('I wash my hands <b>before eating</b>.','Me lavo las manos antes de comer.')+neuro('before <b>lunch</b> (cosa) o before <b>eating</b> (acción). Las dos sirven.'),
     rec:'before, after + <b>cosa</b> o + <b>verbo‑ing</b>',res:['before','after','from… to','until']})]
 ],
 stepQ:[[]],
 test:[
  G1('ba',{ctx:fig('VD-15','🪥'),s:'Yoel brushes his teeth ___ bed.'},op('before',['after','Primero los dientes, después la cama: <b>before</b>.'],['before of','Sin <b>of</b>.']),'antes de → <b>before</b>.',{tr:'Yoel se cepilla los dientes antes de dormir.'}),
  G1('ba',{ctx:fig('VD-16','🎲'),s:'They play a board game ___ lunch. The plates are empty.'},op('after',['before','Los platos ya están vacíos: <b>after</b>.'],['until','<b>until</b> es «hasta».']),'después de → <b>after</b>.',{tr:'Juegan un juego de mesa después de almorzar.'}),
  G1('ft',{ctx:fig('EX-08','🥋'),s:'Giuliana trains ___ five to seven.'},op('from',['of','«de cinco a siete» = <b>from</b> five to seven.'],['since','Con «to» va <b>from</b>.']),'<b>from</b>… to…',{tr:'Giuliana entrena de cinco a siete.'}),
  G1('ft',{s:'The library is open ___ eight. After that, it’s closed.'},op('until',['from','Después está cerrada: abierta <b>hasta</b> las ocho.'],['before','«hasta» es <b>until</b>.']),'hasta → <b>until</b>.',{tr:'La biblioteca está abierta hasta las ocho.'}),
  G1('ing',{s:'I always wash my hands before ___.'},op('eating',['eat','Después de before, el verbo va con <b>‑ing</b>.'],['to eat','Después de before va <b>‑ing</b>, no to.']),'before + eat<b>ing</b>.',{tr:'Siempre me lavo las manos antes de comer.'}),
  G1('ba',hoy('¿Cómo se dice «después de clase»?'),op('after class',['after of class','Sin <b>of</b>.'],['after the to class','Solo <b>after</b> class.']),'<b>after</b> class.'),
  R1('ft',{ctx:()=>noteCtx('🏥 Horario','Monday to Friday, from 8:00 to 1:00'),q:F('Son las 2 de la tarde del martes. ¿Está abierto?')},op('No, cerró a la 1:00',['Sí, abre los martes','Abre los martes, pero solo <b>to 1:00</b>.'],['Sí, abre a las 8:00','Abre a las 8:00, pero cierra a la 1:00.']),'from 8:00 <b>to 1:00</b>.'),
  R1('ba',{ctx:()=>chatCtx('Mensaje de Giuliana',[{id:'giuliana',en:'I have karate from five to seven. Call me after that!',es:'Tengo karate de cinco a siete. ¡Llámame después!'}]),q:F('¿A qué hora la llamas?')},op('A las 7:30',['A las 4:30','Dice <b>after that</b> = después de las siete.'],['A las 6:00','A esa hora está en karate.']),'<b>after</b> seven → 7:30.')
 ],
 tags:{ba:[F('before y after'),0],ft:[F('from… to y until'),0],ing:[F('before eating'),0]},
 matome:()=>tarjetas([{id:'VD-15',em:'🪥',w:'<b>before</b> bed',tr:'antes de',say:'before bed'},{id:'VD-16',em:'🎲',w:'<b>after</b> lunch',tr:'después de',say:'after lunch'},{id:'EX-08',em:'🥋',w:'<b>from</b> five <b>to</b> seven',tr:'de… a…',say:'from five to seven'},{em:'🏪',w:'<b>until</b> nine',tr:'hasta',say:'until nine'}])+ojo('<span class="no">before of</span> · <span class="no">before eat</span> → <b>before</b> eat<b>ing</b>.')+enRes('sin «of»','before + ‑ing')+neuro('cuenta tu tarde: qué haces <b>before</b> y <b>after</b> dinner.')
};

