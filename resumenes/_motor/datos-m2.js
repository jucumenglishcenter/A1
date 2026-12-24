/* A1 · m2 */
LEVELS.there2={key:'there2',label:'A1 · 🗺️ Places',topic:'There is, there are: places',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Describir la ciudad','Describing the city')},{name:F('No hay y ¿hay?','No and questions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Contar qué hay',html:lines(['Para describir un lugar decimos <b>qué hay</b>, <b>cómo es</b> y <b>dónde está</b>.'])+
     `<div class="sps">Hay <b>una panadería pequeña</b> al lado del banco.</div>`+`<div class="fig1">${stk('MP-01','🥖')}</div>`,
     rec:'hay + <b>qué</b> + <b>cómo</b> + <b>dónde</b>'}),
   ()=>({t:'El orden de las palabras',html:lines(['En español, la cualidad va <b>después</b>: panadería <b>pequeña</b>.','En inglés va <b>antes</b>.'])+
     formula([{t:'panadería <em>pequeña</em>',s:'español'},'→',{t:'<em>small</em> bakery',s:'inglés',res:1}])+
     neuro('primero <b>cómo es</b>, después <b>qué es</b>: small bakery, big tree, old bridge.'),
     rec:'cualidad + <b>cosa</b>',res:['small bakery','big trees','old bridge']})],
  [()=>({t:'Una oración completa',html:formula([{t:'There is'},'+',{t:'a <em>small</em> bakery',s:'qué'},'+',{t:'<em>next to</em> the bank',s:'dónde'}])+
     tarjetasUno([{id:'MP-01',em:'🥖',w:'There is a <b>small</b> bakery <b>next to</b> the bank.',tr:'Hay una panadería pequeña al lado del banco.',say:'There is a small bakery next to the bank.'},{id:'MP-02',em:'🌳',w:'There are two <b>big</b> trees <b>in front of</b> the school.',tr:'Hay dos árboles grandes delante de la escuela.',say:'There are two big trees in front of the school.'},{id:'DP-20',em:'🌉',w:'There is an <b>old</b> bridge <b>over</b> the river.',tr:'Hay un puente antiguo sobre el río.',say:'There is an old bridge over the river.'}])+
     ojo('la cualidad no lleva s: <span class="no">bigs trees</span> → <b>big</b> trees.'),
     rec:'There is + a + <b>cómo</b> + <b>qué</b> + <b>dónde</b>'}),
   ()=>({t:'Más palabras de lugar',html:tarjetas([{em:'⬅️',w:'<b>on the left</b>',tr:'a la izquierda',say:'on the left'},{em:'➡️',w:'<b>on the right</b>',tr:'a la derecha',say:'on the right'},{id:'MP-02',em:'🌳',w:'<b>in front of</b>',tr:'delante de',say:'in front of'},{em:'↔️',w:'<b>across from</b>',tr:'al frente de (cruzando)',say:'across from'},{id:'MP-03',em:'💊',w:'<b>between</b>',tr:'entre',say:'between'},{em:'📐',w:'<b>on the corner</b>',tr:'en la esquina',say:'on the corner'}])+
     neuro('<b>in front of</b> = delante, muy cerca. <b>across from</b> = al otro lado de la calle.'),
     rec:'in front of ≠ across from',res:['next to','in front of','across from','between']})],
  [()=>({t:'No hay… sí hay',html:formula([{t:'There <em>aren’t any</em>'},'+',{t:'cars'}])+
     tarjetasUno([{id:'MP-04',em:'🛺',w:'There <b>aren’t any</b> cars on the street. There is a mototaxi.',tr:'No hay autos en la calle. Hay un mototaxi.',say:"There aren't any cars on the street. There is a mototaxi."}])+
     ex('There <b>isn’t a</b> bank here.','No hay un banco aquí.')+lines(['<b>any</b> no se traduce. Dice que hay <b>cero</b>.']),
     rec:'uno → there isn’t <b>a</b>… · varios → there aren’t <b>any</b>…'}),
   ()=>({t:'Preguntar en la calle',html:dlg([{id:'yoel',en:'Excuse me. <b>Is there a</b> pharmacy near here?',es:'Disculpe. ¿Hay una farmacia cerca de aquí?'},{id:'adelaida',me:1,en:'Yes, <b>there is</b>. It’s between the bank and the market.',es:'Sí. Está entre el banco y el mercado.'}])+`<div class="fig1">${stk('MP-03','💊')}</div>`+
     dlg([{id:'yoel',en:'<b>Are there any</b> hotels?',es:'¿Hay hoteles?'},{id:'adelaida',me:1,en:'Yes, <b>there are</b>.',es:'Sí.'}]),
     rec:'<b>Is there a</b>…? · <b>Are there any</b>…?',res:['There aren’t any…','Is there a…?','near here']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El orden','«un parque <b>bonito</b>»','después','a <b>nice</b> park','antes','a nice park')+vsRow('2 · hay / está','«<b>Hay</b> un banco. <b>Está</b> en la esquina.»','hay, luego está','<b>There is</b> a bank. <b>It’s</b> on the corner.','there is, luego it’s',"There is a bank. It's on the corner.")+vsRow('3 · cerca de','«cerca <b>de</b> aquí»','con «de»','<b>near</b> here','sin of','near here')+
     ojo('<span class="no">There is near a bank.</span> → There is a bank <b>near here</b>.'),
     rec:'primera vez: <b>There is</b> · después: <b>It’s</b>'})],
  [()=>({t:'Describir tu barrio',html:lines(['Sigue este orden: <b>hay</b>, <b>cómo es</b>, <b>dónde</b>, <b>no hay</b>.'])+
     ex('In my neighborhood <b>there is</b> a big park.','En mi barrio hay un parque grande.')+ex('<b>There are</b> two small shops <b>across from</b> the park.','Hay dos tiendas pequeñas al frente del parque.')+ex('<b>There aren’t any</b> banks.','No hay bancos.'),
     rec:'Describe de lo <b>grande</b> a lo pequeño.'}),
   ()=>({t:'Buscar un cuarto para alquilar',html:noteCtx('🏠 Se alquila','Nice room · one big window · next to the market · no garage')+
     dlg([{id:'giuliana',en:'<b>Is there a</b> garage?',es:'¿Hay cochera?'},{id:'joe',me:1,en:'No, <b>there isn’t</b>. But there is a big window!',es:'No. ¡Pero hay una ventana grande!'}]),
     rec:'Sirve para hoteles, cuartos, barrios.',res:['There is a big…','Is there a…?']})]
 ],
 stepQ:[[],
  [Q1('order',{ctx:fig('MP-01','🥖'),s:'There is a ___ next to the bank.'},op('small bakery',['bakery small','La cualidad va <b>antes</b>: small bakery.'],['smalls bakery','La cualidad no lleva s.']),'<b>small</b> + bakery.',{tr:'Hay una panadería pequeña al lado del banco.'}),
   Q1('place',{ctx:fig('MP-02','🌳'),s:'There are two big trees ___ the school.'},op('in front of',['behind','<b>behind</b> es detrás. Míralos: están delante.'],['between','<b>between</b> necesita dos cosas a los lados.']),'delante → <b>in front of</b>.',{tr:'Hay dos árboles grandes delante de la escuela.'}),
   Q1('order',{ctx:fig('DP-20','🌉'),s:'There is ___ over the river.'},op('an old bridge',['a old bridge','<b>old</b> empieza con vocal: <b>an</b>.'],['a bridge old','La cualidad va antes: old bridge.']),'<b>an</b> + old bridge.',{tr:'Hay un puente antiguo sobre el río.'})],
  [Q1('any',{ctx:fig('MP-04','🛺'),s:'There aren’t ___ cars on the street.'},op('any',['a','<b>a</b> es para uno. Con varios: <b>any</b>.'],['no','Ya está <b>aren’t</b>. Va <b>any</b>.']),'aren’t + <b>any</b>.',{tr:'No hay autos en la calle.'}),
   Q1('place',{ctx:fig('MP-03','💊'),q:F('Where is the pharmacy?')},op('Between the bank and the market.',['Next to the school.','No hay escuela en el dibujo.'],['Behind the bank.','No está detrás: está en el medio.']),'en el medio → <b>between</b>.',{tr:'¿Dónde está la farmacia?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Hay un banco cerca de aquí?»'),chunks:['Is','there','a bank','near here'],ans:'Is there a bank near here',punct:'?',why:F('<b>Is there a</b>… near here?')}],
  [Q1('its',{s:'There is a hotel in this street. ___ next to the park.'},op('It’s',['There is','El hotel ya lo mencionaste: <b>It’s</b>.'],['Is','Falta <b>It</b>.']),'segunda vez → <b>It’s</b>.',{tr:'Hay un hotel en esta calle. Está al lado del parque.'}),
   Q1('order',hoy('¿Cómo se dice «una calle larga»?'),op('a long street',['a street long','La cualidad va <b>antes</b>.'],['a long of street','No va <b>of</b>.']),'<b>long</b> + street.'),
   Q1('place',hoy('¿Cómo se dice «cerca del mercado»?'),op('near the market',['near of the market','Sin <b>of</b>.'],['next the market','Falta <b>to</b>, y next to es «al lado».']),'<b>near</b> the market.')],
  [Q1('real',{ctx:()=>noteCtx('🏠 Se alquila','Big room · two windows · across from the park · no kitchen'),q:F('Is there a kitchen?')},op('No, there isn’t.',['Yes, there is.','El aviso dice <b>no kitchen</b>.'],['No, it isn’t.','Preguntan con Is <b>there</b>: there isn’t.']),'no kitchen → <b>there isn’t</b>.',{tr:'¿Hay cocina?'}),
   Q1('real',hoy('Eres nuevo en la ciudad y necesitas dinero. ¿Qué preguntas?'),op('Is there a bank near here?',['There is a bank near here?','Da la vuelta: <b>Is there</b>…?'],['Is there a pharmacy near here?','En la farmacia venden medicinas.']),'<b>Is there a</b> bank…?'),
   Q1('place',oye('There is a small bakery next to the bank.'),opi(['MP-01','Panadería y banco'],['MP-03','Farmacia en medio','Escuchaste <b>bakery next to the bank</b> = panadería al lado del banco.']),'<b>bakery next to the bank</b>.')]
 ],
 test:[
  G1('order',{s:'There are three ___ in this street.'},op('new shops',['news shops','La cualidad no lleva s.'],['shops new','La cualidad va antes.']),'<b>new</b> + shops.',{tr:'Hay tres tiendas nuevas en esta calle.'}),
  G1('any',{s:'There ___ any hotels here.'},op('aren’t',['isn’t','<b>hotels</b> son varios: aren’t.'],['are','<b>any</b> con cero va con aren’t.']),'varios → <b>aren’t any</b>.',{tr:'No hay hoteles aquí.'}),
  G1('ask',{s:'___ any restaurants near the river?'},op('Are there',['Is there','<b>restaurants</b> son varios.'],['There are','Da la vuelta: <b>Are there</b>.']),'varios → <b>Are there any</b>…?',{tr:'¿Hay restaurantes cerca del río?'}),
  G1('place',{ctx:fig('MP-02','🌳'),q:F('¿Qué dice el dibujo?')},op('There are two trees in front of the school.',['There are two trees across from the school.','<b>across from</b> es cruzando la calle.'],['There is two trees in front of the school.','Son dos: <b>There are</b>.']),'delante → <b>in front of</b>.'),
  G1('its',{s:'There’s a pharmacy on the corner. ___ very small.'},op('It’s',['There’s','Ya la mencionaste: <b>It’s</b>.'],['Is','Falta <b>It</b>.']),'segunda vez → <b>It’s</b>.',{tr:'Hay una farmacia en la esquina. Es muy pequeña.'}),
  G1('order',hoy('«Hay un parque bonito.»'),op('There is a nice park.',['There is a park nice.','La cualidad va <b>antes</b>.'],['Have a nice park.','«Hay» es <b>There is</b>.']),'There is a <b>nice park</b>.'),
  R1('place',{ctx:()=>chatCtx('Mensaje de Adelaida',[{id:'adelaida',en:'The office is on the corner, across from the bank.',es:'La oficina está en la esquina, al frente del banco.'}]),q:F('Estás en la puerta del banco. ¿Qué haces?')},op('Cruzo la calle',['Entro al lado del banco','Eso sería <b>next to</b> the bank.'],['Voy detrás del banco','Eso sería <b>behind</b> the bank.']),'<b>across from</b> = al otro lado de la calle.'),
  R1('real',{ctx:()=>noteCtx('🏨 Hotel Bella Durmiente','20 rooms · pool · restaurant · 5 minutes from the river · no parking'),q:F('Viajas en auto. ¿Qué problema tiene este hotel?')},op('There isn’t any parking.',['There isn’t a restaurant.','Sí hay restaurante.'],['There isn’t a pool.','Sí hay piscina (<b>pool</b>).']),'<b>no parking</b> = no hay estacionamiento.'),
  R1('ask',{ctx:()=>chatCtx('Un turista te habla',[{id:'joe',em:'🧳',en:'Excuse me. Is there a pharmacy near here?',es:'Disculpe. ¿Hay una farmacia cerca?'}])+fig('MP-03','💊')(),q:F('Mira el dibujo. ¿Qué respondes?')},op('Yes, there is. It’s next to the market.',['Yes, it is. There’s next to the market.','Están cambiadas: <b>there is</b> primero, <b>it’s</b> después.'],['No, there isn’t.','Sí hay: la de la cruz verde.']),'Yes, <b>there is</b>. <b>It’s</b>…'),
  R1('any',oye("There aren't any cars on the street. There is a mototaxi."),opi(['MP-04','Un mototaxi'],['PR-06','Un bus','Escuchaste <b>there is a mototaxi</b>.']),'<b>There is a mototaxi.</b>')
 ],
 tags:{order:[F('cualidad + cosa'),1],place:[F('in front of, across from, between'),1],any:[F('There aren’t any…'),2],ask:[F('Is there a…? Are there any…?'),2],its:[F('There is… It’s…'),3],real:[F('entender un aviso'),4]},
 matome:()=>formula([{t:'There is a'},'+',{t:'<em>small</em> bakery'},'+',{t:'<em>next to</em>…'}])+tarjetas([{id:'MP-01',em:'🥖',w:'<b>next to</b>',tr:'al lado de',say:'next to the bank'},{id:'MP-02',em:'🌳',w:'<b>in front of</b>',tr:'delante de',say:'in front of the school'},{id:'MP-03',em:'💊',w:'<b>between</b>',tr:'entre',say:'between the bank and the market'},{id:'MP-04',em:'🛺',w:'There <b>aren’t any</b> cars.',tr:'no hay',say:"There aren't any cars."}])+ojo('<span class="no">bakery small</span> → <b>small</b> bakery.')+enRes('There is…','It’s…','near here')+neuro('describe tu calle con 3 oraciones: qué hay, cómo es y dónde está.')
};
LEVELS.imper={key:'imper',label:'A1 · 🗺️ Places',topic:'Instructions and directions',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Verbo solo','Just the verb')},{name:F('Dar direcciones','Giving directions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Decir qué hacer',html:lines(['Para dar instrucciones, el español cambia el verbo según con quién hablas.'])+
     tarjetas([{em:'🧒',w:'<b>Abre</b> el libro.',tr:'tú'},{em:'👨',w:'<b>Abra</b> el libro.',tr:'usted'},{em:'👥',w:'<b>Abran</b> el libro.',tr:'ustedes'},{em:'🚫',w:'<b>No abras</b> el libro.',tr:'¡otra forma más!'}]),
     rec:'abre · abra · abran · no abras'}),
   ()=>({t:'En inglés, una sola',html:formula([{t:'abre · abra · abran'},'→',{t:'<em>Open</em>',res:1}])+
     neuro('el inglés no distingue tú de usted. Para sonar amable, agrega <b>please</b>.'),
     rec:'una sola forma para <b>todos</b>',res:['Open','Don’t open','please']})],
  [()=>({t:'Sin decir quién',html:formula([{t:'<em>verbo</em>',s:'sin you'},'+',{t:'…'}])+
     tarjetasUno([{id:'MP-07',em:'📖',w:'<b>Open</b> your book, please.',tr:'Abre tu libro, por favor.',say:'Open your book, please.'},{id:'GIF-MP-01',em:'🚸',w:'<b>Cross</b> the street at the crosswalk.',tr:'Cruza la calle por el paso de cebra.',say:'Cross the street at the crosswalk.'}])+
     ojo('es el único caso en que el inglés <b>no</b> dice quién: <span class="no">You open your book, please.</span>'),
     rec:'empieza directo con el <b>verbo</b>'}),
   ()=>({t:'Para prohibir: Don’t',html:formula([{t:'<em>Don’t</em>'},'+',{t:'touch'},'+',{t:'the pot'}])+
     tarjetasUno([{id:'MP-06',em:'🍲',w:'<b>Don’t touch</b> the pot! It’s hot.',tr:'¡No toques la olla! Está caliente.',say:"Don't touch the pot! It's hot."}])+
     ex('<b>Don’t be</b> late.','No llegues tarde.')+ex('<b>Don’t worry.</b>','No te preocupes.'),
     rec:'no + verbo → <b>Don’t</b> + verbo, hasta con be',res:['Open…','Don’t touch…','Don’t be late']})],
  [()=>({t:'Palabras para guiar',html:tarjetas([{em:'⬆️',w:'<b>go straight</b>',tr:'sigue derecho',say:'go straight'},{em:'⬅️',w:'<b>turn left</b>',tr:'voltea a la izquierda',say:'turn left'},{em:'➡️',w:'<b>turn right</b>',tr:'voltea a la derecha',say:'turn right'},{id:'MP-05',em:'🚸',w:'<b>cross</b> the street',tr:'cruza la calle',say:'cross the street'},{em:'🏁',w:'<b>stop</b> at the corner',tr:'para en la esquina',say:'stop at the corner'},{em:'🧱',w:'<b>two blocks</b>',tr:'dos cuadras',say:'two blocks'}])+
     neuro('<b>right</b> suena «ráit» y <b>left</b> tiene una <b>t</b> al final: escúchala.'),
     rec:'go straight · turn left · turn right'}),
   ()=>({t:'¿Cómo llego?',html:dlg([{id:'ariela',en:'Excuse me. <b>How do I get to</b> the market?',es:'Disculpe. ¿Cómo llego al mercado?'},{id:'joe',me:1,en:'<b>Go</b> that way. <b>Go straight</b> for two blocks and <b>turn left</b>.',es:'Ve por ahí. Sigue derecho dos cuadras y voltea a la izquierda.'},{id:'joe',me:1,en:'It’s <b>on your right</b>.',es:'Está a tu derecha.'}])+`<div class="fig1">${stk('QS-13','👉')}</div>`,
     rec:'<b>How do I get to</b>…? = ¿Cómo llego a…?',res:['How do I get to…?','two blocks','on your right']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Una forma','«abre» · «abra» · «abran»','varias','<b>open</b>','una','open')+vsRow('2 · La negación','«<b>No</b> toques.»','no','<b>Don’t</b> touch.','don’t, no «no touch»',"Don't touch.")+vsRow('3 · Voltear','«voltea <b>a la</b> izquierda»','a la','turn <b>left</b>','sin to the','turn left')+
     ojo('<span class="no">Not touch</span> · <span class="no">No touch</span> → <b>Don’t</b> touch.'),
     rec:'turn left · <b>on the</b> left (a la izquierda)'})],
  [()=>({t:'Seguir pasos',html:noteCtx('☕ Cómo hacer café','1. <b>Boil</b> the water.<br>2. <b>Put</b> the coffee in the cup.<br>3. <b>Add</b> the water.<br>4. <b>Don’t add</b> too much sugar!')+
     lines(['Para ordenar: <span class="k">First</span>, <span class="k">then</span>, <span class="k">finally</span>.']),
     rec:'recetas, aparatos y trámites usan el <b>verbo solo</b>'}),
   ()=>({t:'Suave o fuerte',html:tarjetasUno([{em:'😊',w:'<b>Please</b> sit down.',tr:'amable: clase, trabajo, visitas',say:'Please sit down.'},{em:'🤝',w:'<b>Can you</b> open the door, please?',tr:'más amable: es un pedido',say:'Can you open the door, please?'},{em:'⚠️',w:'<b>Stop!</b> <b>Look out!</b>',tr:'fuerte: un peligro',say:'Stop! Look out!'}])+
     neuro('con personas que no conoces, usa <b>please</b> o <b>Can you</b>…?'),
     rec:'please → amable · solo el verbo → urgente',res:['First, then, finally','please']})]
 ],
 stepQ:[[],
  [Q1('base',{ctx:fig('MP-07','📖'),s:'___ your book, please.'},op('Open',['Opens','El verbo va <b>solo</b>, sin s.'],['To open','Sin <b>to</b>.']),'verbo solo → <b>Open</b>.',{tr:'Abre tu libro, por favor.'}),
   Q1('dont',{ctx:fig('MP-06','🍲'),s:'___ the pot! It’s hot.'},op('Don’t touch',['No touch','En inglés: <b>Don’t</b> + verbo.'],['Not touch','En inglés: <b>Don’t</b> + verbo.']),'prohibir → <b>Don’t</b> touch.',{tr:'¡No toques la olla! Está caliente.'}),
   Q1('dont',hoy('¿Cómo se dice «No llegues tarde»?'),op('Don’t be late.',['Aren’t late.','Aquí también va <b>Don’t</b> + be.'],['Don’t late.','Falta el verbo <b>be</b>.']),'<b>Don’t be</b> late.')],
  [Q1('dir',{q:F('Quieres decir «voltea a la derecha».')},op('Turn right.',['Turn to the right side of.','Más simple: <b>Turn right</b>.'],['Turn left.','<b>left</b> es izquierda.']),'derecha → <b>right</b>.'),
   Q1('how',hoy('¿Cómo preguntas «¿Cómo llego al banco?»?'),op('How do I get to the bank?',['How I arrive the bank?','Se dice <b>How do I get to</b>…?'],['Where do I go bank?','Se dice <b>How do I get to</b>…?']),'<b>How do I get to</b>…?'),
   Q1('dir',oye('Go straight and turn left.','Escucha. ¿Qué haces?'),op('Sigo derecho y volteo a la izquierda',['Sigo derecho y volteo a la derecha','Escuchaste <b>left</b> = izquierda.'],['Volteo a la izquierda y paro','Escuchaste <b>go straight</b> = sigue derecho.']),'<b>go straight</b> + <b>turn left</b>.')],
  [Q1('base',hoy('Hablas con tres alumnos. ¿Cómo dices «Siéntense»?'),op('Sit down, please.',['Sits down, please.','Una sola forma, sin s.'],['You sit down, please.','No se dice <b>you</b>.']),'igual para todos → <b>Sit down</b>.'),
   Q1('dont',hoy('¿Cuál es correcta?'),op('Don’t run!',['No run!','Va con <b>Don’t</b>.'],['Don’t to run!','Sin <b>to</b>.']),'<b>Don’t</b> run!'),
   {type:'chips',tag:'dir',q:F('Arma la instrucción: «Cruza la calle y voltea a la derecha.»'),chunks:['Cross','the street','and','turn right'],ans:'Cross the street and turn right',punct:'.',why:F('verbo + … <b>and</b> + verbo.')}],
  [Q1('steps',{ctx:()=>noteCtx('🍚 Arroz','1. Wash the rice.<br>2. Add water and salt.<br>3. Cook for 20 minutes.'),q:F('¿Qué haces primero?')},op('Lavo el arroz',['Agrego agua y sal','Ese es el paso 2.'],['Cocino 20 minutos','Ese es el paso 3.']),'1 → <b>Wash the rice</b>.'),
   Q1('polite',hoy('Un señor que no conoces está parado en tu oficina. ¿Qué le dices?'),op('Please sit down.',['Sit down!','Suena a orden. Agrega <b>please</b>.'],['Don’t sit down.','Eso dice «No se siente».']),'amable → <b>please</b>.'),
   Q1('polite',hoy('Un niño va a cruzar y viene un bus. ¿Qué gritas?'),op('Stop!',['Can you stop, please?','Es una emergencia: corto y fuerte.'],['Stopping!','El verbo va solo: <b>Stop!</b>']),'peligro → <b>Stop!</b>')]
 ],
 test:[
  G1('base',{s:'___ the window, please. It’s cold.'},op('Close',['Closes','El verbo va solo.'],['Closing','El verbo va solo.']),'verbo solo → <b>Close</b>.',{tr:'Cierra la ventana, por favor. Hace frío.'}),
  G1('dont',{s:'___ late for the exam!'},op('Don’t be',['Don’t','Falta <b>be</b>.'],['Not be','La negación es <b>Don’t</b>.']),'<b>Don’t be</b> late.',{tr:'¡No llegues tarde al examen!'}),
  G1('dir',{s:'Go ___ for three blocks.'},op('straight',['street','<b>street</b> es calle.'],['right','«derecho» (de frente) es <b>straight</b>.']),'derecho → <b>straight</b>.',{tr:'Sigue derecho tres cuadras.'}),
  G1('how',{s:'How do I ___ the bus station?'},op('get to',['get','Falta <b>to</b>.'],['arrive','Se dice <b>get to</b>.']),'llegar a → <b>get to</b>.',{tr:'¿Cómo llego al terminal?'}),
  G1('dont',hoy('«No uses el celular en clase.»'),op('Don’t use your phone in class.',['No use your phone in class.','Va con <b>Don’t</b>.'],['You not use your phone in class.','Va con <b>Don’t</b>, sin you.']),'<b>Don’t use</b>…'),
  G1('dir',hoy('¿Cuál dice que algo está a la izquierda?'),op('It’s on the left.',['Turn left.','Eso es una instrucción: voltea.'],['It’s in the left.','Va con <b>on</b> the left.']),'está → <b>on the left</b>.'),
  R1('dir',{ctx:()=>chatCtx('Mensaje de Giuliana',[{id:'giuliana',en:'From the park, go straight for one block. Turn right at the bank. My house is on the left.',es:'Desde el parque, sigue derecho una cuadra. Voltea a la derecha en el banco. Mi casa está a la izquierda.'}]),q:F('Llegas al banco. ¿Qué haces?')},op('Volteo a la derecha',['Volteo a la izquierda','<b>left</b> es donde está la casa. En el banco: <b>turn right</b>.'],['Sigo derecho','Eso era antes del banco.']),'at the bank → <b>turn right</b>.'),
  R1('steps',{ctx:()=>noteCtx('🏧 Cajero','1. Insert your card.<br>2. Enter your PIN.<br>3. Take your money.<br>4. Don’t forget your card!'),q:F('¿Qué te recuerda el paso 4?')},op('Sacar la tarjeta',['Olvidar el dinero','<b>Don’t forget your card</b> = no olvides tu tarjeta.'],['Escribir la clave','Ese es el paso 2.']),'<b>Don’t forget</b> = no olvides.'),
  R1('dont',{ctx:()=>noteCtx('🏞️ Parque','Don’t feed the animals. Keep the park clean.'),q:F('¿Qué está prohibido?')},op('Dar de comer a los animales',['Limpiar el parque','<b>Keep clean</b> = mantener limpio: eso sí.'],['Ver a los animales','Solo prohíbe <b>feed</b> = dar de comer.']),'<b>Don’t feed</b>…'),
  R1('base',oye('Cross the street at the crosswalk.'),opi(['MP-05','Cruzar por la cebra'],['MP-07','Abrir el libro','Escuchaste <b>cross the street</b> = cruza la calle.']),'<b>crosswalk</b> = paso de cebra.')
 ],
 tags:{base:[F('verbo solo'),1],dont:[F('Don’t + verbo'),1],dir:[F('go straight, turn left, turn right'),2],how:[F('How do I get to…?'),2],steps:[F('seguir pasos'),4],polite:[F('suave o fuerte'),4]},
 matome:()=>formula([{t:'<em>Open</em>'},'+',{t:'your book'}])+formula([{t:'<em>Don’t</em>'},'+',{t:'touch'}])+tarjetas([{em:'⬆️',w:'go <b>straight</b>',tr:'derecho',say:'go straight'},{em:'⬅️',w:'turn <b>left</b>',tr:'izquierda',say:'turn left'},{em:'➡️',w:'turn <b>right</b>',tr:'derecha',say:'turn right'},{id:'MP-05',em:'🚸',w:'<b>cross</b> the street',tr:'cruza',say:'cross the street'}])+ojo('<span class="no">No touch</span> → <b>Don’t</b> touch.')+enRes('sin «you»','please','How do I get to…?')+neuro('explica cómo llegar de tu casa a la tienda más cercana.')
};
LEVELS.comp={key:'comp',label:'A1 · 🗺️ Places',topic:'Comparatives',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Palabras cortas: -er','Short words: -er')},{name:F('Palabras largas y especiales','Long and special words')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Comparar en español',html:lines(['Para comparar dos cosas usamos <span class="k">más</span> + palabra + <span class="k">que</span>.','También podemos decir <span class="k">menos</span> … que.'])+
     formula([{t:'más'},'+',{t:'grande',s:'adjetivo'},'+',{t:'que'}])+`<div class="sps">Lima es <b>más grande que</b> Tingo María.</div>`,
     rec:'más … que · menos … que'}),
   ()=>({t:'Algunas palabras cambian',html:lines(['Unas pocas palabras no llevan «más»: cambian de forma.'])+
     tarjetas([{id:'C-10',em:'👍',w:'bueno → <b>mejor</b>'},{id:'C-11',em:'👎',w:'malo → <b>peor</b>'},{em:'👵',w:'viejo → <b>mayor</b>'},{em:'👶',w:'joven → <b>menor</b>'}])+
     ojo('nunca decimos <span class="no">más mejor</span>. En inglés pasa lo mismo.'),
     rec:'mejor, peor, mayor y menor ya son comparativos.',res:['más … que','menos … que','mejor · peor']})],
  [()=>({t:'Palabras cortas: -er + than',html:neuro('con las palabras <b>cortas</b> no hay «más»: la palabra <b>crece</b> con <b>-er</b>.')+
     formula([{t:'small'},'+',{t:'<em>-er</em>',s:'más'},'+',{t:'<em>than</em>',s:'que'}])+
     tarjetas([{id:'C-02',em:'🏙️',w:'big → <b>bigger</b>',tr:'más grande',say:'big, bigger'},{id:'C-01',em:'🌞',w:'hot → <b>hotter</b>',tr:'más caluroso',say:'hot, hotter'},{id:'C-03',em:'🚌',w:'cheap → <b>cheaper</b>',tr:'más barato',say:'cheap, cheaper'},{id:'C-07',em:'📏',w:'tall → <b>taller</b>',tr:'más alto',say:'tall, taller'}])+
     ex('Tingo María is <b>hotter than</b> Lima.','Tingo María es más calurosa que Lima.'),
     rec:'<b>than</b> = que'}),
   ()=>({t:'Cómo se escribe',html:tarjetasUno([{em:'✏️',w:'cheap → cheap<b>er</b>',tr:'casi siempre: + er'},{em:'🎈',w:'nic<b>e</b> → nice<b>r</b>',tr:'termina en e: solo + r'},{id:'C-01',em:'🔥',w:'h<b>ot</b> → ho<b>tt</b>er',tr:'vocal + consonante: se duplica'},{em:'😊',w:'happ<b>y</b> → happ<b>ier</b>',tr:'termina en y: ier'}]),
     rec:'cheaper · nicer · hotter · happier',res:['+ er','e → r','tt','y → ier']})],
  [()=>({t:'Palabras largas: more + than',html:lines(['Con palabras <b>largas</b> (2 sílabas o más) sí usamos «más»: <span class="k">more</span>.'])+
     formula([{t:'<em>more</em>',s:'más'},'+',{t:'expensive'},'+',{t:'<em>than</em>',s:'que'}])+
     tarjetasUno([{id:'C-05',em:'🏨',w:'<b>more expensive</b> than',tr:'más caro que',say:'more expensive than'},{em:'🌄',w:'<b>more beautiful</b> than',tr:'más bonito que',say:'more beautiful than'},{em:'📚',w:'<b>more interesting</b> than',tr:'más interesante que',say:'more interesting than'}])+
     ex('The hotel is <b>more expensive than</b> the hostel.','El hotel es más caro que el hostal.'),
     rec:'corta → <b>-er</b> · larga → <b>more</b>'}),
   ()=>({t:'Las especiales',html:lines(['Como «mejor» y «peor» en español, en inglés hay palabras que <b>cambian</b>.'])+
     tarjetas([{id:'C-10',em:'👍',w:'good → <b>better</b>',tr:'mejor',say:'good, better'},{id:'C-11',em:'👎',w:'bad → <b>worse</b>',tr:'peor',say:'bad, worse'},{em:'🛣️',w:'far → <b>farther</b>',tr:'más lejos',say:'far, farther'}],'tres')+
     ojo('<span class="no">more good</span> no existe. Se dice <b>better</b>.'),
     rec:'good → better · bad → worse · far → farther',res:['more + larga','better','worse']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Siempre «más»','«más grande»','en español, siempre «más»','<b>bigger</b>','palabra corta: -er','bigger')+vsRow('2 · «que»','«más alto <b>que</b> Yoel»','que','taller <b>than</b> Yoel','than, no «that»','Joe is taller than Yoel.')+vsRow('3 · «más mejor»','«mejor»','sin «más»','<b>better</b>','nunca «more better»','better'),
     rec:'corta → -er · <b>than</b> = que · good → better'})],
  [()=>({t:'Comparar dos lugares',html:`<div class="bars"><div class="bar"><span>🌞 Tingo María</span><span class="b"><i style="width:88%"></i><span>30 °C</span></span></div><div class="bar"><span>☁️ Lima</span><span class="b"><i style="width:62%"></i><span>21 °C</span></span></div></div>`+
     ex('Tingo María is <b>hotter</b> than Lima.','Tingo María es más calurosa que Lima.')+ex('Lima is <b>bigger</b> and <b>busier</b> than Tingo María.','Lima es más grande y más movida que Tingo María.'),
     rec:'Comparamos para <b>describir</b> lugares.'}),
   ()=>({t:'Comparar para decidir',html:`<div class="cmp"><div class="p"><img src="${IMG.joe}" alt="" style="height:120px">Joe</div><span class="gt">&gt;</span><div class="p"><img src="${IMG.yoel}" alt="" style="height:104px">Yoel</div></div>`+ex('Joe is <b>taller than</b> Yoel.','Joe es más alto que Yoel.')+`<div class="fig1">${stk('GIF-C1','🚌🚕')}</div>`+busTaxi()+
     ex('The bus is <b>cheaper</b>, but the taxi is <b>faster</b>.','El bus es más barato, pero el taxi es más rápido.'),
     rec:'Comparamos para <b>elegir</b>: precio, tiempo, tamaño.',res:['describir','elegir','-er / more + than']})]
 ],
 stepQ:[[],
  [mq({tag:'short',s:'Lima is ___ than Tingo María.',opts:[{t:'bigger',ok:1},{t:'more big',fb:F('<b>big</b> es corta: crece con -er → bigger.')},{t:'biger',fb:F('big termina en vocal + consonante: la g se duplica → bi<b>gg</b>er.')}],why:F('big → <b>bigger</b>.'),tr:'Lima es más grande que Tingo María.'}),
   mq({tag:'than',s:'Tingo María is hotter ___ Lima.',opts:[{t:'than',ok:1},{t:'that',fb:F('<b>that</b> = ese/eso. Para comparar, «que» es <b>than</b>.')},{t:'of',fb:F('Después del comparativo va <b>than</b>.')}],why:F('más … que = -er … <b>than</b>.'),tr:'Tingo María es más calurosa que Lima.'}),
   mq({tag:'short',s:'This café is ___ than that café.',opts:[{t:'cheaper',ok:1},{t:'cheapper',fb:F('cheap tiene dos vocales juntas (ea): no se duplica la p.')},{t:'more cheap',fb:F('cheap es corta: <b>cheaper</b>.')}],why:F('cheap → <b>cheaper</b>.'),tr:'Este café es más barato que ese café.'})],
  [mq({tag:'long',s:'The hotel is ___ than the hostel.',opts:[{t:'more expensive',ok:1},{t:'expensiver',fb:F('expensive es larga: usa <b>more</b>.')},{t:'more expensiver',fb:F('Con more la palabra no cambia: more expensive.')}],why:F('larga → <b>more</b> + palabra.'),tr:'El hotel es más caro que el hostal.'}),
   mq({tag:'special',s:'The weather today is ___ than yesterday.',opts:[{t:'better',ok:1},{t:'more good',fb:F('good cambia: <b>better</b>, como «mejor».')},{t:'gooder',fb:F('good es especial: <b>better</b>.')}],why:F('good → <b>better</b>.'),tr:'El clima de hoy es mejor que el de ayer.'}),
   mq({tag:'special',s:'The airport is ___ than the bus station.',opts:[{t:'farther',ok:1},{t:'more far',fb:F('far es especial: <b>farther</b>.')},{t:'farer',fb:F('Se escribe <b>farther</b>.')}],why:F('far → <b>farther</b>.'),tr:'El aeropuerto está más lejos que la estación.'})],
  [mq({tag:'trap',q:F('«Mi casa es más grande que tu casa.»'),opts:[{t:'My house is bigger than your house.',ok:1},{t:'My house is more big than your house.',fb:F('En español siempre decimos «más», pero big es corta: <b>bigger</b>.')},{t:'My house is bigger that your house.',fb:F('«que» para comparar es <b>than</b>, no that.')}],why:F('bigger <b>than</b>.')}),
   mq({tag:'special',q:F('«Este libro es mejor.»'),opts:[{t:'This book is better.',ok:1},{t:'This book is more better.',fb:F('better ya significa «mejor»: no lleva more.')},{t:'This book is more good.',fb:F('good cambia a <b>better</b>.')}],why:F('mejor = <b>better</b>.')}),
   mq({tag:'than',q:F('«Joe es más alto que Yoel.»'),opts:[{t:'Joe is taller than Yoel.',ok:1},{t:'Joe is more tall that Yoel.',fb:F('tall es corta (taller) y «que» es <b>than</b>.')},{t:'Joe is taller of Yoel.',fb:F('Después de taller va <b>than</b>.')}],why:F('taller <b>than</b>.')})],
  [mq({tag:'use',ctx:busTaxi,q:F('Según la tabla, ¿qué es correcto?'),opts:[{t:'The taxi is faster than the bus.',ok:1},{t:'The bus is faster than the taxi.',fb:F('El taxi tarda 15 min y el bus 40: el taxi es más rápido.')},{t:'The taxi is cheaper than the bus.',fb:F('El taxi cuesta S/ 15 y el bus S/ 2: el bus es más barato.')}],why:F('15 min &lt; 40 min → the taxi is <b>faster</b>.')}),
   mq({tag:'short',s:'Lima is ___ than Tingo María.',opts:[{t:'busier',ok:1},{t:'busyer',fb:F('busy termina en y: <b>busier</b>.')},{t:'more busy',fb:F('busy termina en y: se escribe <b>busier</b>.')}],why:F('busy → <b>busier</b>.'),tr:'Lima es más movida que Tingo María.'}),
   mq({tag:'use',q:F('Joe mide 1,85 m y Yoel 1,70 m. ¿Qué dices?'),opts:[{t:'Joe is taller than Yoel.',ok:1},{t:'Yoel is taller than Joe.',fb:F('Joe mide más: <b>Joe</b> is taller.')},{t:'Joe is more tall than Yoel.',fb:F('tall es corta: <b>taller</b>.')}],why:F('Joe is <b>taller than</b> Yoel.')})]
 ],
 test:[
  mq({part:'g',tag:'short',s:'My phone is ___ than your phone.',opts:[{t:'newer',ok:1},{t:'more new',fb:F('new es corta: <b>newer</b>.')},{t:'newest',fb:F('newest es «el más nuevo» (superlativo, el tema siguiente). Para comparar dos: <b>newer</b>.')}],why:F('new → <b>newer</b>.'),tr:'Mi celular es más nuevo que tu celular.'}),
  mq({part:'g',tag:'long',s:'This museum is ___ than the park.',opts:[{t:'more interesting',ok:1},{t:'interestinger',fb:F('interesting es larga: <b>more</b> interesting.')},{t:'more interestinger',fb:F('Con more la palabra no cambia.')}],why:F('larga → <b>more</b>.'),tr:'Este museo es más interesante que el parque.'}),
  mq({part:'g',tag:'special',s:'Your English is ___ than last year!',opts:[{t:'better',ok:1},{t:'more good',fb:F('good → <b>better</b>.')},{t:'gooder',fb:F('good es especial: <b>better</b>.')}],why:F('good → <b>better</b>.'),tr:'¡Tu inglés es mejor que el año pasado!'}),
  {type:'sound',part:'g',tag:'trap',say:'Lima is more big than Tingo María.',ok:false,fix:'Lima is <span class="mark">bigger</span> than Tingo María.',why:F('big es corta: <b>bigger</b>, sin more.'),tr:'Lima es más grande que Tingo María.'},
  mq({part:'g',tag:'than',s:'Tingo María is hotter ___ Lima.',opts:[{t:'than',ok:1},{t:'that',fb:F('Para comparar: <b>than</b>.')},{t:'of',fb:F('Después del comparativo va <b>than</b>.')}],why:F('-er + <b>than</b>.')}),
  {type:'chips',part:'g',tag:'than',chunks:['The taxi','is','faster','more','than','that','the bus'],ans:'The taxi is faster than the bus',punct:'.',why:F('fast es corta: faster + <b>than</b>.'),tr:'El taxi es más rápido que el bus.'},
  mq({part:'r',tag:'use',ctx:hotels,q:F('Adelaida quiere gastar poco. ¿Qué le dice Joe?'),opts:[{t:'Hostal Sol is cheaper than Hotel Río.',ok:1},{t:'Hotel Río is cheaper than Hostal Sol.',fb:F('Hotel Río cuesta S/ 180 y Hostal Sol S/ 60: el hostal es más barato.')},{t:'Hostal Sol is more cheap than Hotel Río.',fb:F('El dato es correcto, pero cheap es corta: <b>cheaper</b>.')}],why:F('S/ 60 &lt; S/ 180 → Hostal Sol is <b>cheaper</b>.')}),
  mq({part:'r',tag:'use',ctx:hotels,q:F('¿Cuál está más cerca del centro?'),opts:[{t:'Hostal Sol is closer to the center.',ok:1},{t:'Hotel Río is closer to the center.',fb:F('Hotel Río está a 5 km y Hostal Sol a 1 km.')},{t:'Hostal Sol is more close to the center.',fb:F('close es corta: <b>closer</b>.')}],why:F('1 km &lt; 5 km → <b>closer</b>.')}),
  mq({part:'r',tag:'use',ctx:()=>chatCtx('WhatsApp de Giuliana',[{id:'giuliana',en:'Pizza (S/ 35) or chicken (S/ 25)? Which is cheaper?',es:'¿Pizza (S/ 35) o pollo (S/ 25)? ¿Cuál es más barato?'}]),q:F('¿Qué le respondes?'),opts:[{t:'Chicken is cheaper than pizza.',ok:1},{t:'Pizza is cheaper than chicken.',fb:F('La pizza cuesta más (S/ 35): el pollo es más barato.')},{t:'Chicken is cheapest than pizza.',fb:F('Para comparar dos cosas: <b>cheaper than</b>.')}],why:F('S/ 25 &lt; S/ 35 → chicken is <b>cheaper</b>.')}),
  mq({part:'r',tag:'use',say:'The bus is slower, but it is cheaper.',hideSay:true,q:F('Escucha. ¿Qué dice del bus?'),opts:[{t:F('Es más lento y más barato.'),ok:1},{t:F('Es más rápido y más caro.'),fb:F('Escuchaste <b>slower</b> (más lento) y <b>cheaper</b> (más barato).')},{t:F('Es más lento y más caro.'),fb:F('Escuchaste <b>cheaper</b> = más barato.')}],why:F('«El bus es más lento, pero es más barato.»')})
 ],
 tags:{short:[F('palabras cortas: -er'),1],than:[F('than = que'),1],long:[F('palabras largas: more'),2],special:[F('better · worse · farther'),2],trap:[F('las trampas del español'),3],use:[F('comparar para decidir'),4]},
 matome:()=>formula([{t:'corta + <em>er</em>'},'+',{t:'<em>than</em>'}])+formula([{t:'<em>more</em> + larga'},'+',{t:'<em>than</em>'}])+
   tarjetas([{id:'C-02',em:'🏙️',w:'<b>bigger</b>',tr:'más grande',say:'bigger'},{id:'C-05',em:'🏨',w:'<b>more expensive</b>',tr:'más caro',say:'more expensive'},{id:'C-10',em:'👍',w:'<b>better</b>',tr:'mejor',say:'better'},{id:'C-11',em:'👎',w:'<b>worse</b>',tr:'peor',say:'worse'}])+
   ojo('<span class="no">more big</span> · <span class="no">bigger that</span> · <span class="no">more better</span>')+`<div class="resumen"><b>En resumen</b><span class="chip">-er + than</span><span class="chip">more + than</span><span class="chip">better · worse</span></div>`+neuro('compara cosas de tu día: tu ciudad, tus comidas, tus caminos. Así se queda.')
};

