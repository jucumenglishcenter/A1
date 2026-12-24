/* A1 · m3 */
LEVELS.someany={key:'someany',label:'A1 · 🛍️ Shopping',topic:'A, an, some, any',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('¿Se puede contar?','Can you count it?')},{name:F('some y any','some and any')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Contar o no contar',html:lines(['Hay cosas que contamos: <b>un</b> huevo, <b>dos</b> huevos.','Y cosas que no: no decimos «dos arroces».'])+`<div class="fig1">${stk('TI-01','🥚🍚')}</div>`+
     tarjetas([{em:'🥚',w:'huevo',tr:'1, 2, 3… se cuenta'},{em:'🍚',w:'arroz',tr:'se mide: un kilo, un poco'}]),
     rec:'¿Puedo decir «<b>dos</b>…»? Sí → se cuenta'}),
   ()=>({t:'En español a veces no ponemos nada',html:`<div class="sps">Necesito <b>arroz</b>.</div><div class="sps">¿Tienes <b>tomates</b>?</div><div class="sps">No hay <b>leche</b>.</div>`+
     neuro('en inglés, ahí suele ir una palabrita: <b>some</b> o <b>any</b>. Casi nunca se traduce.'),
     rec:'Donde el español no pone nada, el inglés pone <b>some</b> o <b>any</b>.',res:['se cuenta','no se cuenta']})],
  [()=>({t:'Dos grupos',html:`<div class="ctx"><table><tr><th>🔢 se cuentan</th><th>⚖️ no se cuentan</th></tr><tr><td>an egg · eggs ${SAY('an egg. eggs.')}</td><td>rice ${SAY('rice')}</td></tr><tr><td>a tomato · tomatoes ${SAY('a tomato. tomatoes.')}</td><td>bread ${SAY('bread')}</td></tr><tr><td>an apple · apples ${SAY('an apple. apples.')}</td><td>milk · juice · water ${SAY('milk. juice. water.')}</td></tr><tr><td>a sandwich ${SAY('a sandwich')}</td><td>cheese · meat · sugar ${SAY('cheese. meat. sugar.')}</td></tr></table></div>`+
     ojo('<b>bread</b> no se cuenta en inglés: <span class="no">two breads</span> → two <b>pieces of</b> bread.'),
     rec:'no se cuentan → <b>sin a, sin -s</b>'}),
   ()=>({t:'a, an o some',html:tarjetasUno([{id:'TI-01',em:'🥚🍚',w:'I need <b>an</b> egg and <b>some</b> rice.',tr:'Necesito un huevo y arroz.',say:'I need an egg and some rice.'},{id:'TI-02',em:'🥖',w:'There is <b>some</b> bread on the table.',tr:'Hay pan en la mesa.',say:'There is some bread on the table.'}])+
     ex('I need <b>some</b> eggs.','Necesito unos huevos.')+lines(['<span class="k">some</span> = una cantidad que no digo exacta.']),
     rec:'uno → <b>a, an</b> · varios o no contable → <b>some</b>',res:['an egg','some eggs','some rice']})],
  [()=>({t:'some sí, any no y ¿?',html:tarjetasUno([{id:'TI-03',em:'🧃',w:'There isn’t <b>any</b> milk. There is <b>some</b> juice.',tr:'No hay leche. Hay jugo.',say:"There isn't any milk. There is some juice."},{id:'TI-04',em:'🍅',w:'Do you have <b>any</b> tomatoes?',tr:'¿Tiene tomates?',say:'Do you have any tomatoes?'}]),
     rec:'✅ <b>some</b> · ❌ <b>any</b> · ❓ <b>any</b>'}),
   ()=>({t:'El mapa',html:`<div class="ctx"><table><tr><th></th><th>uno</th><th>varios</th><th>no contable</th></tr><tr><td>✅</td><td>an egg</td><td><b class="mk">some</b> eggs</td><td><b class="mk">some</b> rice</td></tr><tr><td>❌</td><td>not an egg</td><td>not <b class="mk">any</b> eggs</td><td>not <b class="mk">any</b> rice</td></tr><tr><td>❓</td><td>an egg?</td><td><b class="mk">any</b> eggs?</td><td><b class="mk">any</b> rice?</td></tr></table></div>`+
     neuro('una excepción amable: para <b>ofrecer</b> usamos some. <b>Would you like some cake?</b>'),
     rec:'ofrecer → <b>some</b>, aunque sea pregunta',res:['some','any']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Nada','«No hay leche.»','sin palabra','There isn’t <b>any</b> milk.','con any',"There isn't any milk.")+vsRow('2 · Pan','«dos <b>panes</b>»','se cuenta','two pieces of <b>bread</b>','no se cuenta','two pieces of bread')+vsRow('3 · Doble no','«No tengo <b>nada</b>.»','dos negaciones','I don’t have <b>any</b>.','una sola',"I don't have any.")+
     ojo('<span class="no">I don’t have some milk</span> → I don’t have <b>any</b> milk.'),
     rec:'Con don’t, isn’t, aren’t → <b>any</b>'})],
  [()=>({t:'En el mercado',html:dlg([{id:'ariela',en:'Good morning. Do you have <b>any</b> tomatoes?',es:'Buenos días. ¿Tiene tomates?'},{em:'👩‍🌾',me:1,en:'Yes! I have <b>some</b> nice tomatoes today.',es:'¡Sí! Hoy tengo unos tomates bonitos.'},{id:'ariela',en:'And <b>any</b> cheese?',es:'¿Y queso?'},{em:'👩‍🌾',me:1,en:'Sorry, I don’t have <b>any</b> cheese.',es:'Lo siento, no tengo queso.'}]),
     rec:'<b>Do you have any</b>…? es la frase del mercado'}),
   ()=>({t:'La lista de compras',html:noteCtx('🛒 Shopping list','<b>some</b> rice<br><b>an</b> onion<br><b>some</b> tomatoes<br><b>a</b> chicken')+ex('We need <b>some</b> rice, but we don’t need <b>any</b> eggs.','Necesitamos arroz, pero no necesitamos huevos.'),
     rec:'We need <b>some</b>… · We don’t need <b>any</b>…',res:['Do you have any…?','We need some…']})]
 ],
 stepQ:[[],
  [Q1('count',hoy('¿Cuál <b>no</b> se cuenta en inglés?'),op('bread',['apple','one apple, two apple<b>s</b>: se cuenta.'],['egg','one egg, two egg<b>s</b>: se cuenta.']),'<b>bread</b> no se cuenta.'),
   Q1('asome',{ctx:fig('TI-01','🥚'),s:'I need ___ egg and some rice.'},op('an',['a','<b>egg</b> empieza con vocal: <b>an</b>.'],['some','Es un solo huevo: <b>an</b>.']),'uno + vocal → <b>an</b>.',{tr:'Necesito un huevo y arroz.'}),
   Q1('asome',{ctx:fig('TI-02','🥖'),s:'There is ___ bread on the table.'},op('some',['a','<b>bread</b> no se cuenta: <b>some</b>.'],['two','<b>bread</b> no se cuenta.']),'no contable → <b>some</b>.',{tr:'Hay pan en la mesa.'})],
  [Q1('any',{ctx:fig('TI-03','🧃'),s:'There isn’t ___ milk.'},op('any',['some','Con isn’t: <b>any</b>.'],['a','<b>milk</b> no se cuenta.']),'❌ → <b>any</b>.',{tr:'No hay leche.'}),
   Q1('any',{ctx:fig('TI-04','🍅'),s:'Do you have ___ tomatoes?'},op('any',['a','<b>tomatoes</b> son varios.'],['an','<b>tomatoes</b> son varios.']),'❓ → <b>any</b>.',{tr:'¿Tiene tomates?'}),
   Q1('offer',{s:'Would you like ___ cake?'},op('some',['any','Es una oferta amable: <b>some</b>.'],['a','<b>cake</b> aquí es una porción: <b>some</b>.']),'ofrecer → <b>some</b>.',{tr:'¿Quieres torta?'})],
  [Q1('any',hoy('¿Cómo se dice «No tengo dinero»?'),op('I don’t have any money.',['I don’t have some money.','Con don’t: <b>any</b>.'],['I don’t have a money.','<b>money</b> no se cuenta.']),'don’t + <b>any</b>.'),
   Q1('count',hoy('¿Cómo pides dos panes?'),op('two pieces of bread',['two breads','<b>bread</b> no lleva -s.'],['two bread','Falta <b>pieces of</b>.']),'<b>pieces of</b> bread.'),
   {type:'chips',tag:'asome',q:F('Arma la oración: «Necesito agua.»'),chunks:['I','need','some','water'],ans:'I need some water',punct:'.',why:F('no contable → <b>some</b> water.')}],
  [Q1('real',{ctx:()=>noteCtx('🛒 Lista','some rice · an onion · some tomatoes'),q:F('En casa ya hay cebollas. ¿Qué le dices a tu hermana?')},op('We don’t need any onions.',['We don’t need some onions.','Con don’t: <b>any</b>.'],['We need any onions.','En afirmativo no va any, y además ya hay.']),'don’t need → <b>any</b>.'),
   Q1('real',{q:F('En la tienda: «Do you have any sugar?» No queda. ¿Qué responde el vendedor?')},op('Sorry, I don’t have any.',['Sorry, I don’t have some.','Con don’t: <b>any</b>.'],['Yes, I have some.','No queda azúcar.']),'No, I don’t have <b>any</b>.'),
   Q1('any',oye("There isn't any milk. There is some juice.",'Escucha. ¿Qué hay?'),op('Jugo',['Leche','Escuchaste <b>there isn’t any milk</b> = no hay leche.'],['Leche y jugo','Solo hay jugo: <b>some juice</b>.']),'<b>some juice</b> = jugo.')]
 ],
 test:[
  G1('asome',{s:'I’d like ___ sandwich, please.'},op('a',['some','Es uno y se cuenta: <b>a</b>.'],['an','<b>sandwich</b> empieza con s.']),'uno → <b>a</b>.',{tr:'Quisiera un sándwich, por favor.'}),
  G1('asome',{s:'We have ___ cheese in the fridge.'},op('some',['a','<b>cheese</b> no se cuenta.'],['any','En afirmativo: <b>some</b>.']),'✅ no contable → <b>some</b>.',{tr:'Tenemos queso en la refrigeradora.'}),
  G1('any',{s:'Are there ___ apples?'},op('any',['a','<b>apples</b> son varios.'],['much','<b>much</b> va con lo que no se cuenta.']),'❓ → <b>any</b>.',{tr:'¿Hay manzanas?'}),
  G1('any',{s:'I don’t want ___ sugar, thank you.'},op('any',['some','Con don’t: <b>any</b>.'],['a','<b>sugar</b> no se cuenta.']),'❌ → <b>any</b>.',{tr:'No quiero azúcar, gracias.'}),
  G1('count',hoy('Elige la correcta.'),op('some water',['a water glass of','El orden sería a glass of water.'],['waters','<b>water</b> no lleva -s aquí.']),'no contable → <b>some</b> water.'),
  G1('offer',{ctx:fig('TI-09','🍰'),q:F('Adelaida ofrece torta. ¿Qué dice?')},op('Would you like some cake?',['Would you like any cake?','Para ofrecer: <b>some</b>.'],['Do you have any cake?','Eso es pedir, no ofrecer.']),'ofrecer → <b>some</b>.'),
  R1('real',{ctx:()=>noteCtx('🍲 Sopa de pollo','a chicken · two carrots · some rice · an onion · some salt'),q:F('En tu cocina hay pollo, arroz y sal. ¿Qué necesitas comprar?')},op('Some carrots and an onion',['Some rice and an onion','Ya tienes arroz. Faltan <b>carrots</b>.'],['A chicken and some salt','Ya tienes las dos cosas.']),'Faltan <b>carrots</b> y <b>an onion</b>.'),
  R1('any',{ctx:()=>chatCtx('Mensaje desde la tienda',[{id:'yoel',en:'They have some eggs, but they don’t have any bread.',es:'Tienen huevos, pero no tienen pan.'}]),q:F('¿Qué no va a traer Yoel?')},op('Pan',['Huevos','<b>They have some eggs</b> = sí hay huevos.'],['Leche','No habla de leche.']),'don’t have <b>any bread</b>.'),
  R1('real',{ctx:()=>noteCtx('🥪 Cafetería','Sandwiches ✅ · Juice ✅ · Coffee ✅ · Cake ❌'),q:F('Tu amigo quiere torta. ¿Qué le dices?')},op('There isn’t any cake.',['There isn’t some cake.','Con isn’t: <b>any</b>.'],['There is some cake.','El cartel dice Cake ❌.']),'❌ → there isn’t <b>any</b>.'),
  R1('asome',oye('There is some bread on the table.'),opi(['TI-02','Pan'],['TI-01','Huevo y arroz','Escuchaste <b>some bread</b> = pan.']),'<b>some bread on the table</b>.')
 ],
 tags:{count:[F('¿se cuenta o no?'),1],asome:[F('a, an o some'),1],any:[F('any en no y preguntas'),2],offer:[F('ofrecer con some'),2],real:[F('compras y listas'),4]},
 matome:()=>`<div class="ctx"><table><tr><td>uno</td><td><b class="mk">a, an</b></td><td>an egg</td></tr><tr><td>✅ varios, no contable</td><td><b class="mk">some</b></td><td>some eggs, some rice</td></tr><tr><td>❌ ❓</td><td><b class="mk">any</b></td><td>any milk?</td></tr></table></div>`+tarjetas([{id:'TI-01',em:'🥚',w:'<b>an</b> egg, <b>some</b> rice',say:'an egg and some rice'},{id:'TI-02',em:'🥖',w:'<b>some</b> bread',say:'some bread'},{id:'TI-03',em:'🧃',w:'There isn’t <b>any</b> milk.',say:"There isn't any milk."},{id:'TI-04',em:'🍅',w:'Do you have <b>any</b>…?',say:'Do you have any tomatoes?'}])+ojo('<span class="no">two breads</span> · <span class="no">don’t have some</span>')+enRes('✅ some','❌ any','❓ any')+neuro('abre tu refrigeradora y di 3 cosas que hay y 2 que no hay.')
};
LEVELS.much={key:'much',label:'A1 · 🛍️ Shopping',topic:'How much, how many',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('many o much','many or much')},{name:F('Responder y pagar','Answering and paying')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Preguntar la cantidad',html:lines(['En español la palabra cambia por género y número.'])+
     tarjetas([{em:'🍎',w:'¿<b>Cuántas</b> manzanas?'},{em:'🥚',w:'¿<b>Cuántos</b> huevos?'},{em:'🍚',w:'¿<b>Cuánto</b> arroz?'},{em:'💧',w:'¿<b>Cuánta</b> agua?'}]),
     rec:'cuánto · cuánta · cuántos · cuántas'}),
   ()=>({t:'Inglés: solo dos',html:formula([{t:'cuántos · cuántas'},'→',{t:'<em>How many</em>',res:1}])+formula([{t:'cuánto · cuánta'},'→',{t:'<em>How much</em>',res:1}])+
     neuro('si en español dices cuánto<b>s</b> o cuánta<b>s</b>, con s, en inglés es <b>many</b>.'),
     rec:'con <b>s</b> → many · sin s → much',res:['How many…?','How much…?']})],
  [()=>({t:'How many + cosas que se cuentan',html:formula([{t:'<em>How many</em>'},'+',{t:'egg<em>s</em>'},'+',{t:'do you need?'}])+
     tarjetasUno([{id:'TI-05',em:'🥚',w:'<b>How many</b> eggs do you need? — Six.',tr:'¿Cuántos huevos necesitas? — Seis.',say:'How many eggs do you need? Six.'},{id:'QS-01',em:'🍎',w:'<b>How many</b> apples are there? — A lot.',tr:'¿Cuántas manzanas hay? — Muchas.',say:'How many apples are there? A lot.'}]),
     rec:'How many + palabra en <b>plural</b>'}),
   ()=>({t:'How much + lo que no se cuenta',html:formula([{t:'<em>How much</em>'},'+',{t:'sugar'},'+',{t:'do you want?'}])+
     tarjetasUno([{id:'TI-06',em:'☕',w:'<b>How much</b> sugar do you want? — Just a little.',tr:'¿Cuánta azúcar quieres? — Solo un poco.',say:'How much sugar do you want? Just a little.'}])+
     ex('<b>How much</b> water do you drink?','¿Cuánta agua tomas?')+ex('<b>How much</b> time do we have?','¿Cuánto tiempo tenemos?'),
     rec:'rice, water, sugar, time, money → <b>much</b>',res:['many + eggs','much + sugar']})],
  [()=>({t:'Respuestas útiles',html:`<div class="ctx"><table><tr><th></th><th>se cuenta</th><th>no se cuenta</th></tr><tr><td>➕➕</td><td colspan="2" style="text-align:center"><b class="mk">a lot</b> ${SAY('a lot')}</td></tr><tr><td>➕</td><td><b class="mk">a few</b> ${SAY('a few')}</td><td><b class="mk">a little</b> ${SAY('a little')}</td></tr><tr><td>0</td><td><b class="mk">none</b> ${SAY('none')}</td><td><b class="mk">none</b></td></tr></table></div>`+
     ex('How many books? — <b>A few</b>.','¿Cuántos libros? — Unos pocos.')+ex('How much milk? — <b>A little</b>.','¿Cuánta leche? — Un poco.'),
     rec:'a few eggs · a little sugar · a lot sirve para <b>todo</b>'}),
   ()=>({t:'El precio',html:tarjetasUno([{id:'TI-07',em:'👕',w:'<b>How much is</b> this T-shirt?',tr:'¿Cuánto cuesta este polo?',say:'How much is this T-shirt?'}])+
     dlg([{id:'yoel',en:'<b>How much is</b> it?',es:'¿Cuánto cuesta?'},{em:'🧑‍💼',me:1,en:'<b>It’s</b> thirty soles.',es:'Cuesta treinta soles.'},{id:'yoel',en:'And <b>how much are</b> these shoes?',es:'¿Y cuánto cuestan estos zapatos?'},{em:'🧑‍💼',me:1,en:'<b>They’re</b> ninety soles.',es:'Cuestan noventa soles.'}]),
     rec:'uno → How much <b>is</b>…? · varios → How much <b>are</b>…?',res:['a lot','a few','a little','How much is it?']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · El precio','«¿Cuánto <b>cuesta</b>?»','costar','How much <b>is</b> it?','con be','How much is it?')+vsRow('2 · Dinero','«¿Cuánt<b>o</b> dinero?»','no se cuenta','How <b>much</b> money?','money: much','How much money?')+vsRow('3 · Personas','«¿Cuánta <b>gente</b>?»','sin s','How <b>many</b> people?','people: many','How many people?')+
     ojo('<b>people</b> es la trampa: en español «gente» es una, en inglés son <b>varias</b>.'),
     rec:'money → <b>much</b> · people → <b>many</b>'})],
  [()=>({t:'Comprar en el mercado',html:dlg([{em:'👩‍🌾',en:'<b>How many</b> tomatoes would you like?',es:'¿Cuántos tomates quiere?'},{id:'ariela',me:1,en:'One kilo, please. <b>How much is</b> it?',es:'Un kilo, por favor. ¿Cuánto es?'},{em:'👩‍🌾',en:'It’s four soles.',es:'Son cuatro soles.'},{id:'ariela',me:1,en:'Here you are.',es:'Aquí tiene.'}]),
     rec:'<b>Here you are</b> = aquí tiene'}),
   ()=>({t:'Con medidas, todo se cuenta',html:lines(['Lo que no se cuenta se vuelve contable con una <b>medida</b>.'])+
     tarjetas([{em:'🥤',w:'<b>two glasses of</b> juice',tr:'dos vasos de jugo',say:'two glasses of juice'},{em:'🍞',w:'<b>three pieces of</b> bread',tr:'tres panes',say:'three pieces of bread'},{em:'🧴',w:'<b>a bottle of</b> water',tr:'una botella de agua',say:'a bottle of water'},{em:'⚖️',w:'<b>a kilo of</b> rice',tr:'un kilo de arroz',say:'a kilo of rice'}])+
     ex('<b>How many bottles</b> of water?','¿Cuántas botellas de agua?'),
     rec:'How <b>much</b> water? · How <b>many bottles</b>?',res:['a bottle of','a kilo of','Here you are']})]
 ],
 stepQ:[[],
  [Q1('mm',{ctx:fig('TI-05','🥚'),s:'How ___ eggs do you need?'},op('many',['much','eggs se cuentan: <b>many</b>.'],['any','Para preguntar cantidad: How <b>many</b>.']),'se cuenta → <b>many</b>.',{tr:'¿Cuántos huevos necesitas?'}),
   Q1('mm',{ctx:fig('TI-06','☕'),s:'How ___ sugar do you want?'},op('much',['many','sugar no se cuenta: <b>much</b>.'],['a lot','Para preguntar: How <b>much</b>.']),'no se cuenta → <b>much</b>.',{tr:'¿Cuánta azúcar quieres?'}),
   Q1('mm',hoy('¿Cuál es correcta?'),op('How many apples are there?',['How many apple are there?','Después de many va el <b>plural</b>.'],['How much apples are there?','apples se cuentan: <b>many</b>.']),'many + apple<b>s</b>.')],
  [Q1('few',{s:'How much milk do you want? — ___, please.'},op('A little',['A few','<b>a few</b> es para lo que se cuenta.'],['Many','<b>milk</b> no se cuenta.']),'no contable → <b>a little</b>.',{tr:'¿Cuánta leche quieres? — Un poco, por favor.'}),
   Q1('price',{ctx:fig('TI-07','👕'),s:'How much ___ this T-shirt?'},op('is',['are','Es un solo polo: <b>is</b>.'],['cost','Con <b>be</b>: How much <b>is</b>…?']),'uno → <b>is</b>.',{tr:'¿Cuánto cuesta este polo?'}),
   Q1('price',{s:'How much ___ these shoes?'},op('are',['is','<b>these shoes</b> son varios: <b>are</b>.'],['do','Con <b>be</b>: How much <b>are</b>…?']),'varios → <b>are</b>.',{tr:'¿Cuánto cuestan estos zapatos?'})],
  [Q1('trap',{s:'How ___ people are there in your family?'},op('many',['much','<b>people</b> son varias personas: <b>many</b>.'],['more','Para preguntar cantidad: How <b>many</b>.']),'people → <b>many</b>.',{tr:'¿Cuántas personas hay en tu familia?'}),
   Q1('trap',{s:'How ___ money do you have?'},op('much',['many','<b>money</b> no se cuenta: <b>much</b>.'],['is','Falta la cantidad: How <b>much</b>.']),'money → <b>much</b>.',{tr:'¿Cuánto dinero tienes?'}),
   Q1('price',hoy('¿Cómo se dice «¿Cuánto cuesta?»?'),op('How much is it?',['How many is it?','Precio → How <b>much</b>.'],['How much it costs?','Más simple: How much <b>is it</b>?']),'precio → <b>How much is it?</b>')],
  [Q1('measure',{s:'How ___ bottles of water do you need?'},op('many',['much','<b>bottles</b> se cuentan: <b>many</b>.'],['a lot','Para preguntar: How <b>many</b>.']),'bottles → <b>many</b>.',{tr:'¿Cuántas botellas de agua necesitas?'}),
   Q1('real',{q:F('El vendedor dice: «It’s twelve soles.» ¿Qué dices al pagar?')},op('Here you are.',['How much is it?','Ya te dijo el precio.'],['A few.','Eso responde a una cantidad.']),'<b>Here you are</b> = aquí tiene.'),
   {type:'chips',tag:'mm',q:F('Arma la pregunta: «¿Cuánto arroz quieres?»'),chunks:['How','much','rice','do','you','want'],ans:'How much rice do you want',punct:'?',why:F('How much + rice + <b>do you</b> want?')}]
 ],
 test:[
  G1('mm',{s:'How ___ students are in your class?'},op('many',['much','students se cuentan.'],['any','How <b>many</b>.']),'se cuenta → <b>many</b>.',{tr:'¿Cuántos alumnos hay en tu clase?'}),
  G1('mm',{s:'How ___ time do we have?'},op('much',['many','<b>time</b> no se cuenta.'],['long','<b>How long</b> no lleva «time» así: How <b>much</b> time.']),'time → <b>much</b>.',{tr:'¿Cuánto tiempo tenemos?'}),
  G1('few',{s:'There are ___ oranges in the bag: three or four.'},op('a few',['a little','oranges se cuentan: <b>a few</b>.'],['a lot of','Son solo tres o cuatro.']),'pocos y contables → <b>a few</b>.',{tr:'Hay unas pocas naranjas en la bolsa.'}),
  G1('price',{s:'How much ___ the tickets?'},op('are',['is','<b>tickets</b> son varios.'],['do','Con be: <b>are</b>.']),'varios → <b>are</b>.',{tr:'¿Cuánto cuestan las entradas?'}),
  G1('trap',{q:F('How many people work here?')},op('Ten.',['Ten soles.','Pregunta por personas, no por el precio.'],['A little.','<b>people</b> se cuentan: sería a few.']),'many people → un <b>número</b>.',{tr:'¿Cuántas personas trabajan aquí?'}),
  G1('measure',hoy('«dos vasos de jugo»'),op('two glasses of juice',['two juices glass','La medida va primero: glasses <b>of</b>.'],['two glass of juices','La -s va en glass<b>es</b>.']),'two glass<b>es of</b> juice.'),
  R1('real',{ctx:()=>noteCtx('🍞 Panadería','Bread: S/ 1 for 4 pieces<br>Cake: S/ 5 a piece<br>Juice: S/ 3 a glass'),q:F('Compras 4 panes y un vaso de jugo. ¿Cuánto es?')},op('It’s four soles.',['It’s eight soles.','4 panes = S/ 1 y un jugo = S/ 3.'],['It’s six soles.','Eso sería pan y torta.']),'1 + 3 = <b>four soles</b>.'),
  R1('mm',{ctx:()=>chatCtx('Mensaje de Giuliana',[{id:'giuliana',en:'I’m at the market. Do we need eggs?',es:'Estoy en el mercado. ¿Necesitamos huevos?'},{id:'ariela',me:1,en:'Yes, please!',es:'¡Sí, por favor!'}]),q:F('Giuliana quiere saber la cantidad. ¿Qué pregunta?')},op('How many?',['How much?','Los huevos se cuentan: <b>many</b>.'],['How much are they?','Eso pregunta el precio.']),'eggs → <b>How many?</b>'),
  R1('price',{ctx:()=>chatCtx('En la tienda',[{em:'🧑‍💼',en:'The red one is 40 soles and the blue one is 35.',es:'El rojo cuesta 40 soles y el azul 35.'}]),q:F('Tienes S/ 38. ¿Cuál puedes comprar?')},op('The blue one',['The red one','Cuesta 40: te faltan S/ 2.'],['Both','Los dos juntos cuestan S/ 75.']),'35 → <b>the blue one</b>.'),
  R1('few',oye('How much sugar do you want? Just a little.','Escucha. ¿Cuánta azúcar quiere Joe?'),opi(['TI-06','Muy poca'],['TI-05','Seis','Escuchaste <b>just a little</b> = solo un poco.']),'<b>just a little</b> = solo un poco.')
 ],
 tags:{mm:[F('many o much'),1],few:[F('a few · a little · a lot'),2],price:[F('How much is…? are…?'),2],trap:[F('people y money'),3],measure:[F('bottles of, pieces of'),4],real:[F('comprar y pagar'),4]},
 matome:()=>formula([{t:'<em>How many</em>'},'+',{t:'eggs, people'}])+formula([{t:'<em>How much</em>'},'+',{t:'sugar, money'}])+tarjetas([{id:'TI-05',em:'🥚',w:'How <b>many</b> eggs?',tr:'a few · six',say:'How many eggs?'},{id:'TI-06',em:'☕',w:'How <b>much</b> sugar?',tr:'a little',say:'How much sugar?'},{id:'TI-07',em:'👕',w:'How much <b>is</b> it?',tr:'el precio',say:'How much is it?'},{id:'QS-01',em:'🍎',w:'<b>a lot</b>',tr:'sirve para todo',say:'a lot'}])+ojo('<b>people</b> → many · <b>money</b> → much')+enRes('se cuenta → many','no → much')+neuro('pregúntale a alguien: <b>How many</b> brothers…? <b>How much</b> water…?')
};
LEVELS.req={key:'req',label:'A1 · 🛍️ Shopping',topic:'Requests and offers',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Pedir','Asking for things')},{name:F('Ofrecer','Offering')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Pedir con amabilidad',html:lines(['En español suavizamos un pedido cambiando el verbo.'])+
     tarjetas([{em:'😐',w:'<b>Quiero</b> un café.',tr:'directo'},{em:'🙂',w:'¿<b>Me da</b> un café?',tr:'normal'},{em:'😊',w:'<b>Quisiera</b> un café.',tr:'amable'},{em:'🤝',w:'¿<b>Podría</b> darme…?',tr:'muy amable'}]),
     rec:'quiero → <b>quisiera</b> · puedo → <b>podría</b>'}),
   ()=>({t:'En inglés igual',html:tarjetasUno([{em:'😐',w:'I <b>want</b>…',tr:'suena brusco con desconocidos'},{em:'😊',w:'I<b>’d like</b>…',tr:'quisiera'},{em:'🙂',w:'<b>Can</b> I have…?',tr:'¿me da…?'},{em:'🤝',w:'<b>Could</b> I…?',tr:'¿podría…?'}])+
     neuro('en una tienda o un café, cambia <b>I want</b> por <b>I’d like</b>. Es el truco más útil de hoy.'),
     rec:'I want → <b>I’d like</b>',res:['Can I…?','Could I…?','I’d like…']})],
  [()=>({t:'Can I have…? I’d like…',html:tarjetasUno([{id:'TI-08',em:'☕',w:'<b>Can I have</b> a coffee, please?',tr:'¿Me da un café, por favor?',say:'Can I have a coffee, please?'},{id:'TI-10',em:'🍲',w:'<b>I’d like</b> the soup, please.',tr:'Quisiera la sopa, por favor.',say:"I'd like the soup, please."}])+
     formula([{t:'I <em>would</em> like'},'=',{t:'I<em>’d</em> like',res:1}])+
     ojo('<b>I like</b> soup = me gusta la sopa. <b>I’d like</b> soup = quisiera sopa.'),
     rec:'Can I have + <b>cosa</b> · I’d like + <b>cosa</b>'}),
   ()=>({t:'Pedir permiso: Could I…?',html:formula([{t:'<em>Could I</em>'},'+',{t:'try',s:'verbo'},'+',{t:'these shoes on?'}])+
     tarjetasUno([{id:'TI-11',em:'👟',w:'<b>Could I try</b> these shoes on?',tr:'¿Podría probarme estos zapatos?',say:'Could I try these shoes on?'}])+
     ex('<b>Can I pay</b> by card?','¿Puedo pagar con tarjeta?')+ex('Of course! · Sure! · I’m sorry, no.','¡Claro! · ¡Claro! · Lo siento, no.'),
     rec:'Can, Could + I + <b>verbo</b>',res:['I’d like the…','Could I try…?','Of course!']})],
  [()=>({t:'Would you like…?',html:formula([{t:'<em>Would you like</em>'},'+',{t:'some cake?'}])+
     tarjetasUno([{id:'GIF-TI-01',em:'🍰',w:'<b>Would you like</b> some cake? — Yes, please.',tr:'¿Quieres torta? — Sí, por favor.',say:'Would you like some cake? Yes, please.'}])+
     ex('<b>Would you like to</b> sit down?','¿Quiere sentarse?'),
     rec:'+ cosa: like <b>some cake</b> · + acción: like <b>to</b> sit'}),
   ()=>({t:'Aceptar o decir que no',html:dlg([{id:'adelaida',en:'Would you like some coffee?',es:'¿Quieres café?'},{id:'joe',me:1,en:'<b>Yes, please.</b>',es:'Sí, por favor.'},{id:'adelaida',en:'And you, Yoel?',es:'¿Y tú, Yoel?'},{id:'yoel',me:1,en:'<b>No, thank you.</b> I’m fine.',es:'No, gracias. Así estoy bien.'}])+
     neuro('aceptar es <b>Yes, please</b>. Si dices solo «Thank you», no se sabe si es sí o no.'),
     rec:'✅ Yes, <b>please</b> · ❌ No, <b>thank you</b>',res:['Would you like…?','Yes, please.','No, thank you.']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Me gustaría','«<b>Me gustaría</b> un té.»','me','<b>I’d like</b> a tea.','con I',"I'd like a tea.")+vsRow('2 · ¿Me da…?','«¿<b>Me da</b> una bolsa?»','dar','<b>Can I have</b> a bag?','have, no «give me»','Can I have a bag?')+vsRow('3 · Aceptar','«Sí, <b>gracias</b>.»','gracias','Yes, <b>please</b>.','please','Yes, please.')+
     ojo('<span class="no">Give me a coffee.</span> suena a orden → <b>Can I have</b> a coffee, please?'),
     rec:'I like = me gusta · I<b>’d</b> like = me gustaría'})],
  [()=>({t:'En el café',html:dlg([{em:'🤵',en:'Hello! What <b>would you like</b>?',es:'¡Hola! ¿Qué desea?'},{id:'ariela',me:1,en:'<b>I’d like</b> the soup, please.',es:'Quisiera la sopa, por favor.'},{em:'🤵',en:'<b>Would you like</b> anything to drink?',es:'¿Desea algo de tomar?'},{id:'ariela',me:1,en:'<b>Can I have</b> some water? Thank you.',es:'¿Me da agua? Gracias.'}]),
     rec:'What would you like? → <b>I’d like</b>…'}),
   ()=>({t:'Pedir la cuenta y más',html:tarjetasUno([{em:'🧾',w:'<b>Can I have</b> the bill, please?',tr:'¿Me trae la cuenta, por favor?',say:'Can I have the bill, please?'},{em:'🚻',w:'<b>Can I use</b> the bathroom?',tr:'¿Puedo usar el baño?',say:'Can I use the bathroom?'},{em:'🔁',w:'<b>Could you</b> repeat that, please?',tr:'¿Podría repetir, por favor?',say:'Could you repeat that, please?'}])+
     neuro('<b>Could I</b> = pido hacer algo yo. <b>Could you</b> = te pido que lo hagas tú.'),
     rec:'Could <b>I</b>…? (yo) · Could <b>you</b>…? (tú)',res:['the bill, please','Could you repeat?']})]
 ],
 stepQ:[[],
  [Q1('ask',{ctx:fig('TI-08','☕'),q:F('Joe quiere un café. ¿Cuál es amable?')},op('Can I have a coffee, please?',['Give me a coffee.','Suena a orden.'],['I want coffee now.','Suena brusco.']),'<b>Can I have</b>…, please?'),
   Q1('like',{ctx:fig('TI-10','🍲'),s:'I’m ready to order. I___ the soup, please.'},op('’d like',['like','<b>I like</b> = me gusta. Para pedir: <b>I’d like</b>.'],['’m like','Es I would like = <b>I’d like</b>.']),'pedir → I<b>’d like</b>.',{tr:'Ya voy a pedir. Quisiera la sopa, por favor.'}),
   Q1('perm',{ctx:fig('TI-11','👟'),s:'Could I ___ these shoes on?'},op('try',['to try','Después de could, <b>sin to</b>.'],['trying','Después de could, verbo solo.']),'could + <b>try</b>.',{tr:'¿Podría probarme estos zapatos?'})],
  [Q1('offer',{ctx:fig('TI-09','🍰'),s:'___ you like some cake?'},op('Would',['Do','<b>Do you like</b> = ¿te gusta? Para ofrecer: <b>Would</b>.'],['Are','Para ofrecer: <b>Would</b>.']),'ofrecer → <b>Would you like</b>…?',{tr:'¿Quieres torta?'}),
   Q1('accept',{q:F('Would you like some water? (Tienes mucha sed.)')},op('Yes, please.',['Yes, I like.','Para aceptar: <b>Yes, please</b>.'],['No, thank you.','Tienes sed: acepta.']),'aceptar → <b>Yes, please.</b>',{tr:'¿Quieres agua?'}),
   Q1('offer',{s:'Would you like ___ sit down?'},op('to',['—','Con una acción: like <b>to</b> sit.'],['some','<b>some</b> va con cosas.']),'acción → like <b>to</b> + verbo.',{tr:'¿Quiere sentarse?'})],
  [Q1('like',hoy('¿Cuál significa «Me gusta el té»?'),op('I like tea.',['I’d like tea.','Eso es «Quisiera té».'],['I’d like to tea.','<b>to</b> va con verbos.']),'gusto → <b>I like</b>.'),
   Q1('ask',hoy('¿Cómo se dice «¿Me da una bolsa?»?'),op('Can I have a bag, please?',['Do you give me a bag?','Se pide con <b>Can I have</b>.'],['Me give a bag, please?','Se pide con <b>Can I have</b>.']),'¿me da? → <b>Can I have</b>…?'),
   Q1('accept',hoy('¿Cómo se dice «Sí, gracias» para aceptar?'),op('Yes, please.',['Yes, thanks you.','Para aceptar se dice <b>please</b>.'],['Yes, for favor.','«por favor» es <b>please</b>.']),'aceptar → Yes, <b>please</b>.')],
  [Q1('real',{q:F('El mesero pregunta: «What would you like?» ¿Qué respondes?')},op('I’d like the chicken, please.',['Yes, I would.','Pide un dato: qué quieres comer.'],['I like chicken every day.','Eso habla de tus gustos.']),'What would you like? → <b>I’d like</b>…'),
   Q1('perm',hoy('No escuchaste bien. ¿Qué dices?'),op('Could you repeat that, please?',['Could I repeat that, please?','Eso dice que <b>tú</b> vas a repetir.'],['Repeat!','Suena a orden.']),'que lo haga el otro → <b>Could you</b>…?'),
   {type:'chips',tag:'real',q:F('Arma el pedido: «¿Me trae la cuenta, por favor?»'),chunks:['Can','I','have','the bill','please'],ans:'Can I have the bill please',punct:'?',why:F('<b>Can I have</b> + the bill, please?')}]
 ],
 test:[
  G1('ask',{s:'___ I have the menu, please?'},op('Can',['Do','Para pedir: <b>Can I have</b>.'],['Would','<b>Would</b> va con you like. Aquí: <b>Can I</b>.']),'pedir → <b>Can I have</b>…?',{tr:'¿Me da la carta, por favor?'}),
  G1('like',{s:'She’s in a shop. She says: «I___ a blue bag, please.»'},op('’d like',['like','Está pidiendo: <b>I’d like</b>.'],['’m liking','Es I would like = <b>I’d like</b>.']),'pedir → I<b>’d like</b>.',{tr:'Está en una tienda. Dice: «Quisiera una bolsa azul, por favor».'}),
  G1('offer',{s:'Would you like ___ our new juice?'},op('to try',['try','Con una acción: like <b>to</b> try.'],['trying','Con would like va <b>to</b> + verbo.']),'acción → <b>to try</b>.',{tr:'¿Le gustaría probar nuestro nuevo jugo?'}),
  G1('perm',{s:'Could I ___ your phone, please?'},op('use',['to use','Sin <b>to</b>.'],['uses','Verbo solo.']),'could + <b>use</b>.',{tr:'¿Podría usar tu teléfono, por favor?'}),
  G1('accept',{q:F('Would you like more rice? (Ya estás lleno.)')},op('No, thank you. I’m full.',['No, please.','Para decir que no: <b>No, thank you</b>.'],['Yes, please.','Ya estás lleno.']),'no → No, <b>thank you</b>.',{tr:'¿Quieres más arroz?'}),
  G1('like',hoy('«Do you like coffee?» pregunta…'),op('si te gusta el café',['si quieres un café ahora','Eso es <b>Would</b> you like a coffee?']),'<b>Do</b> you like = ¿te gusta?'),
  R1('real',{ctx:()=>noteCtx('🍽️ Menú del día','Soup or salad<br>Chicken or fish<br>Juice'),q:F('Quieres ensalada y pescado. ¿Qué dices?')},op('I’d like the salad and the fish, please.',['I’d like the soup and the fish, please.','<b>soup</b> es sopa. Ensalada es <b>salad</b>.'],['I like salad and fish.','Eso dice que te gustan, no los pides.']),'ensalada → <b>salad</b>, pescado → <b>fish</b>.'),
  R1('perm',{ctx:()=>noteCtx('🛍️ Tienda de zapatos','Ves unos zapatos bonitos. Quieres saber si te quedan.'),q:F('¿Qué le dices al vendedor?')},op('Could I try these on?',['How much are these?','Eso pregunta el precio.'],['Would you like these shoes?','Eso es ofrecer. Tú eres el cliente.']),'probarse → <b>try on</b>.'),
  R1('offer',{ctx:()=>chatCtx('Llega una visita a tu casa',[{id:'joe',en:'Hello! It’s very hot today.',es:'¡Hola! Hoy hace mucho calor.'}]),q:F('¿Qué le ofreces?')},op('Would you like some cold water?',['Do you like some cold water?','Para ofrecer: <b>Would</b> you like.'],['Can I have some cold water?','Eso es pedir para ti.']),'ofrecer → <b>Would you like some</b>…?'),
  R1('real',oye('Could I try these shoes on?'),opi(['TI-11','Probarse zapatos'],['TI-08','Pedir un café','Escuchaste <b>try these shoes on</b> = probarme estos zapatos.']),'<b>try on</b> = probarse.')
 ],
 tags:{ask:[F('Can I have…?'),1],like:[F('I like o I’d like'),1],perm:[F('Could I…? Could you…?'),1],offer:[F('Would you like…?'),2],accept:[F('Yes, please · No, thank you'),2],real:[F('en el café y la tienda'),4]},
 matome:()=>tarjetasUno([{id:'TI-08',em:'☕',w:'<b>Can I have</b> a coffee, please?',tr:'pedir una cosa',say:'Can I have a coffee, please?'},{id:'TI-10',em:'🍲',w:'<b>I’d like</b> the soup, please.',tr:'quisiera',say:"I'd like the soup, please."},{id:'TI-11',em:'👟',w:'<b>Could I</b> try these shoes on?',tr:'pedir permiso',say:'Could I try these shoes on?'},{id:'TI-09',em:'🍰',w:'<b>Would you like</b> some cake?',tr:'ofrecer',say:'Would you like some cake?'}])+ojo('I like = me gusta · I<b>’d</b> like = quisiera')+enRes('Yes, please','No, thank you')+neuro('imagina que estás en un café: pide algo de comer, algo de tomar y la cuenta.')
};
LEVELS.mine={key:'mine',label:'A1 · 🛍️ Shopping',topic:'Mine, yours, whose',pass:78,rate:0.85,
 steps:[{name:F('En español','In Spanish')},{name:F('Whose…? y ’s','Whose…? and ’s')},{name:F('mine, yours, hers…')},{name:F('Español vs inglés','Spanish vs English')},{name:F('¿Cómo se usa?','How is it used?')}],
 slides:[
  [()=>({t:'Mi taza, la mía',html:lines(['En español tenemos dos formas: <span class="k">mi</span> taza y la <span class="k">mía</span>.'])+
     tarjetasUno([{id:'TI-13',em:'☕',w:'Esta es <b>mi</b> taza.',tr:'con la cosa'},{id:'TI-13',em:'☕',w:'Esta es <b>mía</b>. Esa es <b>tuya</b>.',tr:'sin repetir la cosa'}]),
     rec:'mi taza → la <b>mía</b>'}),
   ()=>({t:'En inglés también',html:formula([{t:'<em>my</em> cup',s:'mi taza'},'→',{t:'<em>mine</em>',s:'mía',res:1}])+
     neuro('en español cambia mío, mía, míos, mías. En inglés <b>mine</b> no cambia nunca.'),
     rec:'my + cosa · <b>mine</b> solo',res:['my cup','mine']})],
  [()=>({t:'¿De quién es?',html:formula([{t:'<em>Whose</em>'},'+',{t:'bag'},'+',{t:'is this?'}])+
     tarjetasUno([{id:'GIF-TI-02',em:'👜',w:'<b>Whose</b> bag is this? — It’s <b>Ariela’s</b>.',tr:'¿De quién es este bolso? — Es de Ariela.',say:"Whose bag is this? It's Ariela's."}])+
     ex('<b>Whose</b> keys are these? — They’re <b>Joe’s</b>.','¿De quién son estas llaves? — Son de Joe.'),
     rec:'Whose + cosa + <b>is this? / are these?</b>'}),
   ()=>({t:'’s con uno y con varios',html:tarjetasUno([{em:'👦',w:'my brother<b>’s</b> room',tr:'el cuarto de mi hermano (uno)',say:"my brother's room"},{em:'👬',w:'my brothers<b>’</b> room',tr:'el cuarto de mis hermanos (varios)',say:"my brothers' room"},{em:'👧',w:'the children<b>’s</b> room',tr:'el cuarto de los niños (sin -s: normal)',say:"the children's room"}])+
     ojo('suenan igual. La diferencia está al <b>escribir</b>: dónde va el apóstrofo.'),
     rec:'uno → <b>’s</b> · varios con -s → <b>s’</b>',res:['Whose…?','Ariela’s','my brothers’']})],
  [()=>({t:'La cosa desaparece',html:tarjetasUno([{id:'TI-13',em:'☕',w:'This cup is <b>mine</b>. That one is <b>yours</b>.',tr:'Esta taza es mía. Esa es tuya.',say:'This cup is mine. That one is yours.'},{id:'TI-14',em:'🚲',w:'The red bike is <b>hers</b>. The blue one is <b>his</b>.',tr:'La bicicleta roja es de ella. La azul es de él.',say:'The red bike is hers. The blue one is his.'}])+
     lines(['<span class="k">one</span> evita repetir: the blue <b>one</b> = la azul.']),
     rec:'mine, yours, his, hers van <b>solos</b>'}),
   ()=>({t:'Las parejas',html:`<div class="ctx"><table><tr><th>con cosa</th><th>sola</th><th></th></tr>${[['my','mine','mío, mía'],['your','yours','tuyo, tuya'],['his','his','de él'],['her','hers','de ella'],['our','ours','nuestro'],['their','theirs','de ellos']].map(r=>`<tr><td>${r[0]} book</td><td><b class="mk">${r[1]}</b> ${SAY(r[1])}</td><td>${r[2]}</td></tr>`).join('')}</table></div>`+
     neuro('casi todas agregan <b>-s</b>. Solo <b>mine</b> es rebelde, y <b>his</b> ya tenía la s.'),
     rec:'your<b>s</b> · her<b>s</b> · our<b>s</b> · their<b>s</b>',res:['mine','yours','his · hers','ours · theirs']})],
  [()=>({t:'Cuidado con estas',html:vsRow('1 · Sin «the»','«es <b>la</b> mía»','con «la»','it’s <b>mine</b>','sin the',"it's mine")+vsRow('2 · Sin apóstrofo','«es de ella»','','it’s <b>hers</b>','no: her’s',"it's hers")+vsRow('3 · Su','«Es <b>su</b> casa.»','¿de quién?','<b>his</b> · <b>her</b> · <b>their</b> house','más claro','his house. her house. their house.')+
     ojo('<b>Whose</b> = de quién. <b>Who’s</b> = who is. ¡Suenan igual!'),
     rec:'<span class="no">the mine</span> · <span class="no">her’s</span> → mine · hers'})],
  [()=>({t:'Objetos perdidos',html:dlg([{id:'joe',en:'Excuse me. <b>Is this yours?</b>',es:'Disculpe. ¿Esto es suyo?'},{id:'adelaida',me:1,en:'No, it isn’t <b>mine</b>. I think it’s <b>hers</b>.',es:'No, no es mío. Creo que es de ella.'},{id:'ariela',me:1,en:'Yes, it’s <b>mine</b>. Thank you!',es:'Sí, es mío. ¡Gracias!'}]),
     rec:'<b>Is this yours?</b> = ¿Esto es tuyo?'}),
   ()=>({t:'Comparar sin repetir',html:ex('My phone is old. <b>Yours</b> is new.','Mi celular es viejo. El tuyo es nuevo.')+ex('Our house is small. <b>Theirs</b> is bigger.','Nuestra casa es pequeña. La de ellos es más grande.')+neuro('también: <b>a friend of mine</b> = un amigo mío.'),
     rec:'Yours is new = <b>el tuyo</b> es nuevo',res:['Is this yours?','a friend of mine']})]
 ],
 stepQ:[[],
  [Q1('whose',{ctx:fig('TI-12','👜'),s:'___ bag is this? — It’s Ariela’s.'},op('Whose',['Who’s','<b>Who’s</b> = who is. «De quién» es <b>Whose</b>.'],['Who','«De quién» es <b>Whose</b>.']),'¿de quién? → <b>Whose</b>.',{tr:'¿De quién es este bolso? — Es de Ariela.'}),
   Q1('s',{s:'Whose keys are these? — They’re ___.'},op('Joe’s',['Joe','Falta <b>’s</b>: de Joe.'],['of Joe','Con personas: Joe<b>’s</b>.']),'de Joe → <b>Joe’s</b>.',{tr:'¿De quién son estas llaves? — Son de Joe.'}),
   Q1('s',hoy('Tienes dos hermanas y comparten cuarto. ¿Cómo lo escribes?'),op('my sisters’ room',['my sister’s room','Eso es una sola hermana.'],['my sisters room','Falta el apóstrofo: sisters<b>’</b>.']),'varias → sisters<b>’</b>.')],
  [Q1('mine',{ctx:fig('TI-13','☕'),s:'This cup is ___. That one is yours.'},op('mine',['my','<b>my</b> necesita la cosa: my cup.'],['the mine','Sin <b>the</b>.']),'sola → <b>mine</b>.',{tr:'Esta taza es mía. Esa es tuya.'}),
   Q1('hers',{ctx:fig('TI-14','🚲'),s:'The red bike is Giuliana’s. It’s ___.'},op('hers',['her','<b>her</b> necesita la cosa: her bike.'],['his','Giuliana es ella: <b>hers</b>.']),'de ella → <b>hers</b>.',{tr:'La bicicleta roja es de Giuliana. Es de ella.'}),
   Q1('mine',hoy('«Their car» sin repetir car es…'),op('theirs',['their','Solo va con s: their<b>s</b>.'],['them','<b>them</b> es «a ellos».']),'their car → <b>theirs</b>.')],
  [Q1('trap',hoy('¿Cómo se dice «Es la mía»?'),op('It’s mine.',['It’s the mine.','Sin <b>the</b>.'],['It’s my.','<b>my</b> necesita una cosa.']),'la mía → <b>mine</b>.'),
   Q1('whose',{s:'___ that woman? — She’s my teacher.'},op('Who’s',['Whose','Pregunta <b>quién es</b>: Who is.'],['Who','Falta <b>is</b>: Who’s.']),'¿quién es? → <b>Who’s</b>.',{tr:'¿Quién es esa mujer? — Es mi profesora.'}),
   Q1('trap',hoy('¿Cuál está bien escrita?'),op('This book is hers.',['This book is her’s.','<b>hers</b> no lleva apóstrofo.'],['This book is her.','<b>her</b> necesita la cosa.']),'<b>hers</b>, sin apóstrofo.')],
  [Q1('real',hoy('Encuentras un paraguas al lado de un señor. ¿Qué le dices?'),op('Excuse me. Is this yours?',['Excuse me. Is this your?','<b>your</b> necesita la cosa: yours.'],['Excuse me. Whose are you?','Eso no tiene sentido: ¿de quién eres?']),'¿es suyo? → <b>Is this yours?</b>'),
   Q1('mine',{s:'My house is near the river. ___ is near the park. (la de ellos)'},op('Theirs',['Their','Va sola: their<b>s</b>.'],['There','<b>There</b> es «allí».']),'la de ellos → <b>Theirs</b>.',{tr:'Mi casa está cerca del río. La de ellos está cerca del parque.'}),
   {type:'chips',tag:'whose',q:F('Arma la pregunta: «¿De quién es este libro?»'),chunks:['Whose','book','is','this'],ans:'Whose book is this',punct:'?',why:F('<b>Whose</b> + cosa + is this?')}]
 ],
 test:[
  G1('whose',{s:'___ shoes are these?'},op('Whose',['Who’s','Who’s = who is.'],['Which’s','«De quién» es <b>Whose</b>.']),'¿de quién? → <b>Whose</b>.',{tr:'¿De quién son estos zapatos?'}),
  G1('mine',{s:'Is this your pen? — No, it isn’t ___.'},op('mine',['my','Sin la cosa: <b>mine</b>.'],['me','<b>me</b> es «a mí».']),'sola → <b>mine</b>.',{tr:'¿Este es tu lapicero? — No, no es mío.'}),
  G1('hers',{ctx:fig('TI-14','🚲'),s:'The blue bike is Yoel’s. It’s ___.'},op('his',['hers','Yoel es él: <b>his</b>.'],['him','<b>him</b> es «a él».']),'de él → <b>his</b>.',{tr:'La bicicleta azul es de Yoel. Es de él.'}),
  G1('s',{s:'The ___ toys are in the box. (varios niños)'},op('children’s',['childrens’','children ya es plural sin s: children<b>’s</b>.'],['children','Falta <b>’s</b>.']),'children + <b>’s</b>.',{tr:'Los juguetes de los niños están en la caja.'}),
  G1('trap',hoy('Elige la correcta.'),op('Our car is old. Theirs is new.',['Our car is old. The theirs is new.','Sin <b>the</b>.'],['Our car is old. Their is new.','Sola: their<b>s</b>.']),'<b>Theirs</b>, sin the.'),
  G1('mine',{s:'That isn’t ___ bag. Mine is black.'},op('my',['mine','Con la cosa (bag): <b>my</b>.'],['the my','Sin <b>the</b>.']),'my + <b>bag</b>.',{tr:'Ese no es mi bolso. El mío es negro.'}),
  R1('real',{ctx:()=>chatCtx('Mensaje de Adelaida',[{id:'adelaida',en:'There’s a purple cup in the office. It’s not Joe’s. His is blue.',es:'Hay una taza morada en la oficina. No es de Joe. La de él es azul.'}]),q:F('¿De qué color es la taza de Joe?')},op('Azul',['Morada','Dice <b>It’s not Joe’s</b>.'],['No lo dice','Sí: <b>His is blue</b> = la de él.']),'<b>His</b> is blue → la de Joe.'),
  R1('hers',{ctx:()=>tableCtx('🧳 Maletas en el terminal',['','Color'],[['Giuliana','🔵 blue'],['Yoel','🟣 purple'],['Lillibella','🩷 pink']]),q:F('Hay una maleta rosada. ¿Qué dices?')},op('It’s Lillibella’s.',['It’s Yoel’s.','La de Yoel es <b>purple</b> = morada.'],['It’s Lillibella.','Eso dice «Es Lillibella». Falta <b>’s</b>.']),'pink → <b>Lillibella’s</b>.'),
  R1('whose',{ctx:()=>noteCtx('📦 Aviso','Whose phone is this? Black, on the table in room 3. Ask Ariela.'),q:F('El celular es tuyo. ¿Qué le dices a Ariela?')},op('The black phone is mine.',['The black phone is yours.','<b>yours</b> diría que es de ella.'],['The black phone is my.','Solo: <b>mine</b>.']),'es mío → <b>mine</b>.'),
  R1('mine',oye('This cup is mine. That one is yours.','Escucha a Adelaida. ¿Cuál es la taza de ella?'),op('La que tiene en la mano',['La que está lejos','<b>That one is yours</b> = esa es tuya. La de ella es <b>this cup</b>.']),'<b>This</b> cup is mine → la cercana.',{ctx:fig('TI-13','☕')})
 ],
 tags:{whose:[F('Whose…? y Who’s…?'),1],s:[F('’s con uno y con varios'),1],mine:[F('my cup → mine'),2],hers:[F('his y hers'),2],trap:[F('sin the, sin apóstrofo'),3],real:[F('Is this yours?'),4]},
 matome:()=>formula([{t:'<em>Whose</em> bag'},'+',{t:'is this?'}])+tarjetas([{id:'TI-12',em:'👜',w:'It’s <b>Ariela’s</b>.',tr:'es de Ariela',say:"It's Ariela's."},{id:'TI-13',em:'☕',w:'<b>mine</b> · <b>yours</b>',tr:'mía · tuya',say:'mine. yours.'},{id:'TI-14',em:'🚲',w:'<b>hers</b> · <b>his</b>',tr:'de ella · de él',say:'hers. his.'},{em:'🏠',w:'<b>ours</b> · <b>theirs</b>',tr:'nuestra · de ellos',say:'ours. theirs.'}])+ojo('<span class="no">the mine</span> · <span class="no">her’s</span> → <b>mine</b> · <b>hers</b>.')+enRes('my + cosa','mine solo','Is this yours?')+neuro('señala 4 cosas y di de quién son: <b>It’s mine</b>, <b>It’s hers</b>…')
};

