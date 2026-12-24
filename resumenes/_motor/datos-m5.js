/* A1 · m5 */
LEVELS.going={key:'going',label:'A1 · 📅 Plans',topic:'Going to: plans',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('be + going to')},{name:F('No y preguntas','No and questions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Voy a…',html:lines(['Para un plan decimos <span class="k">ir a</span> + verbo.'])+
     tarjetas([{id:'IN-01',em:'🧳',w:'<b>Va a</b> viajar mañana.'},{id:'IN-02',em:'🖌️',w:'<b>Van a</b> pintar la pared.'}]),
     rec:'voy a, vas a, va a, vamos a, van a + <b>verbo</b>'}),
   ()=>({t:'El inglés hace lo mismo',html:formula([{t:'<em>va a</em> viajar'},'→',{t:'is <em>going to</em> travel',res:1}])+
     neuro('¡igual que en español! <b>going</b> = yendo, <b>to</b> = a. Solo recuerda poner <b>am, is, are</b>.'),
     rec:'ir a = <b>be going to</b>',res:['plan','ya lo decidí']})],
  [()=>({t:'Tres piezas',html:formula([{t:'Ariela'},'+',{t:'<em>is</em>'},'+',{t:'<em>going to</em>'},'+',{t:'travel'}])+
     tarjetasUno([{id:'GIF-IN-01',em:'🧳',w:'Ariela <b>is going to</b> travel tomorrow.',tr:'Ariela va a viajar mañana.',say:'Ariela is going to travel tomorrow.'},{id:'IN-02',em:'🖌️',w:'They <b>are going to</b> paint the wall.',tr:'Van a pintar la pared.',say:'They are going to paint the wall.'},{id:'PL-01',em:'🥋',w:'Giuliana <b>is going to</b> compete in Lima.',tr:'Giuliana va a competir en Lima.',say:'Giuliana is going to compete in Lima.'}]),
     rec:'<b>am, is, are</b> + going to + verbo <b>solo</b>'}),
   ()=>({t:'Cuándo: palabras de futuro',html:tarjetas([{em:'🌅',w:'<b>tomorrow</b>',tr:'mañana',say:'tomorrow'},{em:'🌙',w:'<b>tonight</b>',tr:'esta noche',say:'tonight'},{em:'🗓️',w:'<b>next</b> week',tr:'la próxima semana',say:'next week'},{em:'⏳',w:'<b>in</b> two days',tr:'en dos días',say:'in two days'}])+
     ex('I’m <b>going to</b> study <b>tonight</b>.','Voy a estudiar esta noche.')+ojo('<b>next</b> va sin the: <span class="no">the next week</span> → <b>next week</b>.')+
     neuro('al hablar rápido oirás <b>gonna</b>: «I’m gonna study». Es going to. Escríbelo completo.'),
     rec:'last week ← hoy → <b>next week</b>',res:['is going to','tomorrow','next week']})],
  [()=>({t:'No voy a…',html:formula([{t:'I<em>’m not</em>'},'+',{t:'going to'},'+',{t:'cook'}])+
     ex('I<b>’m not going to</b> cook tonight.','No voy a cocinar esta noche.')+ex('He <b>isn’t going to</b> come.','No va a venir.')+ex('They <b>aren’t going to</b> buy the house.','No van a comprar la casa.'),
     rec:'el <b>not</b> va con am, is, are'}),
   ()=>({t:'¿Vas a…?',html:dlg([{id:'yoel',en:'<b>Are</b> you <b>going to</b> travel this weekend?',es:'¿Vas a viajar este fin de semana?'},{id:'ariela',me:1,en:'Yes, I <b>am</b>!',es:'¡Sí!'},{id:'yoel',en:'<b>What are</b> you <b>going to</b> do there?',es:'¿Qué vas a hacer allá?'},{id:'ariela',me:1,en:'I’m <b>going to</b> visit my family.',es:'Voy a visitar a mi familia.'}]),
     rec:'<b>Are</b> you going to…? → Yes, I <b>am</b>.',res:['I’m not going to','Are you going to…?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Falta be','«<b>Voy a</b> comer.»','ir a','I<b>’m</b> going to eat.','con am',"I'm going to eat.")+vsRow('2 · Mañana','«Mañana <b>viajo</b>.»','presente','I<b>’m going to travel</b> tomorrow.','no «I travel»',"I'm going to travel tomorrow.")+vsRow('3 · Ir a ir','«Voy a <b>ir</b> al cine.»','','I’m going to <b>go</b> to the cinema.','going to go: ¡correcto!',"I'm going to go to the cinema.")+
     ojo('<span class="no">I going to eat.</span> → I<b>’m</b> going to eat.'),
     rec:'Nunca olvides <b>am, is, are</b>.'})],
  [()=>({t:'Lo que se ve venir',html:lines(['También sirve cuando hay una <b>señal</b> de lo que va a pasar.'])+
     tarjetasUno([{em:'☁️',w:'Look at the clouds! It’s <b>going to</b> rain.',tr:'¡Mira las nubes! Va a llover.',say:"Look at the clouds! It's going to rain."},{em:'⏰',w:'It’s 8:55! We’re <b>going to</b> be late.',tr:'¡Son las 8:55! Vamos a llegar tarde.',say:"It's eight fifty-five! We're going to be late."}]),
     rec:'plan decidido · <b>señal</b> clara'}),
   ()=>({t:'Planes de fin de semana',html:noteCtx('📅 Yoel · Saturday','9:00 play soccer<br>1:00 have lunch with grandma<br>4:00 study English')+
     ex('On Saturday, Yoel <b>is going to</b> play soccer.','El sábado, Yoel va a jugar fútbol.')+ex('Then he<b>’s going to</b> have lunch with his grandmother.','Luego va a almorzar con su abuela.'),
     rec:'<b>First… Then… After that</b>…',res:['planes','señales']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('IN-01','🧳'),s:'Ariela ___ travel tomorrow.'},op('is going to',['going to','Falta <b>is</b>.'],['is going','Falta <b>to</b>.']),'<b>is going to</b> + verbo.',{tr:'Ariela va a viajar mañana.'}),
   Q1('form',{ctx:fig('IN-02','🖌️'),s:'They are going to ___ the wall.'},op('paint',['painting','Después de to, verbo solo.'],['paints','Después de to, verbo solo.']),'going to + <b>paint</b>.',{tr:'Van a pintar la pared.'}),
   Q1('when',hoy('«la próxima semana» es…'),op('next week',['the next week','Sin <b>the</b>.'],['last week','<b>last week</b> es la semana pasada.']),'próxima → <b>next</b> week.')],
  [Q1('neg',{s:'I ___ cook tonight. I’m tired.'},op('’m not going to',['don’t going to','Con going: I<b>’m not</b>.'],['not going to','Falta <b>am</b>.']),'I<b>’m not</b> going to.',{tr:'No voy a cocinar esta noche. Estoy cansado.'}),
   Q1('ask',{q:F('Are you going to study tonight?')},op('Yes, I am.',['Yes, I do.','Preguntan con <b>Are</b>: Yes, I <b>am</b>.'],['Yes, I going.','La respuesta corta es Yes, I <b>am</b>.']),'Are you…? → Yes, I <b>am</b>.',{tr:'¿Vas a estudiar esta noche?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Qué vas a hacer?»'),chunks:['What','are','you','going to','do'],ans:'What are you going to do',punct:'?',why:F('What + <b>are you going to</b> + do?')}],
  [Q1('trap',hoy('¿Cómo se dice «Voy a llamar a Joe»?'),op('I’m going to call Joe.',['I go to call Joe.','Un plan: I<b>’m going to</b>.'],['I going to call Joe.','Falta <b>am</b>.']),'I<b>’m going to</b> call.'),
   Q1('trap',{s:'Tomorrow I ___ a cake.'},op('’m going to make',['make','En español «mañana hago» vale; en inglés usa <b>going to</b>.'],['made','<b>made</b> es pasado.']),'plan → <b>going to</b>.',{tr:'Mañana hago una torta.'}),
   Q1('trap',hoy('¿Es correcta «I’m going to go to Lima»?'),op('Sí: voy a ir a Lima',['No, repite «go»','Es correcta: going to (voy a) + <b>go</b> (ir).']),'going to + <b>go</b> → correcta.')],
  [Q1('sign',{q:F('Ves nubes negras. ¿Qué dices?')},op('It’s going to rain.',['It rains every day.','Hablas de lo que va a pasar ahora.'],['It rained.','Todavía no llueve.']),'señal clara → <b>going to</b>.'),
   Q1('sign',{ctx:fig('PL-01','🥋'),q:F('Giuliana prepara su maletín de karate. ¿Qué va a pasar?')},op('She’s going to compete.',['She competed yesterday.','Se está preparando: es futuro.'],['She’s going to sleep.','Lleva su cinturón, no una almohada.']),'She<b>’s going to</b> compete.'),
   Q1('form',oye('They are going to paint the wall.'),opi(['IN-02','Pintar la pared'],['IN-11','Ir al río','Escuchaste <b>paint the wall</b> = pintar la pared.']),'<b>paint the wall</b>.')]
 ],
 test:[
  G1('form',{s:'We ___ visit my uncle next Sunday.'},op('are going to',['going to','Falta <b>are</b>.'],['are go to','Es <b>going</b> to.']),'we <b>are going to</b>.',{tr:'Vamos a visitar a mi tío el próximo domingo.'}),
  G1('form',{s:'She’s going to ___ a new phone.'},op('buy',['buys','Verbo solo.'],['bought','Es futuro: verbo solo.']),'going to + <b>buy</b>.',{tr:'Va a comprar un celular nuevo.'}),
  G1('neg',{s:'He ___ going to come. He’s sick.'},op('isn’t',['doesn’t','Con going: <b>isn’t</b>.'],['not','Falta is: is<b>n’t</b>.']),'he <b>isn’t</b> going to.',{tr:'No va a venir. Está enfermo.'}),
  G1('ask',{s:'___ you going to watch the game?'},op('Are',['Do','Con going: <b>Are</b>.'],['Did','Es futuro: <b>Are</b> you going to.']),'<b>Are</b> you going to…?',{tr:'¿Vas a ver el partido?'}),
  G1('when',{s:'I’m going to start ___.'},op('next month',['last month','<b>last</b> es pasado.'],['a month ago','<b>ago</b> es pasado.']),'futuro → <b>next</b> month.',{tr:'Voy a empezar el próximo mes.'}),
  G1('trap',hoy('Elige la oración correcta.'),op('I’m going to help you.',['I going to help you.','Falta <b>am</b>.'],['I’m going help you.','Falta <b>to</b>.']),'I<b>’m going to</b> help.'),
  R1('when',{ctx:()=>chatCtx('Mensaje de Joe',[{id:'joe',en:'I’m not going to teach on Friday. I’m going to travel. Ariela is going to teach the class.',es:'No voy a enseñar el viernes. Voy a viajar. Ariela va a dar la clase.'}]),q:F('¿Hay clase el viernes?')},op('Sí, con Ariela',['No hay clase','<b>Ariela is going to teach</b> = Ariela va a enseñar.'],['Sí, con Joe','Joe va a viajar.']),'<b>Ariela is going to teach</b>.'),
  R1('sign',{ctx:()=>noteCtx('⏰ Situación','El bus sale a las 7:00. Son las 6:58 y todavía estás en tu casa.'),q:F('¿Qué dices?')},op('I’m going to miss the bus!',['I missed the bus!','Todavía no sale: es futuro.'],['I’m going to take a shower.','¡No hay tiempo!']),'señal clara → <b>going to miss</b>.'),
  R1('form',{ctx:()=>noteCtx('📅 Agenda de Adelaida · mañana','8:00 bank<br>10:00 meeting with the parents<br>3:00 dentist'),q:F('¿Qué oración es correcta?')},op('She’s going to see the dentist at three.',['She’s going to go to the bank at three.','El banco es a las 8:00.'],['She going to see the dentist at three.','Falta <b>is</b>.']),'3:00 → <b>dentist</b>.'),
  R1('neg',oye('Ariela is going to travel tomorrow.'),opi(['IN-01','Va a viajar'],['VD-06','Trabaja en casa','Escuchaste <b>travel tomorrow</b> = viajar mañana.']),'<b>going to travel</b>.')
 ],
 tags:{form:[F('is going to + verbo'),1],when:[F('tomorrow, next week'),1],neg:[F('isn’t going to'),2],ask:[F('Are you going to…?'),2],trap:[F('no olvidar am, is, are'),3],sign:[F('señales: It’s going to rain'),4]},
 matome:()=>formula([{t:'Ariela'},'+',{t:'<em>is going to</em>'},'+',{t:'travel'}])+tarjetasUno([{id:'IN-01',em:'🧳',w:'Ariela <b>is going to</b> travel.',tr:'plan',say:'Ariela is going to travel tomorrow.'},{id:'IN-02',em:'🖌️',w:'<b>Are</b> they <b>going to</b> paint? — Yes, they <b>are</b>.',tr:'pregunta',say:'Are they going to paint? Yes, they are.'},{em:'☁️',w:'It<b>’s going to</b> rain.',tr:'señal clara',say:"It's going to rain."}])+ojo('<span class="no">I going to eat</span> → I<b>’m</b> going to eat.')+enRes('voy a = I’m going to','next week','tonight')+neuro('di 3 planes para este fin de semana: <b>I’m going to</b>…')
};
LEVELS.will={key:'will',label:'A1 · 📅 Plans',topic:'Will: offers and promises',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('will + verbo','will + verb')},{name:F('Decidir, ofrecer, prometer','Decide, offer, promise')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Lo decido ahora',html:lines(['Suena el teléfono. Dices: «Yo <b>contesto</b>».','No era un plan: lo decidiste <b>en ese momento</b>.'])+`<div class="fig1">${stk('IN-03','☎️')}</div>`+`<div class="sps">Yo contesto. · Yo te ayudo. · Te llamo luego.</div>`,
     rec:'español: usamos el <b>presente</b>'}),
   ()=>({t:'El inglés usa will',html:formula([{t:'Yo contesto.'},'→',{t:'I<em>’ll</em> answer it.',res:1}])+
     neuro('<b>will</b> es la palabra para decir «yo me encargo» en el momento. ¡Muy útil y amable!'),
     rec:'decisión del momento → <b>I’ll</b>…',res:['lo decido ahora','I’ll…']})],
  [()=>({t:'will nunca cambia',html:formula([{t:'I · you · she · they'},'+',{t:'<em>will</em>'},'+',{t:'help'}])+formula([{t:'I will'},'=',{t:'I<em>’ll</em>',res:1}])+
     tarjetasUno([{id:'IN-04',em:'📦',w:'I<b>’ll help</b> you.',tr:'Yo te ayudo.',say:"I'll help you."},{id:'IN-03',em:'☎️',w:'The phone is ringing. — I<b>’ll answer</b> it.',tr:'Está sonando el teléfono. — Yo contesto.',say:"The phone is ringing. I'll answer it."}])+
     ojo('como can y should: <b>sin s, sin to</b>. <span class="no">She wills to help</span> → She will <b>help</b>.'),
     rec:'will + verbo <b>solo</b>'}),
   ()=>({t:'won’t y preguntas',html:formula([{t:'will + not'},'=',{t:'<em>won’t</em>',res:1}])+
     ex('I <b>won’t</b> forget.','No me voy a olvidar.')+ex('<b>Will</b> you help me? — Yes, I <b>will</b>.','¿Me ayudas? — Sí.')+
     tarjetasUno([{em:'🔉',w:'I’ll',tr:'suena «áil»',say:"I'll"},{em:'🔉',w:'won’t',tr:'suena «uóunt»',say:"won't"}]),
     rec:'no → <b>won’t</b> · ¿? → <b>Will you</b>…?',res:['I’ll','won’t','Will you…?']})],
  [()=>({t:'Tres usos',html:tarjetasUno([{id:'IN-03',em:'☎️',w:'<b>Decidir:</b> I<b>’ll</b> answer it.',tr:'lo decido ahora',say:"I'll answer it."},{id:'PL-03',em:'💧',w:'<b>Ofrecer:</b> I<b>’ll</b> get you some water.',tr:'Te traigo agua.',say:"I'll get you some water."},{id:'IN-05',em:'🤞',w:'<b>Prometer:</b> I<b>’ll</b> call you tonight. I promise.',tr:'Te llamo esta noche. Lo prometo.',say:"I'll call you tonight. I promise."}]),
     rec:'decidir · ofrecer · prometer'}),
   ()=>({t:'Escucha y reacciona',html:dlg([{id:'lillibella',en:'I’m thirsty.',es:'Tengo sed.'},{id:'ariela',me:1,en:'I<b>’ll</b> get you some water.',es:'Te traigo agua.'},{id:'joe',en:'It’s hot in here.',es:'Hace calor aquí.'},{id:'yoel',me:1,en:'I<b>’ll</b> open the window.',es:'Abro la ventana.'}])+
     neuro('alguien tiene un problema → tú respondes con <b>I’ll</b>… y una solución.'),
     rec:'problema → <b>I’ll</b> + solución',res:['I’ll get…','I promise']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Presente','«Yo te <b>ayudo</b>.»','presente','I<b>’ll</b> help you.','no «I help you»',"I'll help you.")+vsRow('2 · Tener sed','«<b>Tengo</b> sed.»','tener','I<b>’m</b> thirsty.','con be',"I'm thirsty.")+vsRow('3 · Plan','«<b>Voy a</b> viajar.»','ya decidido','I<b>’m going to</b> travel.','no will',"I'm going to travel.")+
     ojo('Suena la puerta: <span class="no">I open it.</span> → I<b>’ll</b> open it.'),
     rec:'ya decidido → going to · decido ahora → <b>will</b>'})],
  [()=>({t:'¿will o going to?',html:dosVs('Decido ahora','There’s no milk? I<b>’ll buy</b> some.','no lo sabía','Ya decidido','I know. I<b>’m going to</b> buy some.','era mi plan',"There's no milk? I'll buy some.","I know. I'm going to buy some.")+
     neuro('pregúntate: ¿lo pensé <b>antes</b> de hablar? Sí → going to. No → will.'),
     rec:'antes → <b>going to</b> · ahora → <b>will</b>'}),
   ()=>({t:'En el restaurante',html:dlg([{em:'🤵',en:'What would you like?',es:'¿Qué desea?'},{id:'joe',me:1,en:'I<b>’ll have</b> the chicken, please.',es:'Voy a pedir el pollo, por favor.'},{em:'🤵',en:'I<b>’ll be</b> right back.',es:'Ya regreso.'}]),
     rec:'para pedir: <b>I’ll have</b> the…',res:['I’ll have…','I’ll be right back']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('IN-04','📦'),s:'Those boxes are heavy! I___ you.'},op('’ll help',['’ll to help','Sin <b>to</b>.'],['’ll helping','Verbo solo.']),'will + <b>help</b>.',{tr:'¡Esas cajas pesan! Yo te ayudo.'}),
   Q1('form',{s:'She ___ call you later.'},op('will',['wills','will nunca lleva s.'],['will to','Sin <b>to</b>.']),'she + <b>will</b>.',{tr:'Ella te llamará más tarde.'}),
   Q1('wont',hoy('«No me olvidaré.»'),op('I won’t forget.',['I don’t will forget.','La negación es <b>won’t</b>.'],['I willn’t forget.','Se escribe <b>won’t</b>.']),'will not → <b>won’t</b>.')],
  [Q1('use',{ctx:fig('IN-03','☎️'),q:F('Suena el teléfono. ¿Qué dices?')},op('I’ll answer it.',['I answer it.','Lo decides ahora: <b>I’ll</b>.'],['I answered it.','Todavía no contestas.']),'decisión del momento → <b>I’ll</b>.'),
   Q1('use',{q:F('Tu amiga dice: «I’m cold.» ¿Qué le ofreces?')},op('I’ll close the window.',['I’ll open the window.','Tendría más frío.'],['I close the window every day.','Eso es rutina, no un ofrecimiento.']),'problema → <b>I’ll</b> + solución.'),
   Q1('use',{ctx:fig('IN-05','🤞'),q:F('¿Qué hace Yoel?')},op('Hace una promesa',['Cuenta algo de ayer','<b>I’ll call you</b> es futuro.'],['Da una orden','Dice <b>I promise</b> = lo prometo.']),'<b>I promise</b> → promesa.')],
  [Q1('trap',hoy('¿Cómo se dice «Yo pago»? (lo decides ahora)'),op('I’ll pay.',['I pay.','Decisión del momento: <b>I’ll</b>.'],['I’m pay.','Se dice I<b>’ll</b> pay.']),'I<b>’ll</b> pay.'),
   Q1('gw',{s:'I bought the tickets yesterday. I ___ travel on Monday.'},op('’m going to',['’ll','Ya tienes los pasajes: es un <b>plan</b>.'],['’m','Falta <b>going to</b>.']),'plan → <b>going to</b>.',{tr:'Ayer compré los pasajes. Voy a viajar el lunes.'}),
   Q1('trap',hoy('¿Cómo se dice «Tengo sed»?'),op('I’m thirsty.',['I have thirsty.','Con sed y hambre: <b>be</b>.'],['I’ll thirsty.','Es ahora: I<b>’m</b> thirsty.']),'I<b>’m</b> thirsty.')],
  [Q1('gw',{q:F('—We don’t have any bread. —Really? ¿Qué sigue?')},op('I’ll buy some now.',['I’m going to buy some. It’s my plan.','No lo sabías: lo decides <b>ahora</b>.'],['I bought some.','Entonces sí habría pan.']),'lo acabas de saber → <b>I’ll</b>.'),
   Q1('real',hoy('¿Cómo pides pescado en un restaurante?'),op('I’ll have the fish, please.',['I have the fish, please.','Para pedir: <b>I’ll have</b>.'],['I’ll am the fish, please.','<b>I’ll have</b> the fish.']),'pedir → <b>I’ll have</b>.'),
   {type:'chips',tag:'form',q:F('Arma la promesa: «Te llamo mañana.»'),chunks:['I’ll','call','you','tomorrow'],ans:'I’ll call you tomorrow',punct:'.',why:F('I<b>’ll</b> + call.')}]
 ],
 test:[
  G1('form',{s:'Don’t worry. They will ___ on time.'},op('arrive',['arrives','Verbo solo.'],['to arrive','Sin <b>to</b>.']),'will + <b>arrive</b>.',{tr:'No te preocupes. Llegarán a tiempo.'}),
  G1('wont',{s:'I promise I ___ be late again.'},op('won’t',['don’t','Promesa sobre el futuro: <b>won’t</b>.'],['will','Prometes <b>no</b> llegar tarde.']),'no lo haré → <b>won’t</b>.',{tr:'Prometo que no volveré a llegar tarde.'}),
  G1('form',{s:'___ you help me with this, please?'},op('Will',['Are','Con verbo solo: <b>Will</b>.'],['Did','Pides algo para ahora: <b>Will</b>.']),'pedido → <b>Will you</b>…?',{tr:'¿Me ayudas con esto, por favor?'}),
  G1('use',{ctx:fig('PL-03','💧'),s:'I’m thirsty. — I___ you some water.'},op('’ll get',['get','Lo ofreces ahora: I<b>’ll</b> get.'],['got','Todavía no lo trae.']),'ofrecer → <b>I’ll</b>.',{tr:'Tengo sed. — Te traigo agua.'}),
  G1('gw',{s:'We have a plan: we ___ paint the house in January.'},op('are going to',['will to','will va sin to, y es un <b>plan</b>.'],['going to','Falta <b>are</b>.']),'plan → <b>going to</b>.',{tr:'Tenemos un plan: vamos a pintar la casa en enero.'}),
  G1('trap',hoy('Tocan la puerta. «Yo abro.»'),op('I’ll open it.',['I open it.','Lo decides ahora: <b>I’ll</b>.'],['I opening it.','Se dice I<b>’ll</b> open it.']),'I<b>’ll</b> open it.'),
  R1('use',{ctx:()=>chatCtx('Mensaje de Giuliana',[{id:'giuliana',en:'I have a lot of homework and I don’t understand it!',es:'¡Tengo mucha tarea y no la entiendo!'}]),q:F('¿Cómo le ofreces ayuda?')},op('Don’t worry. I’ll help you.',['Don’t worry. I help you.','Ofreces ahora: <b>I’ll</b>.'],['Don’t worry. I won’t help you.','<b>won’t</b> = no te ayudaré.']),'ofrecer → <b>I’ll help you</b>.'),
  R1('gw',{ctx:()=>chatCtx('Mensaje de Adelaida',[{id:'adelaida',en:'I’m going to be in Lima tomorrow. I’ll call you when I arrive.',es:'Mañana voy a estar en Lima. Te llamo cuando llegue.'}]),q:F('¿Qué te promete?')},op('Llamarte al llegar',['Viajar a Lima','Ese es su <b>plan</b>. La promesa: <b>I’ll call you</b>.'],['Verte en Lima','Dice que te va a <b>llamar</b>.']),'<b>I’ll call you</b>.'),
  R1('real',{ctx:()=>noteCtx('🍽️ Menú','Chicken S/ 15 · Fish S/ 18 · Soup S/ 8'),q:F('Tienes S/ 10. ¿Qué pides?')},op('I’ll have the soup, please.',['I’ll have the fish, please.','El pescado cuesta S/ 18.'],['I have the soup.','Para pedir: <b>I’ll have</b>.']),'S/ 8 → <b>the soup</b>.'),
  R1('use',oye("The phone is ringing. I'll answer it."),opi(['IN-03','Va a contestar'],['IN-05','Promete llamar','Escuchaste <b>I’ll answer it</b> = yo contesto.']),'<b>I’ll answer it.</b>')
 ],
 tags:{form:[F('will + verbo solo'),1],wont:[F('won’t'),1],use:[F('decidir, ofrecer, prometer'),2],trap:[F('yo te ayudo = I’ll help you'),3],gw:[F('¿will o going to?'),4],real:[F('I’ll have the…'),4]},
 matome:()=>tarjetasUno([{id:'IN-03',em:'☎️',w:'I<b>’ll</b> answer it.',tr:'decidir ahora',say:"I'll answer it."},{id:'IN-04',em:'📦',w:'I<b>’ll</b> help you.',tr:'ofrecer',say:"I'll help you."},{id:'IN-05',em:'🤞',w:'I<b>’ll</b> call you. I promise.',tr:'prometer',say:"I'll call you. I promise."}])+dosVs('Plan','I’m <b>going to</b> travel.','ya decidido','Ahora','I<b>’ll</b> help you.','lo decido ahora')+ojo('<span class="no">I open it</span> → I<b>’ll</b> open it.')+enRes('will + verbo','won’t','I promise')+neuro('hoy ofrécele ayuda a alguien: <b>I’ll help you!</b>')
};
LEVELS.wantto={key:'wantto',label:'A1 · 📅 Plans',topic:'Want to, need to, would like to',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('verbo + to + verbo','verb + to + verb')},{name:F('No y preguntas','No and questions')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Querer, necesitar, soñar',html:lines(['En español juntamos dos verbos <b>sin nada</b> en medio.'])+
     tarjetasUno([{id:'IN-06',em:'👩‍⚕️',w:'<b>Quiere ser</b> doctora.',tr:'un deseo'},{id:'IN-07',em:'👞',w:'<b>Necesita comprar</b> zapatos.',tr:'algo necesario'},{id:'IN-08',em:'🏊',w:'<b>Le gustaría aprender</b> a nadar.',tr:'un sueño'}]),
     rec:'quiere + <b>ser</b>'}),
   ()=>({t:'El inglés pone un puente',html:formula([{t:'quiere'},'+',{t:'ser'},'→',{t:'wants <em>to</em> be',res:1}])+
     neuro('<b>to</b> es el puente entre dos verbos. Si lo quitas, el segundo se cae.'),
     rec:'verbo + <b>to</b> + verbo',res:['want to','need to','would like to']})],
  [()=>({t:'Tres verbos, un puente',html:tarjetasUno([{id:'IN-06',em:'👩‍⚕️',w:'Lillibella <b>wants to be</b> a doctor.',tr:'Lillibella quiere ser doctora.',say:'Lillibella wants to be a doctor.'},{id:'IN-07',em:'👞',w:'Joe <b>needs to buy</b> new shoes.',tr:'Joe necesita comprar zapatos nuevos.',say:'Joe needs to buy new shoes.'},{id:'IN-08',em:'🏊',w:'Adelaida <b>would like to learn</b> to swim.',tr:'A Adelaida le gustaría aprender a nadar.',say:'Adelaida would like to learn to swim.'}]),
     rec:'want<b>s</b> to · need<b>s</b> to · would like to (sin s)'}),
   ()=>({t:'¿Dónde va la s?',html:formula([{t:'She want<em>s</em>'},'+',{t:'to'},'+',{t:'be',s:'sin s'}])+
     ojo('la s va en el <b>primer</b> verbo: <span class="no">She want to is</span>, <span class="no">She wants to buys</span>.')+
     ex('He <b>needs to</b> study more.','Necesita estudiar más.')+ex('I<b>’d like to</b> travel.','Me gustaría viajar.'),
     rec:'el verbo después de to va <b>solo</b>',res:['wants to be','needs to buy','’d like to']})],
  [()=>({t:'No quiero…',html:ex('I <b>don’t want to</b> go.','No quiero ir.')+ex('She <b>doesn’t need to</b> pay.','No necesita pagar.')+ex('We <b>don’t need to</b> hurry.','No necesitamos apurarnos.')+
     lines(['Con <b>would like</b>, para decir que no usamos <span class="k">don’t want</span>.']),
     rec:'don’t, doesn’t + <b>want to, need to</b>'}),
   ()=>({t:'¿Quieres…?',html:dlg([{id:'yoel',en:'<b>Do</b> you <b>want to</b> play?',es:'¿Quieres jugar?'},{id:'lillibella',me:1,en:'Yes, I <b>do</b>!',es:'¡Sí!'},{id:'joe',en:'What <b>do</b> you <b>want to</b> be?',es:'¿Qué quieres ser?'},{id:'lillibella',me:1,en:'I <b>want to be</b> a doctor.',es:'Quiero ser doctora.'}])+
     neuro('con amigos: <b>Do you want to</b>…? Más formal: <b>Would you like to</b>…?'),
     rec:'<b>Do you want to</b>…? · <b>Would you like to</b>…?',res:['don’t want to','Do you want to…?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El puente','«Quiero <b>comer</b>.»','sin puente','I want <b>to</b> eat.','con to','I want to eat.')+vsRow('2 · Con cosas','«Quiero <b>agua</b>.»','','I want <b>water</b>.','cosa: sin to','I want water.')+vsRow('3 · Que otro lo haga','«Quiero <b>que vengas</b>.»','que + vengas','I want <b>you to come</b>.','you + to','I want you to come.')+
     ojo('<span class="no">I want that you come</span> → I want <b>you to come</b>.'),
     rec:'+ cosa: want water · + verbo: want <b>to</b> eat'})],
  [()=>({t:'Metas y sueños',html:tarjetas([{em:'🎯',w:'I <b>want to</b> speak English.',tr:'meta',say:'I want to speak English.'},{em:'✅',w:'I <b>need to</b> practice every day.',tr:'lo necesario',say:'I need to practice every day.'},{em:'✨',w:'I<b>’d like to</b> travel.',tr:'sueño',say:"I'd like to travel."},{em:'📅',w:'I<b>’m going to</b> start today!',tr:'plan',say:"I'm going to start today!"}])+
     neuro('mira la escalera: sueño → meta → lo necesario → <b>plan</b>.'),
     rec:'I want to… → I need to… → <b>I’m going to</b>…'}),
   ()=>({t:'En una entrevista de trabajo',html:dlg([{em:'🧑‍💼',en:'Why <b>do</b> you <b>want to</b> work here?',es:'¿Por qué quiere trabajar aquí?'},{id:'adelaida',me:1,en:'Because I like people and I<b>’d like to</b> learn more.',es:'Porque me gusta la gente y quisiera aprender más.'}]),
     rec:'<b>I’d like to</b> suena mejor que I want to',res:['metas','entrevistas']})]
 ],
 stepQ:[[],
  [Q1('to',{ctx:fig('IN-06','👩‍⚕️'),s:'Lillibella wants ___ a doctor.'},op('to be',['be','Falta el puente: <b>to</b> be.'],['is','Después de want: <b>to be</b>.']),'wants <b>to</b> be.',{tr:'Lillibella quiere ser doctora.'}),
   Q1('s',{ctx:fig('IN-07','👞'),s:'Joe ___ buy new shoes.'},op('needs to',['need to','Joe = he: need<b>s</b>.'],['needs','Falta <b>to</b>.']),'he need<b>s to</b>.',{tr:'Joe necesita comprar zapatos nuevos.'}),
   Q1('s',{ctx:fig('IN-08','🏊'),s:'Adelaida would like to ___ to swim.'},op('learn',['learns','Después de to, verbo solo.'],['learning','Después de to, verbo solo.']),'to + <b>learn</b>.',{tr:'A Adelaida le gustaría aprender a nadar.'})],
  [Q1('neg',{s:'I’m tired. I ___ to go out.'},op('don’t want',['no want','Va con <b>don’t</b>.'],['’m not want','want es un verbo: <b>don’t</b>.']),'<b>don’t want to</b>.',{tr:'Estoy cansado. No quiero salir.'}),
   Q1('ask',{s:'What does she want ___?'},op('to do',['do','Falta <b>to</b>.'],['doing','want <b>to</b> + verbo.']),'want <b>to do</b>.',{tr:'¿Qué quiere hacer ella?'}),
   {type:'chips',tag:'ask',q:F('Arma la pregunta: «¿Quieres comer?»'),chunks:['Do','you','want','to eat'],ans:'Do you want to eat',punct:'?',why:F('Do you want <b>to</b> eat?')}],
  [Q1('to',hoy('¿Cómo se dice «Necesito dormir»?'),op('I need to sleep.',['I need sleep to.','<b>to</b> va antes del segundo verbo.'],['I need sleeping.','need <b>to</b> sleep.']),'need <b>to</b> sleep.'),
   Q1('thing',{s:'I want ___ coffee, please.'},op('a',['to','<b>coffee</b> es una cosa: sin to.'],['to a','Sin to: want <b>a</b> coffee.']),'cosa → <b>sin to</b>.',{tr:'Quiero un café, por favor.'}),
   Q1('you',hoy('¿Cómo se dice «Quiero que me ayudes»?'),op('I want you to help me.',['I want that you help me.','No va <b>that</b>: want <b>you to</b>.'],['I want you help me.','Falta <b>to</b>.']),'want <b>you to</b> help.')],
  [Q1('real',hoy('En una entrevista de trabajo, ¿qué suena mejor?'),op('I’d like to work here.',['I want work here.','Falta <b>to</b>, y es menos amable.'],['I need money.','Puede ser verdad, ¡pero no ayuda!']),'<b>I’d like to</b> es más amable.'),
   Q1('real',{q:F('Alguien dice: «I want to speak English well.» ¿Qué consejo tiene sentido?')},op('You need to practice every day.',['You need practice to every day.','El orden: need <b>to practice</b>.'],['You don’t need to practice.','Al contrario: ¡practicar ayuda!']),'meta → <b>need to practice</b>.'),
   Q1('to',oye('Joe needs to buy new shoes.'),opi(['IN-07','Zapatos nuevos'],['TI-11','Probarse zapatillas','Escuchaste <b>Joe needs to buy</b> = Joe necesita comprar.']),'<b>needs to buy new shoes</b>.')]
 ],
 test:[
  G1('to',{s:'We want ___ a house.'},op('to buy',['buy','Falta <b>to</b>.'],['buying','want <b>to</b> + verbo.']),'want <b>to</b> buy.',{tr:'Queremos comprar una casa.'}),
  G1('s',{s:'My sister ___ to be a teacher.'},op('wants',['want','she → want<b>s</b>.'],['is want','Un solo verbo: wants.']),'she want<b>s</b>.',{tr:'Mi hermana quiere ser profesora.'}),
  G1('neg',{s:'He ___ to work tomorrow. It’s a holiday.'},op('doesn’t need',['doesn’t needs','La s ya está en doesn’t.'],['needn’t to','Con to: <b>doesn’t need to</b>.']),'<b>doesn’t need to</b>.',{tr:'No necesita trabajar mañana. Es feriado.'}),
  G1('ask',{s:'Would you like ___ something?'},op('to drink',['drink','Falta <b>to</b>.'],['drinking','would like <b>to</b> + verbo.']),'would like <b>to</b> drink.',{tr:'¿Le gustaría tomar algo?'}),
  G1('you',hoy('«Mi mamá quiere que estudie.»'),op('My mom wants me to study.',['My mom wants that I study.','No va that: wants <b>me to</b>.'],['My mom wants I study.','wants <b>me to</b> study.']),'wants <b>me to</b> study.'),
  G1('thing',hoy('¿Cuál está bien?'),op('I need a new phone.',['I need to a new phone.','Con una cosa: sin <b>to</b>.'],['I need buy a new phone.','Con un verbo: need <b>to</b> buy.']),'cosa → <b>sin to</b>.'),
  R1('real',{ctx:()=>noteCtx('📋 Solicitud','Name: Carla<br>Job: nurse<br>Goal: work in another country<br>Needs: better English'),q:F('¿Qué oración es correcta?')},op('She wants to work in another country.',['She wants to be a nurse.','Ya es enfermera (<b>Job: nurse</b>).'],['She doesn’t need to study English.','Dice <b>Needs: better English</b>.']),'Goal → <b>wants to work</b>…'),
  R1('neg',{ctx:()=>chatCtx('Mensaje de Joe',[{id:'joe',en:'You don’t need to bring lunch. We want to cook for everybody!',es:'No necesitan traer almuerzo. ¡Queremos cocinar para todos!'}]),q:F('¿Qué llevas para comer?')},op('Nada',['Mi almuerzo','<b>You don’t need to bring lunch.</b>'],['Comida para todos','Ellos van a cocinar.']),'<b>don’t need to bring</b>.'),
  R1('real',{ctx:()=>chatCtx('En una agencia de viajes',[{em:'🧑‍💼',en:'Where would you like to go?',es:'¿Adónde le gustaría ir?'}]),q:F('¿Qué respondes?')},op('I’d like to go to Cusco.',['I like to go to Cusco.','Eso dice que te gusta ir. Aquí: I<b>’d</b> like.'],['I’d like go to Cusco.','Falta <b>to</b>.']),'I<b>’d like to</b> go.'),
  R1('to',oye('Lillibella wants to be a doctor.'),opi(['IN-06','Ser doctora'],['IN-08','Aprender a nadar','Escuchaste <b>be a doctor</b> = ser doctora.']),'<b>wants to be a doctor</b>.')
 ],
 tags:{to:[F('el puente: to'),1],s:[F('wants to be: la s va primero'),1],neg:[F('don’t want to'),2],ask:[F('Do you want to…?'),2],thing:[F('+ cosa: sin to'),3],you:[F('want you to come'),3],real:[F('metas y entrevistas'),4]},
 matome:()=>formula([{t:'She wants'},'+',{t:'<em>to</em>'},'+',{t:'be'}])+tarjetasUno([{id:'IN-06',em:'👩‍⚕️',w:'She <b>wants to</b> be a doctor.',tr:'querer',say:'She wants to be a doctor.'},{id:'IN-07',em:'👞',w:'He <b>needs to</b> buy shoes.',tr:'necesitar',say:'He needs to buy shoes.'},{id:'IN-08',em:'🏊',w:'She<b>’d like to</b> learn.',tr:'le gustaría',say:"She'd like to learn."}])+ojo('<span class="no">I want eat</span> → I want <b>to</b> eat.')+enRes('+ cosa: sin to','+ verbo: con to')+neuro('completa: <b>I want to</b>… <b>I need to</b>… <b>I’m going to</b>…')
};
LEVELS.arr={key:'arr',label:'A1 · 📅 Plans',topic:'I’m meeting Joe on Friday',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('‑ing para el futuro','‑ing for the future')},{name:F('¿Cita o plan?','Arrangement or plan?')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Ya está en la agenda',html:lines(['En español decimos el futuro con el presente: «Mañana <b>viajo</b>», «El lunes <b>veo</b> al dentista».'])+
     tarjetasUno([{id:'IN-09',em:'✈️',w:'Adelaida <b>viaja</b> a Lima mañana.',tr:'ya tiene el pasaje'},{id:'IN-10',em:'🦷',w:'Yoel <b>tiene cita</b> con el dentista el lunes.',tr:'ya tiene la cita'}]),
     rec:'cita con fecha y hora = <b>en la agenda</b>'}),
   ()=>({t:'El inglés usa ‑ing',html:formula([{t:'viaja mañana'},'→',{t:'is fly<em>ing</em> tomorrow',res:1}])+
     neuro('el mismo <b>‑ing</b> de «ahora» sirve para el futuro, si dices <b>cuándo</b>.'),
     rec:'‑ing + <b>tomorrow, on Monday</b> = futuro',res:['agenda','fecha y hora']})],
  [()=>({t:'am, is, are + ‑ing + cuándo',html:formula([{t:'Adelaida is fly<em>ing</em>'},'+',{t:'to Lima'},'+',{t:'<em>tomorrow</em>',s:'cuándo'}])+
     tarjetasUno([{id:'IN-09',em:'✈️',w:'Adelaida <b>is flying</b> to Lima <b>tomorrow</b>.',tr:'Adelaida viaja a Lima mañana.',say:'Adelaida is flying to Lima tomorrow.'},{id:'IN-10',em:'🦷',w:'Yoel <b>is seeing</b> the dentist <b>on Monday</b>.',tr:'Yoel ve al dentista el lunes.',say:'Yoel is seeing the dentist on Monday.'},{id:'PL-02',em:'📅',w:'Joe <b>is meeting</b> the parents <b>on Friday</b>.',tr:'Joe se reúne con los padres el viernes.',say:'Joe is meeting the parents on Friday.'}]),
     rec:'sin fecha parece «ahora»: di <b>cuándo</b>'}),
   ()=>({t:'¿Ahora o después?',html:dosVs('Ahora','She’s work<b>ing</b> now.','now','Futuro','She’s work<b>ing</b> on Saturday.','on Saturday',"She's working now.","She's working on Saturday.")+
     ojo('el verbo es igual. Solo la <b>palabra de tiempo</b> te dice si es ahora o futuro.')+
     ex('<b>Are</b> you <b>doing</b> anything tonight?','¿Haces algo esta noche?'),
     rec:'busca: now · tonight · on Friday',res:['is flying tomorrow','on Friday']})],
  [()=>({t:'Tres futuros',html:tarjetasUno([{id:'PL-02',em:'📅',w:'I<b>’m meeting</b> Joe at five.',tr:'cita: otra persona lo sabe',say:"I'm meeting Joe at five."},{id:'IN-02',em:'🖌️',w:'I<b>’m going to</b> paint my room.',tr:'plan: lo decidí yo',say:"I'm going to paint my room."},{id:'IN-04',em:'📦',w:'I<b>’ll</b> help you!',tr:'decisión de este momento',say:"I'll help you!"}]),
     rec:'cita → ‑ing · plan → going to · ahora → will'}),
   ()=>({t:'¿Está en la agenda?',html:lines(['Pregúntate: ¿hay <b>hora</b>, <b>pasaje</b>, <b>reserva</b> u <b>otra persona</b> que me espera?'])+
     `<div class="ctx"><table><tr><th>sí → ‑ing</th><th>no → going to</th></tr><tr><td>dentista, lunes 4:00</td><td>aprender a cocinar</td></tr><tr><td>vuelo, mañana</td><td>limpiar mi cuarto</td></tr><tr><td>reunión, viernes</td><td>leer más</td></tr></table></div>`+
     neuro('si dudas, usa <b>going to</b>: casi siempre está bien.'),
     rec:'duda → <b>going to</b>',res:['cita','plan','decisión']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Mañana','«Mañana <b>viajo</b>.»','presente','I<b>’m flying</b> tomorrow.','no «I fly»',"I'm flying tomorrow.")+vsRow('2 · Reunirse','«<b>Me reúno con</b> Joe.»','me… con','I’m <b>meeting</b> Joe.','sin with',"I'm meeting Joe.")+vsRow('3 · Ser','«<b>Es</b> el lunes.»','','It<b>’s</b> on Monday.','be: sin ‑ing',"It's on Monday.")+
     ojo('<span class="no">Tomorrow I travel to Lima.</span> → I<b>’m traveling</b> to Lima tomorrow.'),
     rec:'en inglés, el presente simple es para <b>rutina</b>'})],
  [()=>({t:'Quedar con alguien',html:dlg([{id:'giuliana',en:'<b>Are</b> you <b>doing</b> anything on Saturday?',es:'¿Haces algo el sábado?'},{id:'yoel',me:1,en:'I<b>’m playing</b> soccer at nine, but I’m free after lunch.',es:'Juego fútbol a las nueve, pero estoy libre después de almorzar.'},{id:'giuliana',en:'Great! See you at three.',es:'¡Genial! Nos vemos a las tres.'}]),
     rec:'<b>I’m free</b> = estoy libre'}),
   ()=>({t:'Leer una agenda',html:noteCtx('📅 Joe · this week','Mon: dentist 4:00<br>Wed: lunch with Ariela 1:00<br>Fri: meeting with the parents 6:00')+
     ex('Joe<b>’s having</b> lunch with Ariela on Wednesday.','Joe almuerza con Ariela el miércoles.')+ex('He <b>isn’t doing</b> anything on Tuesday.','No hace nada el martes.'),
     rec:'agenda → <b>is …ing</b> + día',res:['I’m free','Are you doing anything?']})]
 ],
 stepQ:[[],
  [Q1('form',{ctx:fig('IN-09','✈️'),s:'Adelaida ___ to Lima tomorrow.'},op('is flying',['flies','Mañana y con pasaje: is fly<b>ing</b>.'],['flying','Falta <b>is</b>.']),'cita futura → <b>is flying</b>.',{tr:'Adelaida viaja a Lima mañana.'}),
   Q1('form',{ctx:fig('IN-10','🦷'),s:'Yoel is seeing the dentist ___.'},op('on Monday',['now','En el dibujo mira el calendario: es un día futuro.'],['last Monday','<b>is seeing</b> no es pasado.']),'futuro → <b>on Monday</b>.',{tr:'Yoel ve al dentista el lunes.'}),
   Q1('now',hoy('«She’s cooking on Sunday.» ¿Cuándo cocina?'),op('El domingo que viene',['Ahora mismo','La pista es <b>on Sunday</b>.'],['Todos los domingos','Eso sería She <b>cooks</b> on Sundays.']),'<b>on Sunday</b> → futuro.')],
  [Q1('three',{s:'I have a ticket. I ___ to Cusco on Friday.'},op('’m flying',['’ll fly','Ya tienes pasaje: es una <b>cita</b>, no una decisión de ahora.'],['fly','El presente simple es rutina.']),'pasaje → <b>‑ing</b>.',{tr:'Tengo pasaje. Viajo a Cusco el viernes.'}),
   Q1('three',{q:F('Alguien dice: «My bag is very heavy!» Tú respondes…')},op('I’ll carry it.',['I’m carrying it on Friday.','La persona necesita ayuda ahora.'],['I’m going to carry it. It’s my plan.','No era un plan: lo decides ahora.']),'decido ahora → <b>will</b>.'),
   Q1('three',hoy('¿Cuál es una cita en la agenda?'),op('I’m seeing the doctor at ten.',['I’m going to read more.','Es un plan sin hora ni cita.'],['I’ll call you.','Es una promesa.']),'hora + persona → <b>‑ing</b>.')],
  [Q1('trap',hoy('¿Cómo se dice «Mañana trabajo»?'),op('I’m working tomorrow.',['I work tomorrow.','El presente simple es rutina. Mañana: <b>‑ing</b>.'],['I working tomorrow.','Falta <b>am</b>.']),'I<b>’m working</b> tomorrow.'),
   Q1('trap',hoy('¿Cómo se dice «Me reúno con Ariela a las dos»?'),op('I’m meeting Ariela at two.',['I’m meeting me with Ariela at two.','Sin «me» ni with.'],['I meet with Ariela at two tomorrow.','Es una cita: I<b>’m meeting</b>.']),'I’m <b>meeting Ariela</b>.'),
   {type:'chips',tag:'form',q:F('Arma la oración: «Joe se reúne con los padres el viernes.»'),chunks:['Joe','is meeting','the parents','on Friday'],ans:'Joe is meeting the parents on Friday',punct:'.',why:F('<b>is meeting</b> + on Friday.')}],
  [Q1('agenda',{ctx:()=>noteCtx('📅 Yoel · Saturday','9:00 soccer<br>1:00 lunch with grandma<br>7:00 party'),q:F('Yoel quiere ir al río contigo. ¿Cuándo está libre?')},op('A las 3:00',['A las 9:00','A esa hora juega fútbol.'],['A las 7:00','A esa hora tiene una fiesta.']),'entre 1:00 y 7:00 → <b>3:00</b>.'),
   Q1('ask',{q:F('Are you doing anything tonight?')},op('No, I’m free.',['No, I don’t.','Preguntan con <b>Are</b>: No, I’m not.'],['Yes, I do every night.','Pregunta por <b>esta noche</b>.']),'libre → <b>I’m free</b>.',{tr:'¿Haces algo esta noche?'}),
   Q1('form',oye('Yoel is seeing the dentist on Monday.'),opi(['IN-10','Dentista'],['PL-02','Reunión','Escuchaste <b>the dentist</b> = el dentista.']),'<b>the dentist on Monday</b>.')]
 ],
 test:[
  G1('form',{s:'We ___ dinner with my parents tonight.'},op('are having',['have','Esta noche, cita: <b>are having</b>.'],['having','Falta <b>are</b>.']),'cita → <b>are having</b>.',{tr:'Cenamos con mis padres esta noche.'}),
  G1('now',{q:F('«Shh! The baby is sleeping.» ¿Cuándo?')},op('Ahora',['Mañana','No hay palabra de futuro, y dice <b>Shh!</b>']),'sin fecha → <b>ahora</b>.'),
  G1('three',{s:'I’m bored. I know! I ___ Giuliana.'},op('’ll call',['’m calling at five','Se te acaba de ocurrir: <b>I’ll</b>.'],['call','Decisión de ahora: <b>I’ll</b>.']),'se te ocurre ahora → <b>will</b>.',{tr:'Estoy aburrido. ¡Ya sé! Llamo a Giuliana.'}),
  G1('trap',{s:'The party ___ on Saturday.'},op('is',['is being','<b>be</b> no lleva ‑ing aquí.'],['has','«es» → <b>is</b>.']),'be → <b>is</b>.',{tr:'La fiesta es el sábado.'}),
  G1('ask',{s:'What time ___ you meeting Joe?'},op('are',['do','<b>meeting</b> lleva ‑ing: <b>are</b>.'],['will','<b>meeting</b> lleva ‑ing: <b>are</b>.']),'‑ing → <b>are</b>.',{tr:'¿A qué hora te reúnes con Joe?'}),
  G1('trap',hoy('«No trabajo mañana.»'),op('I’m not working tomorrow.',['I don’t work tomorrow.','Mañana, según tu horario: I<b>’m not working</b>.'],['I not working tomorrow.','Falta <b>am</b>.']),'I<b>’m not working</b>.'),
  R1('agenda',{ctx:()=>noteCtx('📅 Joe · this week','Mon: dentist 4:00<br>Wed: lunch with Ariela 1:00<br>Fri: meeting with the parents 6:00'),q:F('¿Qué día puede ir Joe a pescar toda la tarde?')},op('Jueves',['Lunes','A las 4:00 tiene dentista.'],['Viernes','A las 6:00 tiene una reunión.']),'jueves: nada en la agenda.'),
  R1('agenda',{ctx:()=>chatCtx('Mensaje de Adelaida',[{id:'adelaida',en:'I’m flying to Lima on Tuesday and I’m coming back on Thursday.',es:'Viajo a Lima el martes y regreso el jueves.'}]),q:F('¿Qué día la encuentras en la oficina?')},op('Viernes',['Miércoles','El miércoles sigue en Lima.'],['Martes','Ese día viaja.']),'<b>coming back on Thursday</b> → viernes.'),
  R1('three',{ctx:()=>chatCtx('Un amigo te escribe',[{id:'yoel',en:'Do you want to play soccer on Friday at 5:00?',es:'¿Quieres jugar fútbol el viernes a las 5:00?'}]),q:F('A esa hora tienes cita con el doctor. ¿Qué respondes?')},op('Sorry, I’m seeing the doctor at five.',['Sorry, I see the doctor every five.','No es una rutina: es una cita.'],['Sorry, I saw the doctor at five.','Todavía no pasa.']),'cita → I<b>’m seeing</b>.'),
  R1('form',oye('Adelaida is flying to Lima tomorrow.'),opi(['IN-09','Viaja en avión'],['EX-13','Va en bus','Escuchaste <b>flying</b> = viajar en avión.']),'<b>is flying</b> = en avión.')
 ],
 tags:{form:[F('is flying tomorrow'),1],now:[F('¿ahora o futuro?'),1],three:[F('cita, plan o decisión'),2],trap:[F('mañana trabajo = I’m working'),3],ask:[F('Are you doing anything?'),4],agenda:[F('leer una agenda'),4]},
 matome:()=>formula([{t:'is fly<em>ing</em>'},'+',{t:'<em>tomorrow</em>'}])+tarjetasUno([{id:'IN-09',em:'✈️',w:'She<b>’s flying</b> tomorrow.',tr:'cita: ‑ing',say:"She's flying tomorrow."},{id:'IN-01',em:'🧳',w:'She<b>’s going to</b> travel.',tr:'plan: going to',say:"She's going to travel."},{id:'IN-04',em:'📦',w:'I<b>’ll</b> help you!',tr:'ahora: will',say:"I'll help you!"}])+ojo('<span class="no">Tomorrow I travel</span> → I<b>’m traveling</b> tomorrow.')+enRes('di cuándo','I’m free','duda → going to')+neuro('mira tu agenda: di 2 citas de esta semana con <b>‑ing</b>.')
};
LEVELS.invite={key:'invite',spot:true,label:'A1 · 📅 Plans · ★ Spotlight',topic:'Let’s…! Would you like to…?',pass:75,rate:0.85,
 steps:[{name:F('Invitar y responder','Inviting and answering')}],
 slides:[
  [()=>({t:'Invitar',html:tarjetasUno([{id:'IN-11',em:'🏞️',w:'<b>Let’s</b> go to the river!',tr:'¡Vamos al río! · con amigos',say:"Let's go to the river!"},{id:'GIF-IN-02',em:'🎈',w:'<b>Would you like to</b> come to my party?',tr:'¿Te gustaría venir a mi fiesta? · amable',say:'Would you like to come to my party?'}])+
     ex('<b>Do you want to</b> watch a movie?','¿Quieres ver una película?')+
     ojo('Let’s va <b>sin to</b>: <span class="no">Let’s to go</span> → Let’s <b>go</b>. Would you like va <b>con to</b>.'),
     rec:'Let’s + verbo · Would you like <b>to</b> + verbo'}),
   ()=>({t:'Aceptar',html:dlg([{id:'lillibella',en:'Would you like to come to my party?',es:'¿Te gustaría venir a mi fiesta?'},{id:'giuliana',me:1,en:'Yes, <b>I’d love to!</b> What time?',es:'¡Sí, me encantaría! ¿A qué hora?'}])+
     tarjetas([{em:'🤩',w:'<b>I’d love to!</b>',tr:'¡Me encantaría!',say:"I'd love to!"},{em:'👍',w:'<b>Sounds great!</b>',tr:'¡Suena genial!',say:'Sounds great!'},{em:'😄',w:'<b>Sure!</b>',tr:'¡Claro!',say:'Sure!'},{em:'💡',w:'<b>Good idea!</b>',tr:'¡Buena idea!',say:'Good idea!'}]),
     rec:'<b>I’d love to!</b> no te olvides del to'}),
   ()=>({t:'Decir que no con cariño',html:lines(['Tres partes: <b>disculpa</b>, <b>razón</b> y <b>otra idea</b>.'])+
     tarjetasUno([{id:'IN-13',em:'📚',w:'<b>Sorry, I can’t.</b> I have to study.',tr:'Lo siento, no puedo. Tengo que estudiar.',say:"Sorry, I can't. I have to study."}])+
     ex('<b>How about</b> Sunday?','¿Qué tal el domingo?')+neuro('un «no» solo suena frío. Con una razón y otra fecha, sigues siendo buen amigo.'),
     rec:'Sorry, I can’t. I have to… <b>How about</b>…?',res:['Let’s…','I’d love to!','Sorry, I can’t.']})]
 ],
 stepQ:[[]],
 test:[
  G1('inv',{ctx:fig('IN-11','🏞️'),s:'It’s hot! ___ to the river!'},op('Let’s go',['Let’s to go','Let’s va <b>sin to</b>.'],['Let’s going','Let’s + verbo solo.']),'Let’s + <b>go</b>.',{tr:'¡Hace calor! ¡Vamos al río!'}),
  G1('inv',{ctx:fig('IN-12','🎈'),s:'Would you like ___ to my party?'},op('to come',['come','Falta <b>to</b>.'],['coming','would like <b>to</b> + verbo.']),'would like <b>to</b> come.',{tr:'¿Te gustaría venir a mi fiesta?'}),
  G1('yes',{q:F('Would you like to have lunch with us? (Quieres ir.)')},op('Yes, I’d love to!',['Yes, I’d love!','Falta el <b>to</b>: I’d love <b>to</b>.'],['Yes, I like.','Para aceptar: <b>I’d love to</b>.']),'aceptar → <b>I’d love to!</b>',{tr:'¿Te gustaría almorzar con nosotros?'}),
  G1('no',{ctx:fig('IN-13','📚'),s:'Sorry, I can’t. I ___ study.'},op('have to',['have','Falta <b>to</b>.'],['don’t have to','Tiene muchos libros: sí tiene que estudiar.']),'razón → <b>I have to</b>…',{tr:'Lo siento, no puedo. Tengo que estudiar.'}),
  G1('no',{s:'I can’t on Friday. ___ Saturday?'},op('How about',['How often','<b>How often</b> es «cada cuánto».'],['Let’s','Antes de un día: <b>How about</b>.']),'¿qué tal? → <b>How about</b>…?',{tr:'No puedo el viernes. ¿Qué tal el sábado?'}),
  G1('inv',hoy('¿Cuál es más amable con alguien que casi no conoces?'),op('Would you like to have a coffee?',['Let’s have a coffee now!','Es para amigos: suena muy directo.'],['You have to have a coffee.','Eso suena a obligación.']),'amable → <b>Would you like to</b>…?'),
  R1('no',{ctx:()=>chatCtx('Mensaje de Yoel',[{id:'yoel',en:'Let’s play soccer tomorrow at 8:00!',es:'¡Juguemos fútbol mañana a las 8:00!'}]),q:F('Mañana trabajas en la mañana, pero quieres jugar. ¿Qué respondes?')},op('Sorry, I’m working. How about 4:00?',['Sorry, I can’t.','Es correcto, pero no propones otra hora, ¡y quieres jugar!'],['Yes, I’d love to! See you at 8:00.','A esa hora trabajas.']),'razón + <b>How about</b>…?'),
  R1('yes',{ctx:()=>noteCtx('🎈 Invitación','Lillibella’s birthday!<br>Saturday, 4:00<br>Bring your swimsuit!'),q:F('¿Qué tienes que llevar?')},op('Ropa de baño',['Una torta','La tarjeta solo pide <b>your swimsuit</b>.'],['Un regalo','Buena idea, pero la tarjeta pide <b>your swimsuit</b>.']),'<b>swimsuit</b> = ropa de baño.')
 ],
 tags:{inv:[F('Let’s… · Would you like to…?'),0],yes:[F('I’d love to!'),0],no:[F('Sorry, I can’t. How about…?'),0]},
 matome:()=>tarjetasUno([{id:'IN-11',em:'🏞️',w:'<b>Let’s go</b> to the river!',tr:'con amigos',say:"Let's go to the river!"},{id:'IN-12',em:'🎈',w:'<b>Would you like to</b> come? — <b>I’d love to!</b>',tr:'invitar y aceptar',say:"Would you like to come? I'd love to!"},{id:'IN-13',em:'📚',w:'<b>Sorry, I can’t.</b> I have to study.',tr:'decir que no',say:"Sorry, I can't. I have to study."}])+ojo('<span class="no">Let’s to go</span> · <span class="no">I’d love!</span>')+enRes('Let’s + verbo','I’d love to!','How about…?')+neuro('invita a alguien hoy: <b>Would you like to</b>…?')
};