LEVELS.sup={key:'sup',label:'A1 · 🗺️ Places',topic:'Superlatives',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Cortas: the -est','Short: the -est')},{name:F('Largas y especiales','Long and special')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'El número uno',html:lines(['Con tres o más cosas, decimos cuál es <b>la número uno</b>: <span class="k">el más</span>, <span class="k">la más</span>.'])+
     tarjetasUno([{id:'MP-08',em:'🏙️',w:'Es el edificio <b>más alto</b> de la ciudad.',tr:'el número uno'},{id:'MP-09',em:'🧳',w:'Yoel tiene la maleta <b>más grande</b>.',tr:'la número uno'}]),
     rec:'el, la <b>más</b>… <b>de</b>…'}),
   ()=>({t:'Comparar dos o elegir uno',html:tarjetasUno([{id:'C-07',em:'📏',w:'Joe es <b>más alto que</b> Yoel.',tr:'dos: comparativo → taller than'},{id:'MP-08',em:'🏙️',w:'Es <b>el más alto</b>.',tr:'entre todos: superlativo → the tallest'}])+
     neuro('en español la diferencia es solo «<b>el</b> más». En inglés cambia el final: <b>-er</b> o <b>-est</b>.'),
     rec:'dos → <b>-er than</b> · todos → <b>the -est</b>',res:['más… que','el más… de']})],
  [()=>({t:'Palabras cortas',html:formula([{t:'<em>the</em>'},'+',{t:'tall<em>est</em>',res:1}])+
     tarjetasUno([{id:'GIF-MP-02',em:'🏙️',w:'This is <b>the tallest</b> building in the city.',tr:'Es el edificio más alto de la ciudad.',say:'This is the tallest building in the city.'},{id:'MP-09',em:'🧳',w:'Yoel has <b>the biggest</b> suitcase.',tr:'Yoel tiene la maleta más grande.',say:'Yoel has the biggest suitcase.'},{id:'DP-05',em:'👧',w:'Lillibella is <b>the youngest</b> in the group.',tr:'Lillibella es la más joven del grupo.',say:'Lillibella is the youngest in the group.'}]),
     rec:'<b>the</b> + corta + <b>-est</b>'}),
   ()=>({t:'Cómo se escribe',html:lines(['Las mismas reglas que con <b>-er</b>.'])+
     `<div class="ctx"><table><tr><th></th><th>-er</th><th>-est</th></tr><tr><td>tall</td><td>taller</td><td>the tall<b class="mk">est</b> ${SAY('tall, taller, the tallest')}</td></tr><tr><td>nice</td><td>nicer</td><td>the nice<b class="mk">st</b> ${SAY('nice, nicer, the nicest')}</td></tr><tr><td>big</td><td>bigger</td><td>the bi<b class="mk">gg</b>est ${SAY('big, bigger, the biggest')}</td></tr><tr><td>happy</td><td>happier</td><td>the happ<b class="mk">i</b>est ${SAY('happy, happier, the happiest')}</td></tr></table></div>`+
     ojo('no olvides <b>the</b>: <span class="no">He is tallest.</span> → He is <b>the</b> tallest.'),
     rec:'tallest · nicest · biggest · happiest',res:['the + -est','biggest','happiest']})],
  [()=>({t:'Palabras largas: the most',html:formula([{t:'<em>the most</em>',s:'el más'},'+',{t:'expensive'}])+
     tarjetasUno([{id:'C-05',em:'🏨',w:'It’s <b>the most expensive</b> hotel.',tr:'Es el hotel más caro.',say:"It's the most expensive hotel."},{em:'🌄',w:'It’s <b>the most beautiful</b> place in Peru.',tr:'Es el lugar más bonito del Perú.',say:"It's the most beautiful place in Peru."}])+
     lines(['<b>more</b> compara dos. <b>the most</b> es el número uno.']),
     rec:'more expensive than → <b>the most</b> expensive'}),
   ()=>({t:'the best y the worst',html:tarjetasUno([{id:'MP-10',em:'🏅',w:'This is <b>the best</b> restaurant in town.',tr:'Es el mejor restaurante de la ciudad.',say:'This is the best restaurant in town.'},{id:'MP-11',em:'🏚️',w:'This is <b>the worst</b> hotel in town.',tr:'Es el peor hotel de la ciudad.',say:'This is the worst hotel in town.'}])+
     `<div class="ctx"><table><tr><td>good</td><td>better</td><td><b class="mk">the best</b> ${SAY('good, better, the best')}</td></tr><tr><td>bad</td><td>worse</td><td><b class="mk">the worst</b> ${SAY('bad, worse, the worst')}</td></tr></table></div>`,
     rec:'good → better → <b>the best</b> · bad → worse → <b>the worst</b>',res:['the most…','the best','the worst']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · «de» la ciudad','«el más alto <b>de</b> la ciudad»','de','the tallest <b>in</b> the city','in, no «of»','the tallest in the city')+vsRow('2 · El orden','«el hotel <b>más caro</b>»','después','the <b>most expensive</b> hotel','antes','the most expensive hotel')+vsRow('3 · El mejor','«el <b>mejor</b>»','sin «más»','the <b>best</b>','nunca «the most best»','the best')+
     ojo('<span class="no">the tallest of the city</span> → the tallest <b>in</b> the city.'),
     rec:'lugares y grupos → <b>in</b>'})],
  [()=>({t:'Recomendar',html:dlg([{id:'joe',en:'What’s <b>the best</b> restaurant in Tingo María?',es:'¿Cuál es el mejor restaurante de Tingo María?'},{id:'ariela',me:1,en:'I like the one next to the river. It isn’t <b>the cheapest</b>, but the food is great!',es:'Me gusta el que está al lado del río. No es el más barato, ¡pero la comida es buenísima!'}]),
     rec:'What’s <b>the best</b>…? pide recomendación'}),
   ()=>({t:'Elegir entre tres',html:tableCtx('🏨 Tres hoteles',['','Sol','Río','Selva'],[['S/ noche','60','180','110'],['Al centro','1 km','5 km','3 km'],['⭐','3','5','4']])+
     ex('Hostal Sol is <b>the cheapest</b> and <b>the closest</b>.','Sol es el más barato y el más cercano.')+ex('Hotel Río is <b>the most expensive</b>, but <b>the best</b>.','Río es el más caro, pero el mejor.'),
     rec:'Con <b>tres o más</b>: superlativo.',res:['recomendar','elegir']})]
 ],
 stepQ:[[],
  [Q1('est',{ctx:fig('MP-08','🏙️'),s:'This is the ___ building in the city.'},op('tallest',['taller','<b>taller</b> compara dos. Aquí hay tres: <b>tallest</b>.'],['most tall','<b>tall</b> es corta: tall<b>est</b>.']),'el más alto → the <b>tallest</b>.',{tr:'Es el edificio más alto de la ciudad.'}),
   Q1('est',{ctx:fig('MP-09','🧳'),s:'Yoel has the ___ suitcase.'},op('biggest',['bigest','La g se duplica: bi<b>gg</b>est.'],['bigger','Hay tres maletas: bigg<b>est</b>.']),'big → the bi<b>gg</b>est.',{tr:'Yoel tiene la maleta más grande.'}),
   Q1('the',{ctx:fig('DP-05','👧'),s:'Lillibella is ___ in the group.'},op('the youngest',['youngest','Falta <b>the</b>.'],['younger','Son seis personas: <b>the youngest</b>.']),'<b>the</b> + young<b>est</b>.',{tr:'Lillibella es la más joven del grupo.'})],
  [Q1('most',{s:'This is ___ city in the country.'},op('the most beautiful',['the beautifulest','<b>beautiful</b> es larga: the <b>most</b>.'],['the more beautiful','<b>more</b> compara dos: the <b>most</b>.']),'larga → <b>the most</b>.',{tr:'Es la ciudad más bonita del país.'}),
   Q1('best',{ctx:fig('MP-10','🏅'),s:'This is ___ restaurant in town.'},op('the best',['the goodest','good es especial: <b>the best</b>.'],['the better','<b>better</b> compara dos.']),'good → <b>the best</b>.',{tr:'Es el mejor restaurante de la ciudad.'}),
   Q1('best',{ctx:fig('MP-11','🏚️'),q:F('¿Qué dices de este hotel?')},op('It’s the worst hotel in town.',['It’s the best hotel in town.','Tiene ventanas rotas y telarañas.'],['It’s the baddest hotel in town.','bad es especial: <b>the worst</b>.']),'bad → <b>the worst</b>.')],
  [Q1('in',hoy('¿Cómo se dice «el más alto de la clase»?'),op('the tallest in the class',['the tallest of the class','Con lugares y grupos: <b>in</b>.'],['the more tall in the class','tall es corta: the tall<b>est</b>.']),'the tallest <b>in</b>…'),
   Q1('most',hoy('¿Cómo se dice «el libro más interesante»?'),op('the most interesting book',['the book most interesting','La cualidad va <b>antes</b>.'],['the interestingest book','larga → the <b>most</b>.']),'the most interesting <b>book</b>.'),
   Q1('two',hoy('Tienes dos primos. ¿Quién es más alto?'),op('Luis is taller than Marco.',['Luis is the tallest than Marco.','Con dos: tall<b>er than</b>.'],['Luis is tallest Marco.','Con dos: tall<b>er than</b>.']),'dos → <b>-er than</b>.')],
  [Q1('real',{ctx:()=>tableCtx('🏨 Tres hoteles',['','Sol','Río','Selva'],[['S/ noche','60','180','110'],['Al centro','1 km','5 km','3 km']]),q:F('Quieres gastar lo menos posible. ¿Qué hotel eliges?')},op('Sol: it’s the cheapest.',['Selva: it’s the cheapest.','Sol cuesta S/ 60, menos que S/ 110.'],['Río: it’s the most expensive.','El más caro no te sirve para gastar poco.']),'S/ 60 → <b>the cheapest</b>.'),
   {type:'chips',tag:'in',q:F('Arma la pregunta: «¿Cuál es el mejor hotel de la ciudad?»'),chunks:['What’s','the best','hotel','in','town'],ans:'What’s the best hotel in town',punct:'?',why:F('What’s <b>the best</b>… <b>in</b> town?')},
   Q1('best',oye('This is the worst hotel in town.'),opi(['MP-11','Hotel viejo'],['C-05','Hotel de lujo','Escuchaste <b>the worst</b> = el peor.']),'<b>the worst</b> = el peor.')]
 ],
 test:[
  G1('est',{s:'December is ___ month of the year for our shop.'},op('the busiest',['the busyest','La y cambia a i: bus<b>i</b>est.'],['the most busy','busy termina en y: the bus<b>iest</b>.']),'busy → <b>the busiest</b>.',{tr:'Diciembre es el mes más movido del año para nuestra tienda.'}),
  G1('most',{s:'It’s ___ phone in the shop: S/ 5,000!'},op('the most expensive',['the expensivest','larga → the <b>most</b>.'],['more expensive','Es el número uno: <b>the most</b>.']),'larga → <b>the most</b>.',{tr:'¡Es el celular más caro de la tienda: S/ 5,000!'}),
  G1('best',{s:'Sunday is ___ day of the week!'},op('the best',['the most good','good → <b>the best</b>.'],['best','Falta <b>the</b>.']),'good → <b>the best</b>.',{tr:'¡El domingo es el mejor día de la semana!'}),
  G1('two',{s:'The bus is ___ the taxi.'},op('cheaper than',['the cheapest','Solo hay dos: cheap<b>er than</b>.'],['cheapest than','<b>than</b> va con -er.']),'dos → <b>-er than</b>.',{tr:'El bus es más barato que el taxi.'}),
  G1('in',{s:'Who is the oldest person ___ your family?'},op('in',['of','Con grupos y lugares: <b>in</b>.'],['than','<b>than</b> compara dos.']),'the oldest <b>in</b>…',{tr:'¿Quién es la persona mayor de tu familia?'}),
  G1('the',hoy('Elige la oración correcta.'),op('He is the fastest runner.',['He is fastest runner.','Falta <b>the</b>.'],['He is the most fast runner.','fast es corta: the fast<b>est</b>.']),'<b>the</b> fast<b>est</b>.'),
  R1('real',{ctx:()=>tableCtx('🚌 A Lima',['','Bus','Avión','Auto'],[['Precio','S/ 80','S/ 350','S/ 200'],['Horas','12','1','10']]),q:F('Tienes una emergencia y poco tiempo. ¿Qué dices?')},op('The plane is the fastest.',['The bus is the fastest.','El bus demora 12 horas.'],['The car is the cheapest.','El más barato es el bus, y tú buscas rapidez.']),'1 hora → <b>the fastest</b>.'),
  R1('real',{ctx:()=>chatCtx('Mensaje de Joe',[{id:'joe',en:'Hotel Selva isn’t the cheapest, but it’s the best.',es:'El Hotel Selva no es el más barato, pero es el mejor.'}]),q:F('¿Qué te está diciendo?')},op('Hay hoteles más baratos, pero este es mejor',['Es el más barato','Dice <b>isn’t the cheapest</b>.'],['Es malo y caro','Dice <b>it’s the best</b> = es el mejor.']),'<b>isn’t the cheapest… the best</b>.'),
  R1('best',{ctx:()=>noteCtx('⭐ Opiniones','Café Luna ⭐⭐⭐⭐⭐<br>Café Centro ⭐⭐⭐<br>Café Río ⭐'),q:F('Según las opiniones, ¿qué es verdad?')},op('Café Luna is the best.',['Café Centro is the worst.','La peor nota es de Café Río.'],['Café Río is the best.','Café Río tiene una sola estrella.']),'5 estrellas → <b>the best</b>.'),
  R1('est',oye('Yoel has the biggest suitcase.','Escucha. ¿Quién tiene la maleta más grande?'),opi(['yoel','Yoel'],['lillibella','Lillibella','Escuchaste <b>Yoel has the biggest</b>.']),'<b>Yoel</b> has the biggest suitcase.')
 ],
 tags:{est:[F('cortas: the -est'),1],the:[F('no olvidar the'),1],most:[F('largas: the most'),2],best:[F('the best · the worst'),2],in:[F('the tallest in…'),3],two:[F('¿dos o más de dos?'),3],real:[F('elegir entre tres'),4]},
 matome:()=>formula([{t:'<em>the</em>'},'+',{t:'corta + <em>est</em>'}])+formula([{t:'<em>the most</em>'},'+',{t:'larga'}])+tarjetas([{id:'MP-08',em:'🏙️',w:'<b>the tallest</b>',tr:'el más alto',say:'the tallest'},{id:'C-05',em:'🏨',w:'<b>the most</b> expensive',tr:'el más caro',say:'the most expensive'},{id:'MP-10',em:'🏅',w:'<b>the best</b>',tr:'el mejor',say:'the best'},{id:'MP-11',em:'🏚️',w:'<b>the worst</b>',tr:'el peor',say:'the worst'}])+ojo('<span class="no">the tallest of the city</span> → <b>in</b> the city.')+enRes('dos → -er than','todos → the -est')+neuro('¿cuál es <b>the best</b> lugar de tu ciudad? Cuéntaselo a alguien.')
};
LEVELS.objp={key:'objp',spot:true,label:'A1 · 🗺️ Places · ★ Spotlight',topic:'Me, him, her, them',pass:75,rate:0.85,
 steps:[{name:F('Pronombres después del verbo','Pronouns after the verb')}],
 slides:[
  [()=>({t:'Quién recibe la acción',html:lines(['Ya conoces I, he, she: <b>hacen</b> la acción.','Ahora, los que la <b>reciben</b>. Van <b>después</b> del verbo.'])+
     tarjetasUno([{id:'MP-13',em:'🤝',w:'Giuliana is helping <b>him</b>.',tr:'Giuliana lo está ayudando. (a Yoel)',say:'Giuliana is helping him.'},{id:'EX-09',em:'🐱',w:'This is Lillibella’s cat. She loves <b>it</b>.',tr:'Ella lo ama. (al gato)',say:"This is Lillibella's cat. She loves it."}]),
     rec:'antes del verbo: <b>he</b> · después: <b>him</b>'}),
   ()=>({t:'Las parejas',html:`<div class="ctx"><table><tr><th>hace</th><th>recibe</th><th></th></tr>${[['I','me','me, a mí'],['you','you','te, a ti'],['he','him','lo, le, a él'],['she','her','la, le, a ella'],['it','it','lo, la (cosa)'],['we','us','nos'],['they','them','los, las, les']].map(r=>`<tr><td>${r[0]}</td><td><b class="mk">${r[1]}</b> ${SAY(r[1])}</td><td>${r[2]}</td></tr>`).join('')}</table></div>`+
     neuro('you e it no cambian. ¡Solo hay <b>cinco</b> nuevas!'),
     rec:'me · him · her · us · them'}),
   ()=>({t:'Siempre después',html:vsRow('','«Joe <b>les</b> muestra el mapa.»','antes del verbo','Joe is showing <b>them</b> the map.','después','Joe is showing them the map.')+`<div class="fig1">${stk('MP-12','🗺️')}</div>`+
     ex('Look at Adelaida. Say hello <b>to her</b>!','Mira a Adelaida. ¡Salúdala!')+
     ojo('<span class="no">I him see</span> → I see <b>him</b>. También después de to, for, with: <b>with me</b>.'),
     rec:'verbo + <b>him</b> · to, for, with + <b>him</b>',res:['me','him · her','us · them']})]
 ],
 stepQ:[[]],
 test:[
  G1('pair',{ctx:fig('MP-13','🤝'),s:'Yoel is on the floor. Giuliana is helping ___.'},op('him',['he','Después del verbo: <b>him</b>.'],['her','Yoel es él: <b>him</b>.']),'Yoel → <b>him</b>.',{tr:'Yoel está en el suelo. Giuliana lo está ayudando.'}),
  G1('pair',{ctx:fig('MP-12','🗺️'),s:'Yoel and Lillibella are lost. Joe is showing ___ the map.'},op('them',['they','Después del verbo: <b>them</b>.'],['him','Son dos: <b>them</b>.']),'dos personas → <b>them</b>.',{tr:'Yoel y Lillibella están perdidos. Joe les muestra el mapa.'}),
  G1('pair',{ctx:fig('EX-09','🐱'),s:'This is my cat. I love ___!'},op('it',['them','Es un solo gato: <b>it</b>.'],['its','<b>its</b> es «su». Aquí: <b>it</b>.']),'un animal → <b>it</b>.',{tr:'Este es mi gato. ¡Lo amo!'}),
  G1('order',hoy('¿Cómo se dice «La veo»?'),op('I see her.',['I her see.','En inglés va <b>después</b> del verbo.'],['I see she.','Después del verbo: <b>her</b>.']),'see + <b>her</b>.'),
  G1('order',{s:'Can you come with ___?'},op('me',['I','Después de with: <b>me</b>.'],['my','<b>my</b> necesita una cosa: my book.']),'with + <b>me</b>.',{tr:'¿Puedes venir conmigo?'}),
  G1('pair',{s:'We don’t understand. Please help ___.'},op('us',['we','Después del verbo: <b>us</b>.'],['our','<b>our</b> es «nuestro».']),'we → <b>us</b>.',{tr:'No entendemos. Por favor, ayúdenos.'}),
  R1('who',{ctx:()=>chatCtx('Mensaje de Adelaida',[{id:'adelaida',en:'Ariela is in the office. Please give her the books.',es:'Ariela está en la oficina. Por favor, dale los libros.'}]),q:F('¿A quién le das los libros?')},op('A Ariela',['A Adelaida','<b>her</b> habla de Ariela. Adelaida diría <b>me</b>.'],['A los alumnos','Eso sería <b>them</b>.']),'<b>her</b> = a Ariela.'),
  R1('who',{ctx:()=>noteCtx('📝 Nota','Joe called. Call him at 5:00. Don’t call Giuliana.'),q:F('¿A quién llamas a las 5?')},op('A Joe',['A Giuliana','Dice <b>Don’t call Giuliana</b>.'],['A los dos','<b>him</b> es solo una persona: Joe.']),'<b>him</b> = a Joe.')
 ],
 tags:{pair:[F('he → him, they → them'),0],order:[F('después del verbo'),0],who:[F('a quién se refiere'),0]},
 matome:()=>tarjetas([{em:'🙋',w:'I → <b>me</b>',say:'me'},{id:'MP-13',em:'🤝',w:'he → <b>him</b>',say:'him'},{id:'ID-02',em:'👋',w:'she → <b>her</b>',say:'her'},{em:'👥',w:'we → <b>us</b>',say:'us'},{id:'MP-12',em:'🗺️',w:'they → <b>them</b>',say:'them'},{id:'EX-09',em:'🐱',w:'it → <b>it</b>',say:'it'}])+ojo('<span class="no">I him see</span> → I see <b>him</b>.')+enRes('verbo + him','with me')+neuro('piensa en tu mejor amigo: <b>I call him</b> o <b>I call her</b> every day.')
};

