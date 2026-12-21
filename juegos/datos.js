/* Contenido de los juegos.
   {a} = quien tiene el turno · {b} = la otra persona.
   Los textos van por nivel: [suave, picante, fuego]. Un número al final son los segundos del cronómetro.
   rol: s = giros sorpresa · posiciones: v = variante, r = ritmo. */
const DATOS = {
 "desafios": [
  [
   ["c", "Besa la palma de la mano de {b} y sube despacio hasta el codo.", 30],
   ["c", "Abraza a {b} por la espalda y respirad al mismo ritmo.", 60],
   ["c", "Acaricia el pelo de {b} mientras cierra los ojos.", 60],
   ["c", "Da a {b} un beso en la frente, otro en la nariz y otro donde elija."],
   ["d", "Dile a {b} al oído tres cosas que te enamoran de su forma de ser."],
   ["d", "Cuenta el momento exacto en que {b} empezó a gustarte."],
   ["d", "Describe con todo detalle el mejor beso que os habéis dado."],
   ["d", "Mirad a los ojos del otro sin hablar. Quien se ría primero, debe un beso.", 60],
   ["t", "Bailad una canción lenta sin separaros ni un centímetro.", 120],
   ["t", "Escribe una palabra con el dedo en la espalda de {b}. Si la adivina, elige premio."],
   ["t", "Dale a {b} un masaje en los hombros con las manos templadas.", 90],
   ["p", "{b} elige una canción y tú tienes que cantársela al oído.", 30],
   ["p", "Hasta tu próximo turno, {b} decide dónde pones las manos."],
   ["c", "Entrelaza tus dedos con los de {b} y besa uno por uno los nudillos."],
   ["c", "Con la punta de la nariz, dibuja el perfil de {b} de la frente a la barbilla.", 30],
   ["c", "Túmbate con la cabeza en el pecho de {b} y cuenta veinte latidos."],
   ["c", "Un beso en cada párpado, y el tercero donde pida {b}."],
   ["c", "Quitaos los zapatos y jugad con los pies del otro bajo la misma manta.", 60],
   ["d", "Termina esta frase mirando a {b}: «Contigo aprendí a…»."],
   ["d", "Elige un lunar, una cicatriz o un gesto de {b} y explica por qué te gusta tanto."],
   ["d", "Cuéntale a {b} cómo sería vuestro domingo perfecto, de la mañana a la noche."],
   ["d", "Di en voz alta el mensaje que nunca te atreviste a enviarle al principio."],
   ["t", "Haced una foto mental: diez segundos mirándoos y luego, con los ojos cerrados, describe a {b}.", 10],
   ["t", "Reto de cocina: improvisa un bocado para {b} con lo primero que encuentres en la nevera."],
   ["t", "Piedra, papel o tijera al mejor de tres. Quien gane recibe un abrazo larguísimo."],
   ["t", "Sin hablar, invita a {b} a bailar en el pasillo. Vosotros sois la orquesta.", 60],
   ["t", "Esconde un beso: piensa un sitio de tu cara y {b} tiene tres intentos para encontrarlo."],
   ["p", "Esta ronda la dirige {b}: te peina, te coloca y te hace posar como en un retrato antiguo."],
   ["p", "Pide permiso con mucha educación para besar a {b}. Hasta que no suene convincente, no hay beso."],
   ["p", "A partir de ahora y durante dos rondas, cada vez que {b} diga tu nombre le debes un beso."]
  ],
  [
   ["c", "Besa el cuello de {b} muy despacio, sin usar las manos.", 45],
   ["c", "Recorre la espalda de {b} con la yema de los dedos, por debajo de la ropa.", 60],
   ["c", "Acércate a un milímetro de los labios de {b} y aguanta sin besar.", 30],
   ["c", "Besa a {b} como si fuera la primera vez.", 45],
   ["d", "Susúrrale a {b} qué te apetece hacer esta noche, sin decir ninguna palabra atrevida."],
   ["d", "Confiesa qué prenda de {b} te hace perder la cabeza y por qué."],
   ["d", "Dile a {b} qué parte de su cuerpo miras cuando no se da cuenta."],
   ["t", "Quítale una prenda a {b} usando solo los dientes."],
   ["t", "Pasa un cubito de hielo por la nuca de {b} y sigue el rastro con besos.", 45],
   ["t", "Venda los ojos a {b} y dale cinco besos en sitios que no se espere."],
   ["p", "{b} te da tres órdenes. Cumple dos y niégate a una."],
   ["p", "Durante un minuto {b} no puede moverse, hagas lo que hagas.", 60],
   ["p", "Siéntate en el regazo de {b} y cuéntale un secreto."],
   ["c", "Desliza dos dedos por la cintura del pantalón o la falda de {b}, de cadera a cadera, sin ir más allá.", 30],
   ["c", "Aparta el pelo de {b}, respira junto a su nuca y espera a que se estremezca.", 30],
   ["c", "Besa a {b} en el hombro, baja el tirante o el cuello de la camisa y sigue por ahí.", 45],
   ["c", "Pon la mano de {b} sobre tu corazón y luego llévala donde más te apetezca."],
   ["d", "Narra como si fuera una película la primera noche que pasasteis juntos."],
   ["d", "Elige: ¿sofá, ducha o encimera? Defiende tu respuesta con argumentos."],
   ["d", "Cuéntale a {b} qué pensaste la última vez que le viste salir de la ducha."],
   ["d", "Ponle nota del uno al diez a tus ganas ahora mismo y di qué haría falta para llegar al once."],
   ["t", "Strip a cara o cruz: tres lanzamientos y cada fallo cuesta una prenda."],
   ["t", "Desabrocha la ropa de {b} mientras le mantienes la mirada. Si la apartas, vuelves a abrochar."],
   ["t", "Llevad el juego a la cocina: {b} se sienta en la encimera y tú te quedas entre sus rodillas.", 60],
   ["t", "Beso con cuenta atrás: diez segundos, luego nueve, luego ocho… y al llegar a cero, parad en seco."],
   ["t", "Prueba de ropa: ponte una prenda de {b} sin nada debajo y desfila hasta el espejo."],
   ["p", "Decide en qué parte del sofá se sienta {b}, cómo pone las piernas y dónde deja las manos."],
   ["p", "Ordena a {b} que te quite algo. Tiene que preguntar «¿puedo?» antes de tocar."],
   ["p", "{b} te guía con una sola palabra: «más». Todo lo demás está en silencio.", 60],
   ["p", "Contra la puerta del dormitorio, {b} elige si el beso es tierno o con hambre.", 45]
  ],
  [
   ["c", "Elige un punto del cuerpo de {b} y dedícale un minuto entero de besos.", 60],
   ["c", "Recorre con los labios el camino del cuello al ombligo de {b}.", 60],
   ["c", "Acaricia a {b} donde te pida, pero parando justo cuando más le guste.", 60],
   ["d", "Cuéntale a {b} una fantasía que nunca le hayas contado."],
   ["d", "Describe al oído, paso a paso, cómo quieres que acabe la noche.", 60],
   ["d", "Pídele a {b} algo que te dé un poco de vergüenza pedir."],
   ["t", "Desnuda a {b} al ritmo de una canción. Está prohibido correr.", 120],
   ["t", "Masaje con aceite por todo el cuerpo de {b}. Tú decides por dónde empezar.", 180],
   ["t", "Con las manos a la espalda, tienes un minuto para hacer perder la cabeza a {b}.", 60],
   ["p", "{b} manda durante tres minutos. Todo vale dentro de lo que os apetezca a los dos.", 180],
   ["p", "Sujeta con suavidad las muñecas de {b} y bésale donde quieras.", 60],
   ["p", "Quien tenga más ropa puesta pierde dos prendas ahora mismo."],
   ["c", "Baja por la columna de {b} con la boca, vértebra a vértebra, hasta donde empieza lo interesante.", 60],
   ["c", "Junta tu cuerpo desnudo al de {b} bajo las sábanas y quedaos quietos hasta que alguien no aguante.", 90],
   ["c", "Con las uñas, muy suave, sube por la cara interna de los muslos de {b} y vuelve a bajar.", 45],
   ["c", "Alterna boca y manos sobre {b}: diez segundos cada una, sin avisar del cambio.", 60],
   ["c", "Bajo el agua caliente de la ducha, enjabona a {b} sin dejarte ni un rincón.", 180],
   ["d", "Pregunta a {b} «¿así o más despacio?» hasta encontrar la respuesta exacta.", 90],
   ["d", "Dile a {b} con palabras claras qué quieres que te haga antes de que acabe la hora."],
   ["d", "Recuerda en voz alta la vez que más ruido hicisteis. Con detalles."],
   ["d", "Haz a {b} tres preguntas sobre su placer que solo se contesten con «sí», «no» o «enséñame»."],
   ["t", "Espejo grande, luz baja: colócate detrás de {b} y que mire todo lo que haces.", 90],
   ["t", "Carrera de ropa: quien acabe antes sin nada encima elige dónde y cómo seguís."],
   ["t", "Traza con aceite un camino sobre {b} y recórrelo con todo el cuerpo, no solo con las manos.", 120],
   ["t", "Elegid una habitación donde nunca haya pasado nada. Tenéis tres minutos para estrenarla.", 180],
   ["t", "Silencio total: provoca a {b} hasta que se le escape un sonido.", 90],
   ["p", "Túmbate y dale a {b} el mando absoluto de tus manos. Las lleva donde quiera.", 60],
   ["p", "Pon a {b} de espaldas contra la pared y decide cuánto tarda en darse la vuelta.", 60],
   ["p", "Marca el ritmo con la voz: {b} solo se mueve cuando dices «ahora».", 60],
   ["p", "Siéntate a horcajadas sobre {b}. Prohibido besaros hasta que lo pida por favor.", 60]
  ]
 ],
 "verdad": [
  ["¿Qué fue lo primero que pensaste al verme?", "¿Qué gesto mío te derrite sin que yo lo sepa?", "¿Cuál es tu recuerdo favorito de los dos?", "¿Qué canción te recuerda a mí y por qué?", "¿En qué momento supiste que esto iba en serio?", "¿Qué te gustaría que hiciéramos más a menudo?", "¿Cuál ha sido nuestra mejor cita?", "¿Qué te da ternura de mí?", "¿Qué viaje sueñas con hacer conmigo?", "¿Qué detalle mío no olvidarás nunca?", "¿Cuál es tu forma preferida de que te abrace?", "¿Qué has contado de mí a tus amigos?", "¿Qué olor asocias siempre conmigo?", "Si volviéramos a empezar, ¿qué primera cita me prepararías?", "¿Qué costumbre nuestra echarías de menos en una semana sin vernos?", "¿Cuándo fue la última vez que me miraste y pensaste «qué suerte»?", "¿A quién le hablaste de mí primero y qué le dijiste?", "De todas nuestras fotos, ¿cuál enmarcarías?", "¿Qué has aprendido del amor desde que estamos juntos?", "¿Cuál es la mentirijilla más tonta que me has contado?", "¿Prefieres que te sorprenda con un plan o con una carta?", "¿En qué nos parecemos más de lo que admitimos?", "Dime algo mío que al principio te desconcertaba y ahora te encanta.", "¿Qué plato te gustaría que cocináramos a medias?", "Si tuviéramos un día entero sin móviles, ¿cómo lo llenarías?", "¿Cuándo te has sentido más en equipo conmigo?", "¿Qué piropo te gustaría escuchar más a menudo?", "¿Qué te imaginas que haremos dentro de diez años un viernes como hoy?", "¿Hubo un momento en que casi no nos conocemos?", "¿Qué canción pondrías ahora para sacarme a bailar?"],
  ["¿En qué sitio poco apropiado has pensado en besarme?", "¿Qué prenda mía te gusta más… quitarme?", "¿Cuál es el beso nuestro que más recuerdas?", "¿Has soñado conmigo algo que no me contaste?", "¿Qué mensaje mío te ha hecho sonrojarte?", "¿Dónde te gusta más que te bese?", "¿Prefieres despacio y largo, o de repente y sin avisar?", "¿Qué es lo más atrevido que harías esta noche?", "¿Qué parte de tu cuerpo te gusta que mire?", "¿Luz encendida, velas o a oscuras?", "¿Qué hago sin querer que te enciende?", "¿A qué película nos pareceríamos esta noche?", "Si esta noche solo pudieras quitarme una cosa, ¿cuál sería?", "¿Te han entrado ganas de mí en un sitio lleno de gente? Cuenta dónde.", "¿Qué mirada mía significa «vámonos a casa ya»?", "De la lista de sitios donde nos hemos besado, ¿cuál repetirías ahora mismo?", "¿Qué te pone más: que te desvista o que me desvista yo para ti?", "¿Alguna vez has fingido dormir para que siguiera acariciándote?", "¿Qué llevaba puesto la vez que más te costó disimular?", "¿Cuánto tardas en pensar mal cuando te escribo de madrugada?", "¿Qué te gusta oír justo antes de que te bese?", "Del uno al diez, ¿cuánta paciencia tienes cuando te provoco?", "¿Qué habitación de la casa tenemos desaprovechada?", "¿Cuál es la excusa más mala que te has inventado para que nos quedáramos a solas?", "¿Qué ropa interior te gustaría elegirme?", "¿Hay algún roce accidental que no fuera tan accidental?", "Con la ropa puesta, ¿hasta dónde crees que llegaríamos?", "¿Qué parte de mí besarías primero si llegaras de un viaje de un mes?", "¿Te gusta más empezar tú o que te pille por sorpresa?", "¿Qué escena de película te gustaría que imitáramos?"],
  ["¿Cuál es la fantasía que más se repite en tu cabeza?", "¿Qué te gustaría que te pidiera y nunca te pido?", "¿Cuál ha sido nuestra mejor noche y por qué?", "¿Prefieres mandar o que mande yo?", "¿En qué lugar te gustaría que nos dejáramos llevar?", "¿Qué te gustaría repetir hoy mismo?", "¿Qué cosa nueva probarías conmigo?", "¿Qué me harías si tuviera los ojos vendados?", "¿Qué palabra mía al oído te hace perder la cabeza?", "¿Qué juego te da curiosidad y un poco de vergüenza?", "¿Qué es lo que más echas de menos cuando dormimos separados?", "¿Qué ritmo te gusta más y cuándo quieres que cambie?", "¿En qué momento exacto de nuestras noches pierdes el control?", "Cuéntame un sueño subido de tono en el que salía yo.", "¿Qué te apetece que haga con la boca y qué con las manos?", "¿Dónde te he tocado una sola vez y llevas tiempo queriendo que repita?", "Si te digo «cinco minutos y sin quitarnos todo», ¿dónde me llevas?", "¿Qué te excita más: verme, oírme u olerme?", "¿Has pensado en mí a solas esta semana? ¿Qué imaginabas?", "¿Qué sonido mío guardarías para escucharlo cuando no estoy?", "¿Hay algo que siempre paras a medias por timidez?", "¿Te gusta que te cuente lo que voy a hacer o prefieres no saberlo?", "¿Cuál ha sido nuestra locura más rápida y cuál la más lenta?", "Elige sin pensar: arriba, abajo, de lado o de pie.", "¿Qué me pedirías si supieras que la respuesta es sí?", "¿Mañana, siesta o madrugada? ¿Por qué justo a esa hora?", "¿Qué has buscado o leído pensando en probarlo conmigo?", "¿Con qué gesto consigo que se te olvide lo que estabas diciendo?", "¿Qué crees que me gusta y nunca te he confirmado?", "Describe la última vez que te dejé con ganas de más."]
 ],
 "reto": [
  [
   ["Imita la primera vez que hablaste con {b}."],
   ["Haz reír a {b} sin tocarle.", 30],
   ["Da un beso de película a {b}, con música y todo."],
   ["Manda a {b} un mensaje de amor ahora mismo y observa cómo lo lee."],
   ["Baila para {b} la canción que elija.", 45],
   ["Dile un piropo a {b} con acento extranjero."],
   ["Da la mano a {b} y no la sueltes hasta tu próximo turno."],
   ["Inventa un apodo cariñoso para {b} y úsalo toda la noche."],
   ["Lleva a {b} en brazos (o a caballito) hasta otra habitación."],
   ["Besa a {b} en diez sitios distintos de la cara.", 30],
   ["Haz un masaje de manos a {b}.", 60],
   ["Brinda por {b} con un discurso de boda.", 45],
   ["Escribe con el dedo «te quiero» en la palma de {b}, sin decir qué pone."],
   ["Recrea con {b} vuestra foto favorita, con la misma pose y la misma cara."],
   ["Declárate a {b} otra vez, con una rodilla en el suelo y un objeto absurdo como anillo.", 60],
   ["Consigue que {b} se sonroje sin decir una palabra.", 45],
   ["Abrígate con {b} en la misma manta y no salgáis de ahí hasta el turno siguiente."],
   ["Tararea vuestra canción hasta que {b} la reconozca."],
   ["Encuentra las cosquillas de {b}. Tres intentos, con cariño."],
   ["Prepárale a {b} algo de beber y sírvelo como si fuera un hotel de cinco estrellas."],
   ["Dale a {b} el abrazo que le darías en un aeropuerto después de seis meses.", 30],
   ["Cierra los ojos y acaricia la cara de {b} como si quisieras aprendértela.", 45],
   ["Dibuja a {b} en treinta segundos y ponle título a la obra.", 30],
   ["Presenta a {b} como si fuera a recibir un premio de cine.", 45],
   ["Dad una vuelta por la casa de la mano y contad un recuerdo en cada habitación."],
   ["Besa a {b} cada vez que parpadee.", 20],
   ["Pon una canción de tu adolescencia y baila como entonces.", 45],
   ["Convence a {b} de que se quede cinco minutos más en la cama, como si fuera lunes.", 45],
   ["Regala a {b} un vale hecho a mano para esta semana y léelo en voz alta."],
   ["Toca la cara de {b} solo con pestañas y nariz.", 30]
  ],
  [
   ["Quítate una prenda como si fuera un espectáculo.", 30],
   ["Besa a {b} detrás de la oreja hasta que se le ponga la piel de gallina.", 30],
   ["Cámbiate la camiseta con {b}, sin apagar la luz."],
   ["Muerde con cuidado el labio inferior de {b}."],
   ["Desabrocha un botón o una cremallera de {b} con una sola mano."],
   ["Haz una sesión de fotos con la mirada: posa para {b}, sin móvil.", 30],
   ["Da a {b} un beso con sabor: busca algo dulce en la cocina."],
   ["Dibuja un corazón con la lengua en el cuello de {b}."],
   ["Baila pegando tu espalda al pecho de {b}.", 60],
   ["Seduce a {b} usando solo una silla.", 45],
   ["Susurra la receta de una tortilla con la voz más sensual que tengas.", 30],
   ["Deja que {b} te bese donde quiera sin moverte.", 45],
   ["Quítate la ropa interior sin quitarte lo de encima. Enséñasela a {b} como prueba."],
   ["Pasea por la habitación como si no supieras que {b} te mira.", 45],
   ["Llega hasta {b} gateando y cóbrate un beso."],
   ["Con la boca, desata, desabrocha o baja algo que lleve puesto {b}."],
   ["Siéntate frente a {b} y descríbele un beso con todo detalle, pero no se lo des.", 45],
   ["Pega tu cadera a la de {b} y movedlas a la vez, sin música.", 45],
   ["Haz que {b} adivine qué parte de tu cuerpo le está rozando la espalda.", 60],
   ["Come algo pequeño a la vez que {b}, cada uno por un extremo, hasta encontraros."],
   ["Entra en la habitación otra vez, pero ahora con intención."],
   ["Moja un dedo en algo dulce y deja que {b} lo limpie sin prisa."],
   ["Marca el pecho de {b} con tres besos, formando un triángulo."],
   ["Súbete la camiseta un palmo. {b} puede besar solo lo que quede a la vista.", 30],
   ["Haz de fotógrafo sin cámara: coloca a {b} en tres poses que te gusten mucho."],
   ["Abraza a {b} por detrás y cuéntale al oído qué le quitarías primero.", 30],
   ["Acorrala a {b} en el marco de una puerta y quédate a dos dedos de su boca.", 30],
   ["Echa a suertes quién pierde la parte de arriba. Quien gane, la quita."],
   ["Masajea las caderas de {b} por encima de la ropa.", 60],
   ["Deja caer algo al suelo y recógelo como en un videoclip."]
  ],
  [
   ["Quédate en ropa interior hasta el final de la partida."],
   ["Besa el interior de los muslos de {b} sin pasar de ahí.", 45],
   ["Guía las manos de {b} por tu cuerpo sin decir una palabra.", 60],
   ["Véndate los ojos y deja que {b} haga lo que quiera.", 90],
   ["Haz un baile privado en el regazo de {b}. Las manos de {b}, quietas.", 90],
   ["Cumple el primer deseo que {b} te diga al oído."],
   ["Llévate a {b} a la pared más cercana y bésale como si os fueran a pillar.", 45],
   ["Desnuda a {b} sin que tus manos toquen su piel."],
   ["Provoca a {b} durante un minuto sin llegar a besarle.", 60],
   ["Ata las muñecas de {b} con un pañuelo flojo y decide qué viene ahora.", 90],
   ["Mostrad cada uno en el cuerpo del otro dónde queréis el próximo beso."],
   ["Pon una alarma de dos minutos. Hasta que suene, solo se permiten los labios.", 120],
   ["Apaga la luz y encuentra a {b} por la casa. Lo que encuentres, lo besas."],
   ["Elige una prenda de {b} y no se la devuelvas en toda la noche."],
   ["Lame despacio la línea que va de la clavícula al ombligo de {b}.", 45],
   ["Ponte encima de {b} y muévete con una lentitud insoportable.", 60],
   ["Pide a {b} que cierre los ojos y adivine con qué vas a besarle: labios, lengua o dientes.", 60],
   ["Acaricia tu propio cuerpo a un metro de {b}. Mirar, sí; tocar, no.", 60],
   ["Lleva la boca hasta la goma de la ropa interior de {b} y recórrela de lado a lado.", 45],
   ["Desnúdate delante del espejo y deja que {b} elija la última prenda."],
   ["Haz que {b} te diga «no pares» y para.", 60],
   ["Sobre la mesa del salón: {b} se tumba y tú decides el postre.", 90],
   ["Junta tus manos con las de {b} y úsalas para tocarte.", 60],
   ["Muerde, besa y sopla, en ese orden, en tres lugares distintos de {b}."],
   ["Vete a la ducha y deja la puerta abierta. {b} decide cuánto tarda en seguirte."],
   ["Cambia de postura tres veces sin separarte de {b}.", 60],
   ["Enséñale a {b}, con tu mano sobre la suya, la presión que más te gusta.", 60],
   ["Besa todo lo que no suele besarse: corvas, costillas, tobillos, axilas.", 90],
   ["Dile a {b} algo muy atrevido con voz de locutor de radio nocturna."],
   ["Durante un minuto entero, pon tu boca al servicio de {b}.", 60]
  ]
 ],
 "copa": [
  [
   ["Brindis", "Brindad por el día en que os conocisteis, sin apartar la mirada."],
   ["Sorbo de memoria", "¿Qué llevaba puesto {b} en vuestra primera cita? Si fallas, bebes. Si aciertas, bebe {b}."],
   ["Cata", "Describe el vino como si describieras a {b}. Un sorbo por cada adjetivo repetido."],
   ["Yo nunca", "Di algo que nunca hayas hecho con {b} y te gustaría. Quien lo haya pensado, bebe."],
   ["Pausa", "Un vaso de agua cada uno y un beso largo. La noche es joven."],
   ["A la vez", "Contad hasta tres y decid quién dio el primer paso. Si no coincidís, bebéis los dos."],
   ["Copa cruzada", "Bebed con los brazos entrelazados y terminad en beso."],
   ["Piropo o sorbo", "Por turnos, un piropo cada uno. Quien tarde más de tres segundos, bebe."],
   ["Etiqueta de la suerte", "Cada uno inventa una frase para la etiqueta de vuestro vino. La mejor se queda como lema de la pareja."],
   ["Primer sorbo", "Cierra los ojos, bebe y di el primer recuerdo que te venga con {b}."],
   ["Quién es quién", "¿Quién ronca, quién roba manta, quién pide perdón antes? Por cada desacuerdo, sorbo a medias."],
   ["Carta de vinos", "Describe a {b} como si fuera una botella: año, carácter y con qué marida."],
   ["Brindis encadenado", "«Brindo por…». Añadid una cosa cada uno y repetid toda la lista. Quien falle, bebe."],
   ["Mapa del tesoro", "Nombra un sitio al que {b} quiera viajar. Si aciertas a la primera, te sirve la siguiente."],
   ["Adivina el número", "Piensa un número del uno al cinco. Si {b} lo acierta, beso; si no, sorbo."],
   ["Posavasos", "Escribe tres palabras sobre {b} en una servilleta y guardadla para el próximo aniversario."]
  ],
  [
   ["Labios de vino", "Moja tus labios en la copa y deja que {b} los pruebe."],
   ["Prenda o sorbo", "{b} elige: quitarse una prenda o contestar a lo que le preguntes."],
   ["Yo nunca", "Di algo atrevido que nunca hayas hecho. Quien sí lo haya hecho, bebe y lo cuenta."],
   ["Más probable", "¿Quién es más probable que empiece esta noche? Señalad a la vez. Quien reciba más dedos, bebe."],
   ["Mirada", "Miraos sin tocaros. Quien se acerque primero, pierde una prenda.", 45],
   ["Pausa", "Agua para los dos. Mientras tanto, dile a {b} qué te apetece después."],
   ["Etiqueta", "Ponle nombre a un vino inspirado en la mejor noche con {b}. Si se ríe, le debes un beso en el cuello."],
   ["Dos verdades", "Di dos deseos verdaderos y uno falso. Si {b} no pilla el falso, se quita algo."],
   ["Tregua con lengua", "Un sorbo, un beso, otro sorbo. A ver qué sabe mejor."],
   ["Semáforo", "Verde, avanzas una mano. Rojo, bebes. {b} dice los colores.", 60],
   ["Mala influencia", "Convence a {b} de que se quite algo. Tres argumentos. Si no cuela, te lo quitas tú."],
   ["Copa caliente", "Siéntate en las piernas de {b} mientras termina su copa. Sin prisas y con movimiento.", 60],
   ["Prohibido reír", "Di la frase más seductora que sepas. Si {b} se ríe, bebéis; si no, te besa."],
   ["Huella", "Deja la marca de tus labios en la copa y luego en tres sitios de {b}."],
   ["Subasta", "Ofrece algo por una prenda de {b}. Se admiten besos, masajes y promesas."],
   ["Bodega secreta", "¿Dónde esconderías a {b} durante una fiesta para robarle cinco minutos? Cuéntalo entero."]
  ],
  [
   ["Copa de piel", "Deja caer una gota de vino en la clavícula de {b} y no la desperdicies."],
   ["Yo nunca", "Di una fantasía que nunca hayas cumplido. Si {b} también la tiene, ya hay plan."],
   ["Última gota", "Busca con los labios el rincón de {b} que mejor combina con este vino.", 60],
   ["Quien manda, sirve", "{b} se queda sin manos hasta el próximo turno: tú decides cuándo bebe y cuándo besa."],
   ["Todo o nada", "Cara o cruz. Quien pierda, se queda en ropa interior."],
   ["Pausa", "Agua, un respiro y una pregunta: ¿seguimos aquí o en la cama?"],
   ["A oscuras", "Apagad la luz. Encuentra los labios de {b} usando solo los tuyos.", 60],
   ["Brindis final", "Dile a {b} al oído cómo quieres que termine esta noche. Dejad las copas en la mesa."],
   ["Maridaje", "Decide qué parte de {b} va mejor con un trago frío y compruébalo."],
   ["Sin manos", "Que {b} beba de la copa que sostienes tú, mientras tu otra mano hace de las suyas.", 45],
   ["Resaca de besos", "Uno en cada sitio donde mañana {b} se acordará de ti.", 60],
   ["Confesión con cuerpo", "¿Qué hicisteis una vez que no le contaríais a nadie? Recordadlo juntos, con pelos y señales."],
   ["Copa o cama", "{b} elige: contestar a una pregunta muy indiscreta o llevarte ya al dormitorio."],
   ["Decantar", "Deja que {b} se desnude mientras el vino respira. Tú solo miras.", 90],
   ["Botella giratoria", "Haced girar algo en el suelo. A quien apunte le toca besar por debajo de la cintura."],
   ["Regusto", "Bebe, espera tres segundos y besa a {b} donde más se note la diferencia de temperatura."]
  ]
 ],
 "servir": [
  ["en una cuchara, rozando antes sus labios", "con los dedos, muy despacio", "tras tres segundos dejando que lo huela", "a trocitos, haciéndole esperar", "a pequeños mordiscos, compartiéndolo contigo", "soplando primero, aunque no queme", "con un beso en la frente de regalo"],
  ["directamente de tus labios", "sobre la punta de tu dedo", "en el dorso de tu mano", "en tu cuello: que lo encuentre a besos", "pasándolo por sus labios sin dejarle morder", "con una mano en su nuca", "desde el borde de tu boca, sin soltarlo del todo"],
  ["en tu clavícula", "en tu ombligo", "en un punto de tu piel que tenga que buscar", "sobre su piel, y lo pruebas tú primero", "en el hueco de tus caderas", "en la cara interna de tu muslo", "en tu pecho, y que no quede ni rastro"]
 ],
 "acierto": [
  ["Gana un beso con ese mismo sabor.", "Elige dónde quiere el próximo beso.", "Gana un masaje de un minuto.", "Elige la próxima canción y con quién se baila.", "Se gana una caricia larga en el pelo.", "Recibe un piropo que nunca le hayan dicho."],
  ["Puede quitarle una prenda a quien sirve.", "Se cobra un beso en el cuello, sin límite de tiempo.", "Puede meter una mano bajo la ropa durante treinta segundos.", "Decide qué prenda le sobra a quien sirve.", "Gana un baile muy pegado.", "Le toca un mordisco suave donde elija."],
  ["Pide boca o manos, y dónde.", "Desnuda de cintura para arriba a quien sirve.", "Un minuto entero de atención exactamente donde le guste.", "Se come el siguiente bocado sobre la piel que prefiera.", "Elige habitación y postura para la próxima ronda.", "Gana un minuto de besos sin una sola pausa."]
 ],
 "fallo": [
  ["Debe un beso de treinta segundos.", "Tiene que confesar un secreto.", "Paga con diez besos rápidos en la mejilla.", "Le toca cantar el estribillo que elija su pareja.", "Debe un desayuno en la cama.", "Regala un masaje de manos ahora mismo."],
  ["Pierde una prenda.", "Repite con los ojos vendados y las manos quietas.", "Contesta a una pregunta atrevida sin pensar.", "Baila treinta segundos sin música.", "Se sienta en el regazo de quien sirve hasta la próxima ronda.", "Deja que le besen donde no se lo esperaba."],
  ["Se queda sin la prenda que más le protege.", "Tiene que decir en voz alta qué le apetece ahora mismo.", "Un minuto con las manos quietas mientras le provocan.", "Se tumba y espera a ver qué pasa.", "Recorre con la boca el camino que le dibujen.", "Pierde el turno de hablar: hasta el próximo bocado, solo suspiros."]
 ],
 "dianaFuera": [
  [
   "Dile a {b} un piropo para compensar.",
   ["La flecha se perdió: tráele un vaso de agua y un beso."],
   ["Tu puntería merece un masaje de consolación… para {b}."],
   ["Haz tu mejor imitación de Cupido."],
   ["Pide perdón a la diana y a {b}."]
  ],
  [
   "Te quitas una prenda.",
   ["Sin premio y con penitencia: treinta segundos de baile provocador.", 30],
   ["Bésale los hombros a {b} para que olvide ese disparo.", 30],
   ["{b} te hace una pregunta de las que dan calor."],
   ["Hasta tu próximo tiro, las manos en los bolsillos de {b}."]
  ],
  [
   "{b} decide tu castigo.",
   ["Pierdes lo que lleves más cerca de la piel."],
   ["Compensa a {b} con un minuto de boca donde elija.", 60],
   ["Te toca mirar mientras {b} se acaricia un muslo con calma.", 30],
   ["Túmbate: {b} va a enseñarte a apuntar sobre tu propio cuerpo.", 60]
  ]
 ],
 "ruleta": [
  {
   "n": "Beso",
   "i": "labios",
   "t": [
    [
     ["Un beso lento en los labios.", 20],
     ["En la comisura de la boca, donde casi es un beso."],
     ["De esquimal primero, de verdad después."],
     ["Bésale la mano a {b} como en un baile de máscaras."],
     ["Un beso por cada año que lleváis juntos."],
     ["Beso de despedida en el portal, aunque no os vayáis a ningún sitio."]
    ],
    [
     ["Un beso en el cuello, sin manos.", 30],
     ["Con la boca entreabierta y sin llegar a cerrar el beso.", 30],
     ["Detrás de la rodilla. Sí, ahí."],
     ["Boca abajo: {b} cuelga la cabeza del sofá y tú le besas al revés.", 30],
     ["Escote o pecho, el que tengas delante, sin apartar tela.", 30],
     ["Beso robado: hazlo cuando {b} menos se lo espere, antes del próximo giro."]
    ],
    [
     ["{b} elige el lugar exacto del beso.", 45],
     ["Justo donde termina el ombligo y empieza la imaginación.", 45],
     ["Un beso en los labios por cada prenda que le quites a {b}."],
     ["Con lengua, sin prisa y con las manos por debajo de todo.", 60],
     ["Muslo izquierdo, muslo derecho y una pausa cruel en medio.", 60],
     ["Allí donde {b} señale sin hablar.", 60]
    ]
   ]
  },
  {
   "n": "Copa",
   "i": "copa",
   "t": [
    [
     ["Brindad con los brazos entrelazados."],
     ["Sirve la copa a {b} como en vuestro restaurante favorito."],
     ["Un sorbo, un «gracias por…». Turnaos tres veces."],
     ["Brindad en otro idioma, inventado o no."],
     ["Por la primera vez que os cogisteis de la mano: salud."],
     ["Cambiad las copas y bebed justo donde estuvieron los labios del otro."]
    ],
    [
     ["Da de beber a {b} de tu copa, muy despacio."],
     ["Pasa un sorbo de tu boca a la de {b}."],
     ["Apoya la copa fría en el escote o el pecho de {b} y calienta la zona con los labios."],
     ["Quien termine antes su sorbo le quita algo al otro."],
     ["Bebe mirando a {b} por encima de la copa hasta que baje la vista."],
     ["Moja un dedo y dibuja con él los labios de {b}."]
    ],
    [
     ["Bebe un sorbo directamente de la piel de {b}."],
     ["Derrama unas gotas en el vientre de {b} y recógelas antes de que lleguen a la sábana.", 45],
     ["Brindis indecente: di por qué parte de {b} levantas la copa y luego vas a saludarla."],
     ["{b} sostiene la copa mientras tú le distraes. Que no se caiga ni una gota.", 60],
     ["Un sorbo largo y, con la boca todavía fresca, baja por el pecho de {b}.", 45],
     ["Las copas, al suelo. Las manos, a {b}.", 60]
    ]
   ]
  },
  {
   "n": "Masaje",
   "i": "vela",
   "t": [
    [
     ["Masaje en los pies de {b}.", 90],
     ["Manos de {b}: dedo por dedo, sin saltarte ninguno.", 90],
     ["Sienes y cuero cabelludo, con la cabeza de {b} en tu regazo.", 120],
     ["Hombros de {b} y, de regalo, un beso en la nuca.", 60],
     ["Haz «lluvia» con los dedos sobre la espalda de {b}.", 60],
     ["Gemelos cansados: túmbale y cuídale.", 90]
    ],
    [
     ["Masaje en la espalda de {b}, sin camiseta.", 120],
     ["Zona lumbar de {b}, con los pulgares y mucha mala intención.", 120],
     ["Muslos por fuera, luego por delante y nunca por dentro.", 90],
     ["Siéntate sobre {b} mientras le masajeas la espalda.", 120],
     ["Pecho y hombros, de frente y mirándoos.", 90],
     ["Usa los antebrazos en lugar de las manos.", 90]
    ],
    [
     ["Masaje con aceite donde {b} te diga.", 180],
     ["Glúteos, sin disimular.", 120],
     ["Aceite tibio en el pecho de {b} y las manos en círculos cada vez más pequeños.", 120],
     ["Resbalad piel con piel: el masaje se da con el cuerpo.", 120],
     ["Interior de los muslos, subiendo un centímetro cada diez segundos.", 90],
     ["Final feliz pendiente: masajea todo y promete el resto para después.", 180]
    ]
   ]
  },
  {
   "n": "Prenda",
   "i": "lazo",
   "t": [
    [
     ["Quítate los zapatos y los calcetines con estilo."],
     ["Cambiaos una prenda. La que sea, pero os la dejáis puesta."],
     ["Desata el pelo, el reloj o las gafas de {b} con ternura."],
     ["Elige qué se pondrá {b} para la próxima cita."],
     ["Fuera calcetines: guerra de pies fríos.", 30],
     ["Ponle a {b} tu jersey y abrázale dentro."]
    ],
    [
     ["{b} te quita una prenda."],
     ["Pierde una prenda quien tenga más bolsillos."],
     ["Un botón cada diez segundos, hasta que se acabe el tiempo.", 60],
     ["Quítatela tú, pero deja que {b} decida cuál."],
     ["La prenda sale por la cabeza y, a mitad de camino, beso."],
     ["Cinturón, goma o cremallera: {b} afloja algo y ahí se queda."]
    ],
    [
     ["{b} te quita dos prendas, sin prisa."],
     ["Lo próximo que caiga al suelo tiene que ser ropa interior."],
     ["Quita con la boca lo último que esperaba {b}."],
     ["Los dos a la vez, sin dejar de besaros.", 60],
     ["Deja a {b} solo con una cosa puesta: la que más te guste."],
     ["Date la vuelta y que {b} te baje lo que quiera."]
    ]
   ]
  },
  {
   "n": "Temperatura",
   "i": "hielo",
   "t": [
    [
     ["Beso con los labios fríos: hielo primero, {b} después."],
     ["Calienta las manos de {b} con tu aliento.", 30],
     ["Mejilla fría contra mejilla caliente, hasta igualaros.", 30],
     ["Un cubito en tu mano: quien aguante menos cuenta un secreto."],
     ["Sopla con suavidad en la nuca de {b}.", 20],
     ["Una bebida caliente a medias bajo la misma manta."]
    ],
    [
     ["Un cubito por la espalda de {b}.", 30],
     ["Aliento caliente en el cuello, soplo fresco después.", 45],
     ["Hielo entre tus labios, siguiendo la clavícula de {b}.", 30],
     ["Frota las manos hasta que ardan y mételas bajo la ropa de {b}.", 45],
     ["{b} dice «frío» o «calor» según te acerques a su punto favorito.", 60],
     ["Que se derrita un cubito en el ombligo de {b} mientras os besáis.", 45]
    ],
    [
     ["Un cubito, el cuerpo de {b} y tu boca detrás.", 60],
     ["Alterna hielo y lengua en el mismo punto.", 60],
     ["Busca con la boca la zona más caliente de {b} y quédate.", 60],
     ["Respira muy cerca, muy abajo, sin tocar.", 45],
     ["Gotas de agua fría en la espalda desnuda y tu pecho encima para secarlas.", 60],
     ["Subid la temperatura: piel con piel, sin manta y sin hablar.", 90]
    ]
   ]
  },
  {
   "n": "Susurro",
   "i": "nota",
   "t": [
    [
     ["Dile al oído a {b} algo bonito que nunca le hayas dicho."],
     ["El apodo que usas en tu cabeza y nunca en público."],
     ["Tres planes para este invierno, en voz bajita."],
     ["Una mentira y una verdad muy dulce; {b} distingue cuál es cuál."],
     ["Cuéntale un cuento de dos personas que se parecen mucho a vosotros.", 60],
     ["Lo que pensaste hoy de {b} antes de levantarte."]
    ],
    [
     ["Dile al oído qué te gustaría hacerle."],
     ["La palabra que peor le sienta a la concentración de {b}."],
     ["Qué lleva puesto {b} y qué le sobra."],
     ["Una dirección de la casa y una hora: quedáis allí."],
     ["Lo que harías si os quedarais encerrados en un ascensor.", 45],
     ["Di su nombre tres veces, cada una con una intención distinta."]
    ],
    [
     ["Dile al oído una fantasía, con todos los detalles.", 45],
     ["Lo que quieres oír cuando {b} pierda el control."],
     ["Instrucciones para los próximos dos minutos.", 120],
     ["Cuenta qué estabas imaginando mientras giraba la ruleta."],
     ["Una petición que empiece por «no pares de…»."],
     ["Pregunta dónde y no aceptes un «donde quieras»."]
    ]
   ]
  },
  {
   "n": "A ciegas",
   "i": "antifaz",
   "t": [
    [
     ["Con los ojos cerrados, reconoce la cara de {b} con los dedos.", 30],
     ["Apagad la luz y encontraos las manos.", 30],
     ["{b} cierra los ojos y adivina qué objeto le pones en la palma."],
     ["Baile sin ver: ojos cerrados y pies descalzos.", 60],
     ["Con un pañuelo en los ojos, {b} se deja guiar hasta tu abrazo."],
     ["Dibuja una letra en la mejilla de {b} sin que mire."]
    ],
    [
     ["{b} con los ojos vendados: sorpréndele con tres caricias."],
     ["Luz apagada y una sola norma: hablar está prohibido.", 60],
     ["Reconoce a oscuras qué prenda lleva aún {b}.", 45],
     ["{b} no mira: tú decides si lo que siente son labios o yemas.", 60],
     ["Ponte la venda y encuentra la boca de {b} sin usar las manos.", 45],
     ["Venda a {b} y cambia de sitio: que te busque.", 60]
    ],
    [
     ["{b} con los ojos vendados y tú al mando.", 120],
     ["Sin luz y sin ropa: que hablen las manos.", 120],
     ["{b} con venda, tú con hambre. Empieza por los pies.", 90],
     ["Los dos con los ojos tapados, a ver quién llega antes a donde quiere.", 90],
     ["Párpados cerrados, piernas abiertas y toda la confianza del mundo.", 60],
     ["Sin mirar, {b} te dice en qué parte de tu cuerpo acaba de poner la boca."]
    ]
   ]
  },
  {
   "n": "Deseo",
   "i": "estrella",
   "t": [
    [
     ["{b} te concede un capricho romántico."],
     ["Mañana el desayuno lo prepara {b}."],
     ["Pide la canción, la película o el postre. {b} no protesta."],
     ["Un paseo a medianoche, aunque sea hasta la terraza."],
     ["Cinco minutos de mimos sin fecha de caducidad.", 300],
     ["Tu deseo es que {b} te cuente el suyo."]
    ],
    [
     ["{b} te concede un deseo de un minuto.", 60],
     ["{b} se pone lo que tú elijas del armario."],
     ["Pide un baile, un beso o una prenda. Dos de las tres."],
     ["Un minuto de manos libres para ti.", 60],
     ["Mueve la partida a la habitación que quieras."],
     ["Guárdate este deseo y cóbralo cuando menos se lo espere {b}."]
    ],
    [
     ["{b} te concede un deseo. Sin reloj."],
     ["Lo quieres, lo señalas, lo tienes."],
     ["Elige postura y {b} pone el ritmo."],
     ["Repite lo mejor de la última vez.", 180],
     ["Pide algo que empiece ahora y termine en la cama."],
     ["Dos minutos en los que {b} solo piensa en ti.", 120]
    ]
   ]
  }
 ],
 "diana": [
  {
   "p": 10,
   "n": "¡Pleno!",
   "t": [
    [
     "{b} te debe un capricho romántico esta semana.",
     ["Elige la próxima escapada. {b} se encarga de reservarla."],
     ["Una hora de {b} para ti este fin de semana, con el plan que quieras."],
     ["Te llevas un masaje completo, a cobrar esta noche o mañana."],
     ["{b} te escribe una carta de amor de las de papel."]
    ],
    [
     "{b} te concede un deseo de dos minutos.",
     ["Desnúdate a tu gusto y {b} hace exactamente lo mismo."],
     ["{b} te lleva de la mano al sitio de la casa que tú digas."],
     ["Tres besos en tres sitios elegidos por ti."],
     ["Un baile privado, con la canción que pongas.", 90]
    ],
    [
     "{b} hace realidad ahora mismo el deseo que le digas al oído.",
     ["Dos minutos de boca, donde la quieras.", 120],
     ["Tú decides cómo termina esta noche."],
     ["Que {b} te desnude y no pare hasta que lo digas."],
     ["Barra libre: {b} es todo para ti durante tres minutos.", 180]
    ]
   ]
  },
  {
   "p": 6,
   "n": "Muy cerca",
   "t": [
    [
     "Un beso largo donde tú digas.",
     ["{b} te acaricia la espalda hasta que ronronees.", 60],
     ["Siéntate cómodamente: {b} te trae lo que pidas."],
     ["Un secreto bonito, contado muy cerca."],
     ["Beso de cuento, con inclinación hacia atrás incluida."]
    ],
    [
     "Elige qué prenda se quita {b}.",
     ["Una mano de {b} donde tú la pongas.", 30],
     ["Besos bajando desde la oreja, y tú dices «para».", 45],
     ["{b} se quita algo mirándote a los ojos."],
     ["Mordisco en el hombro y beso para curarlo."]
    ],
    [
     "Elige qué prenda se quita {b}… y cómo.",
     ["{b} te besa por debajo del ombligo.", 45],
     ["Fuera la ropa interior: la tuya o la suya, tú eliges."],
     ["Un roce lento de cadera contra cadera.", 60],
     ["Que {b} te cuente qué te haría si hubieras dado en el centro."]
    ]
   ]
  },
  {
   "p": 3,
   "n": "Buen tiro",
   "t": [
    [
     "{b} te da un masaje en los hombros.",
     ["Cosquillas suaves en el antebrazo.", 45],
     ["{b} te cuenta qué fue lo mejor de hoy."],
     ["Un beso en la mano y una reverencia."],
     ["Abrazo de oso, contando hasta veinte."]
    ],
    [
     "{b} te besa el cuello durante medio minuto.",
     ["Rodilla con rodilla y un beso que dure lo que un semáforo en rojo.", 60],
     ["Los dedos de {b} por tu nuca hasta que se te cierren los ojos.", 45],
     ["Susurro atrevido a la oreja izquierda."],
     ["Un botón menos para {b}."]
    ],
    [
     "{b} te acaricia un minuto donde quieras.",
     ["La lengua de {b} dibuja su inicial donde le dejes."],
     ["Manos por debajo de la ropa, las cuatro a la vez.", 45],
     ["Un minuto pegados contra la pared.", 60],
     ["Medio masaje: {b} empieza en la espalda y se equivoca de camino.", 60]
    ]
   ]
  },
  {
   "p": 1,
   "n": "Por los pelos",
   "t": [
    [
     "Un beso rápido y a otra cosa.",
     ["Choca esos cinco y añade un guiño."],
     ["{b} te lanza un beso desde la otra punta de la sala."],
     ["Un piropo exprés, sin repetir ninguno."],
     ["Nariz con nariz durante cinco segundos."]
    ],
    [
     "Un mordisquito en la oreja.",
     ["Sopla en el cuello de {b} y sigue como si nada."],
     ["Un cachete cariñoso al pasar."],
     ["Enseña un hombro. Solo uno."],
     ["{b} te mira de arriba abajo y dice lo que piensa."]
    ],
    [
     "Un beso de tornillo sin manos.",
     ["Un lametón fugaz donde pille."],
     ["Suelta un suspiro convincente en la oreja de {b}."],
     ["Déjate quitar lo que esté más a mano."],
     ["Una caricia por encima de la tela, justo ahí, y nada más."]
    ]
   ]
  }
 ],
 "rol": [
  {
   "n": 1,
   "t": "Desconocidos en el tren",
   "l": "Un vagón de noche",
   "x": "Viaja sin billete",
   "y": "Ocupa el asiento de enfrente",
   "f": "¿Este asiento está libre o me esperabas a mí?",
   "g": "No podéis decir vuestros nombres reales.",
   "s": ["Entra el revisor: tenéis que fingir que viajáis juntos.", "El tren se queda parado y a oscuras. Nadie sabe cuánto tiempo.", "Uno de los dos descubre que ya se conocían de otro viaje."]
  },
  {
   "n": 1,
   "t": "La cita de 1955",
   "l": "Una terraza con gramola",
   "x": "Invita a bailar",
   "y": "Se hace de rogar",
   "f": "Llevo tres canciones reuniendo valor para acercarme.",
   "g": "Nada de besos hasta la tercera canción.",
   "s": ["La gramola se estropea: la música la ponéis vosotros, al oído.", "Alguien confiesa que ha venido por una apuesta.", "Es la última canción y todavía falta una pregunta por hacer."]
  },
  {
   "n": 1,
   "t": "Clase particular",
   "l": "Un estudio de baile",
   "x": "Enseña los pasos",
   "y": "Aprende demasiado rápido",
   "f": "Más cerca. El tango no se baila a distancia.",
   "g": "Cada pisotón se paga con un beso.",
   "s": ["Quien aprendía resulta bailar mejor que quien enseña.", "Se va la luz del estudio y hay que seguir por el tacto.", "La próxima lección es sin zapatos y sin distancia."]
  },
  {
   "n": 1,
   "t": "El retrato",
   "l": "Una buhardilla de artista",
   "x": "Dibuja",
   "y": "Posa",
   "f": "No te muevas… aunque así me cuesta concentrarme.",
   "g": "Hay que hacer el dibujo de verdad.",
   "s": ["El cuadro necesita otra postura, más atrevida.", "Quien posaba coge el lápiz: cambian los papeles.", "El dibujo tiene un mensaje escondido. Léelo en voz alta."]
  },
  {
   "n": 1,
   "t": "La librería a punto de cerrar",
   "l": "Un pasillo entre estanterías",
   "x": "Busca un libro cuyo título no recuerda",
   "y": "Atiende y no tiene prisa por cerrar",
   "f": "Hablaba de dos personas y una tormenta. ¿Le suena?",
   "g": "Las frases más bonitas se dicen en voz de biblioteca.",
   "s": ["El libro está en la estantería más alta: hará falta ayuda.", "Empieza a llover y no hay paraguas.", "En la primera página hay una dedicatoria con vuestros nombres."]
  },
  {
   "n": 1,
   "t": "Vecinos de balcón",
   "l": "Dos terrazas en verano",
   "x": "Riega las plantas de madrugada",
   "y": "No puede dormir",
   "f": "Creía que era la única persona despierta del edificio.",
   "g": "Al principio hay que mantener la distancia de una barandilla.",
   "s": ["Una planta cae en el balcón equivocado.", "Se corta la luz en toda la calle y salen las estrellas.", "Resulta que los dos llevaban semanas esperando esta conversación."]
  },
  {
   "n": 1,
   "t": "El concurso de repostería",
   "l": "Una cocina llena de harina",
   "x": "Es el jurado más exigente",
   "y": "Presenta su postre estrella",
   "f": "Le advierto que soy muy difícil de impresionar.",
   "g": "Cada crítica se compensa con algo dulce.",
   "s": ["Falta un ingrediente secreto y hay que buscarlo en el otro.", "El jurado se mancha y necesita ayuda.", "Hay empate: el desempate se decide a besos."]
  },
  {
   "n": 1,
   "t": "Turistas perdidos",
   "l": "Una plaza de una ciudad desconocida",
   "x": "Lleva el mapa al revés",
   "y": "Se ofrece a hacer de guía",
   "f": "Llevo media hora dando vueltas y siempre acabo delante de ti.",
   "g": "Está prohibido usar el móvil para orientarse.",
   "s": ["El guía confiesa que también es su primer día allí.", "El único hotel libre tiene una sola habitación.", "El mapa marca con una cruz el sitio exacto donde estáis."]
  },
  {
   "n": 1,
   "t": "Noche en el museo",
   "l": "Una sala con una sola estatua",
   "x": "Vigila la sala",
   "y": "Es la estatua que cobra vida",
   "f": "Juraría que ayer tenías la mano en otro sitio.",
   "g": "La estatua solo se mueve cuando nadie la mira.",
   "s": ["El hechizo exige un abrazo para seguir despierto hasta el alba.", "Se acerca la ronda y hay que quedarse inmóviles, muy juntos.", "Ahora quien vigilaba se convierte en piedra."]
  },
  {
   "n": 1,
   "t": "El ensayo",
   "l": "Un teatro vacío",
   "x": "Dirige la obra",
   "y": "Se sabe el papel de memoria",
   "f": "Otra vez, desde el beso. No me lo he creído.",
   "g": "La escena se repite hasta que convenza de verdad.",
   "s": ["Se pierde el guion: toca improvisar el final.", "Hay alguien en la última fila que aplaude. Es un admirador secreto.", "Quien dirigía debe sustituir a la otra estrella."]
  },
  {
   "n": 2,
   "t": "Agente doble",
   "l": "El bar de un hotel",
   "x": "Guarda un secreto",
   "y": "Viene a sacárselo",
   "f": "Podemos hacerlo por las buenas o por las muy buenas.",
   "g": "El secreto se escribe en un papel y se esconde en la ropa.",
   "s": ["Los dos trabajan para el mismo bando y nadie se lo había dicho.", "Hay un micrófono en la habitación: solo se puede susurrar.", "El secreto se entrega a cambio de un beso muy concreto."]
  },
  {
   "n": 2,
   "t": "Masajista a domicilio",
   "l": "Vuestro dormitorio, con velas",
   "x": "Trae el aceite",
   "y": "Ha reservado una hora",
   "f": "Dígame dónde nota más tensión.",
   "g": "Tratarse de usted hasta que alguien no pueda más.",
   "s": ["La camilla está ocupada: hay que improvisar en otro sitio.", "Quien recibía el masaje también tiene título.", "La hora ha terminado, pero nadie se levanta."]
  },
  {
   "n": 2,
   "t": "Servicio de habitaciones",
   "l": "La suite 214",
   "x": "Llama a la puerta",
   "y": "No había pedido nada",
   "f": "Cortesía de la casa. ¿Dónde se lo dejo?",
   "g": "Hay que llamar a la puerta de verdad.",
   "s": ["En la bandeja hay una nota con una petición. Invéntala.", "La puerta se ha cerrado y la llave está fuera.", "El huésped era en realidad quien dirige el hotel."]
  },
  {
   "n": 2,
   "t": "El reencuentro",
   "l": "Una estación, diez años después",
   "x": "Nunca lo superó",
   "y": "Finge que sí",
   "f": "Sigues mirándome igual que entonces.",
   "g": "Inventad juntos por qué os separasteis.",
   "s": ["Aparece una carta que nunca se envió.", "El último tren sale en cinco minutos.", "Los dos llevaban todo este tiempo guardando el mismo recuerdo."]
  },
  {
   "n": 2,
   "t": "La entrevista",
   "l": "Un despacho en la última planta",
   "x": "Dirige la empresa",
   "y": "Quiere el puesto a toda costa",
   "f": "Su currículum es impecable. Hábleme de lo que no pone.",
   "g": "Las respuestas se dan sin apartar la mirada.",
   "s": ["La silla de invitados está rota: hay que sentarse en la mesa.", "El aire acondicionado falla y sobra la chaqueta.", "En realidad la vacante era la de quien entrevista."]
  },
  {
   "n": 2,
   "t": "Probador número tres",
   "l": "Una tienda a punto de cerrar",
   "x": "Se prueba ropa",
   "y": "Aconseja con demasiado interés",
   "f": "¿Me ayudas con la cremallera? No llego.",
   "g": "Cada prenda que se prueba, la quita la otra persona.",
   "s": ["La cortina no cierra del todo.", "Se apagan las luces: os han dejado dentro.", "Quien aconsejaba tiene que probarse algo ahora mismo."]
  },
  {
   "n": 2,
   "t": "Escala en Lisboa",
   "l": "Un hotel de aeropuerto",
   "x": "Pilota aviones",
   "y": "Viaja en primera clase",
   "f": "Nuestro vuelo no sale hasta mañana. ¿Qué hacemos con la noche?",
   "g": "Nada de preguntar por la vida real.",
   "s": ["Solo queda una cama y no hay equipaje.", "Llaman a la habitación para adelantar el vuelo dos horas.", "Uno confiesa que ha pedido cambiar de ruta para coincidir."]
  },
  {
   "n": 2,
   "t": "Pintura corporal",
   "l": "Un taller con olor a aceite",
   "x": "Necesita un lienzo",
   "y": "Se ofrece con condiciones",
   "f": "El encargo pide piel. ¿Te atreves?",
   "g": "Los pinceles son los dedos.",
   "s": ["Se acaba el color y hay que mezclarlo cuerpo a cuerpo.", "El lienzo quiere firmar en quien pinta.", "La obra debe borrarse esta misma noche, en la ducha."]
  },
  {
   "n": 2,
   "t": "La fiesta de máscaras",
   "l": "Un palacio en carnaval",
   "x": "Lleva la máscara dorada",
   "y": "Lleva la máscara negra",
   "f": "He bailado con todo el mundo buscándote a ti.",
   "g": "Las máscaras se quedan puestas hasta que alguien pierda la compostura.",
   "s": ["A medianoche hay que revelar algo que no sea el nombre.", "Un pasillo secreto lleva a una sala con llave.", "Las máscaras se intercambian, y con ellas las intenciones."]
  },
  {
   "n": 2,
   "t": "Guardaespaldas",
   "l": "Una habitación de hotel con las cortinas echadas",
   "x": "Protege a la estrella",
   "y": "Es la estrella y se aburre",
   "f": "Mis órdenes son no perderte de vista ni un segundo.",
   "g": "La estrella pone a prueba la profesionalidad de quien protege.",
   "s": ["Falsa alarma: los dos acaban en el suelo, muy juntos.", "El contrato termina a medianoche.", "La amenaza era una carta de amor de quien protege."]
  },
  {
   "n": 3,
   "t": "La apuesta",
   "l": "Un casino privado",
   "x": "Lo ha perdido todo",
   "y": "Propone otra forma de pagar",
   "f": "Me quedan una carta y la camisa. Tú eliges.",
   "g": "Se juega a la carta más alta. Quien pierde, se quita algo.",
   "s": ["La baraja estaba trucada y alguien lo sabía desde el principio.", "Se dobla la apuesta: ahora se juega un deseo.", "Quien iba ganando decide perder a propósito."]
  },
  {
   "n": 3,
   "t": "Ladrón de guante blanco",
   "l": "Una mansión a oscuras",
   "x": "Ha entrado a robar",
   "y": "Enciende la luz",
   "f": "Las joyas no están ahí. ¿Buscabas otra cosa?",
   "g": "Hay que registrar a fondo a quien ha entrado.",
   "s": ["Suena un coche fuera: hay que esconderse en un sitio muy estrecho.", "Lo que venía a robar era un beso.", "La persona de la casa también es ladrona, y es mejor."]
  },
  {
   "n": 3,
   "t": "Majestad",
   "l": "Los aposentos reales",
   "x": "Lleva la corona",
   "y": "Cumple sus órdenes",
   "f": "Esta noche no quiero consejos. Quiero obediencia.",
   "g": "A mitad de escena, la corona cambia de cabeza.",
   "s": ["Llega una noticia: el reino se gobierna desde la cama.", "Alguien intenta un motín con mucha educación.", "La corona pide que, por una vez, le den órdenes."]
  },
  {
   "n": 3,
   "t": "Última noche en la ciudad",
   "l": "Un hotel junto al puerto",
   "x": "Se marcha al amanecer",
   "y": "Quiere que se quede",
   "f": "Tienes hasta que salga el sol para convencerme.",
   "g": "Prohibido mirar el reloj.",
   "s": ["El barco se retrasa: hay una hora más.", "Aparece un segundo billete.", "Quien se marchaba nunca tuvo intención de irse."]
  },
  {
   "n": 3,
   "t": "El ático de enfrente",
   "l": "Dos ventanas sin cortinas",
   "x": "Se desviste sabiendo que le miran",
   "y": "Mira y por fin cruza la calle",
   "f": "Has tardado tres noches en llamar a mi puerta.",
   "g": "Los primeros minutos se juegan de un extremo a otro de la habitación.",
   "s": ["Se enciende otra luz: ¿bajáis la persiana o no?", "Quien miraba tiene que ofrecer el mismo espectáculo.", "Queda prohibido hablar hasta que caiga la última prenda."]
  },
  {
   "n": 3,
   "t": "Tormenta en la cabaña",
   "l": "Un refugio con una sola manta",
   "x": "Ha encendido el fuego",
   "y": "Llega con la ropa empapada",
   "f": "Esa ropa hay que quitársela. Es una cuestión de supervivencia.",
   "g": "El calor solo puede venir del otro.",
   "s": ["Se apaga el fuego y hay que inventar otra manera de no pasar frío.", "La tormenta ha bloqueado la puerta hasta el amanecer.", "La persona empapada sabía perfectamente que había alguien dentro."]
  },
  {
   "n": 3,
   "t": "Club privado",
   "l": "Un reservado de terciopelo",
   "x": "Baila solo para una persona",
   "y": "Ha pagado por mirar",
   "f": "La norma de la casa es sencilla: no se toca. Todavía.",
   "g": "Quien baila puede romper la norma; quien mira, no.",
   "s": ["Se cambia la norma: ahora se puede tocar, pero no besar.", "La música para y el baile continúa.", "Quien miraba sube al escenario."]
  },
  {
   "n": 3,
   "t": "Camarote 9",
   "l": "Un crucero en alta mar",
   "x": "Es capitana o capitán del barco",
   "y": "Se ha colado sin pasaje",
   "f": "Tiene dos opciones: el calabozo o convencerme.",
   "g": "Cada argumento debe ser más atrevido que el anterior.",
   "s": ["El mar se agita: agarraos a lo que tengáis más cerca.", "El polizón conoce un secreto de la capitanía.", "Desde este momento manda quien se coló."]
  },
  {
   "n": 3,
   "t": "La cata prohibida",
   "l": "Una bodega a la luz de las velas",
   "x": "Guarda la botella más cara",
   "y": "Ha venido a probarlo todo",
   "f": "No está en venta. Pero hay cosas que sí se pueden compartir.",
   "g": "Los sabores se prueban sobre la piel.",
   "s": ["La vela se consume: seguid a oscuras.", "La botella estaba vacía. Lo valioso era quien la guardaba.", "Hay que describir al otro con palabras de catador, sin ropa."]
  },
  {
   "n": 3,
   "t": "Estudio 54",
   "l": "Un camerino después del concierto",
   "x": "Acaba de bajar del escenario",
   "y": "Ha conseguido un pase de última hora",
   "f": "Todos gritaban mi nombre, pero yo solo te oía a ti.",
   "g": "La puerta no tiene pestillo y eso forma parte del juego.",
   "s": ["Piden un bis: tenéis lo que dura una canción.", "El admirador tiene una canción escrita sobre la estrella.", "El espejo del camerino está rodeado de luces y no pensáis apagarlas."]
  }
 ],
 "posiciones": [
  {
   "n": 1,
   "t": "La cuchara",
   "i": "luna",
   "d": "De lado, uno detrás del otro, con los cuerpos encajados y un brazo rodeando la cintura.",
   "e": "Ideal para mañanas sin alarma.",
   "v": "Dobla las rodillas de quien va delante hacia el pecho.",
   "r": "Mecerse, casi sin moverse."
  },
  {
   "n": 1,
   "t": "El loto",
   "i": "loto",
   "d": "Sentados frente a frente, piernas entrelazadas, frente contra frente.",
   "e": "Respirad a la vez antes de moveros.",
   "v": "Cruzad los brazos por la espalda del otro y no os soltéis.",
   "r": "Olas largas, al compás de la respiración."
  },
  {
   "n": 1,
   "t": "El ancla",
   "i": "ancla",
   "d": "Uno se tumba sobre el otro y se queda quieto, dejando caer todo el peso con cuidado.",
   "e": "Un minuto entero solo de besos.",
   "v": "Quien está debajo rodea con las piernas y aprieta.",
   "r": "Quietud total y luego un solo movimiento lento."
  },
  {
   "n": 1,
   "t": "El columpio",
   "i": "estrella",
   "d": "Uno se sienta al borde de la cama y el otro en su regazo, abrazando con las piernas.",
   "e": "Con una canción lenta de fondo.",
   "v": "Apoyad los pies en el suelo para balancearos mejor.",
   "r": "De vaivén, como una canción de cuna."
  },
  {
   "n": 1,
   "t": "El nido",
   "i": "loto",
   "d": "Hechos un ovillo bajo la manta, cara a cara, con las piernas enredadas de cualquier manera.",
   "e": "Solo vale moverse para acercarse más.",
   "v": "Quien quiera, se tumba encima sin deshacer el nudo.",
   "r": "Perezoso, de domingo por la mañana."
  },
  {
   "n": 1,
   "t": "Sofá para dos",
   "i": "luna",
   "d": "Uno recostado en el reposabrazos y el otro acomodado de espaldas entre sus piernas.",
   "e": "Con una película que nadie mira.",
   "v": "Las manos de quien está detrás dan la vuelta por la cintura.",
   "r": "Caricias primero; lo demás, cuando salga."
  },
  {
   "n": 1,
   "t": "La hamaca",
   "i": "ancla",
   "d": "Uno tumbado boca arriba y el otro atravesado sobre él, como quien se echa la siesta.",
   "e": "Ventana abierta y piel templada.",
   "v": "Girad hasta quedar en diagonal en la cama.",
   "r": "Balanceo corto y constante."
  },
  {
   "n": 1,
   "t": "Mejilla con mejilla",
   "i": "corazon",
   "d": "Uno encima del otro, con las piernas juntas y las caras pegadas.",
   "e": "Decíos cosas bonitas sin separaros.",
   "v": "Entrelazad las manos por encima de la cabeza.",
   "r": "Milímetro a milímetro."
  },
  {
   "n": 1,
   "t": "La barca",
   "i": "estrella",
   "d": "Sentados frente a frente, apoyados en las manos hacia atrás y con las piernas cruzadas sobre las del otro.",
   "e": "Miraos como si acabarais de conoceros.",
   "v": "Cogeos de los antebrazos y tirad por turnos.",
   "r": "Remando: uno va, el otro vuelve."
  },
  {
   "n": 1,
   "t": "Manta compartida",
   "i": "vela",
   "d": "De lado y frente a frente, con una pierna por encima de la cadera del otro.",
   "e": "Perfecta para hacer el amor hablando bajito.",
   "v": "Subid más la pierna y pegad los pechos.",
   "r": "Suave, con paradas para reíros."
  },
  {
   "n": 2,
   "t": "La amazona",
   "i": "corona",
   "d": "Quien está arriba marca el ritmo; quien está abajo solo puede mirar y sujetar las caderas.",
   "e": "Luz encendida.",
   "v": "Inclínate hacia delante hasta que os podáis besar.",
   "r": "Círculos lentos y un sprint corto."
  },
  {
   "n": 2,
   "t": "El puente",
   "i": "luna",
   "d": "Boca arriba, con un cojín bajo las caderas y las piernas sobre los hombros del otro.",
   "e": "Buscad el cojín más firme de la casa.",
   "v": "Baja una pierna a la cama y deja la otra en alto.",
   "r": "Profundo y pausado."
  },
  {
   "n": 2,
   "t": "Espejo",
   "i": "antifaz",
   "d": "Los dos de pie, mirando hacia el mismo lado, delante de un espejo.",
   "e": "Prohibido cerrar los ojos.",
   "v": "Quien está delante apoya las manos en el marco.",
   "r": "Lento mientras os miráis; rápido cuando alguien aparte la vista."
  },
  {
   "n": 2,
   "t": "La tijera",
   "i": "lazo",
   "d": "Tumbados en sentidos distintos, con las piernas cruzadas, cogidos de las manos.",
   "e": "Despacio funciona mejor.",
   "v": "Cambiad el ángulo girando un poco las caderas.",
   "r": "Tres suaves, una intensa."
  },
  {
   "n": 2,
   "t": "Trono de cojines",
   "i": "corona",
   "d": "Uno sentado contra el cabecero y el otro a horcajadas, dominando la escena.",
   "e": "Con la camisa abierta, pero puesta.",
   "v": "Reclínate hacia atrás apoyándote en sus rodillas.",
   "r": "Empieza quien está abajo y termina quien está arriba."
  },
  {
   "n": 2,
   "t": "La encimera",
   "i": "copa",
   "d": "Uno sentado al borde de la cocina y el otro de pie entre sus piernas.",
   "e": "Que la cena espere.",
   "v": "Baja los pies al suelo y date la vuelta.",
   "r": "Ansioso al principio, juguetón después."
  },
  {
   "n": 2,
   "t": "La esfinge",
   "i": "antifaz",
   "d": "Boca abajo, apoyado en los codos, con el otro tendido a lo largo de la espalda.",
   "e": "Ideal para hablar al oído.",
   "v": "Desliza una almohada bajo la pelvis.",
   "r": "Presión continua, poco recorrido."
  },
  {
   "n": 2,
   "t": "Escalera al cielo",
   "i": "llama",
   "d": "En un escalón firme: uno sentado y el otro arrodillado un poco más abajo.",
   "e": "Coged algo blando para las rodillas.",
   "v": "El de arriba se tumba hacia atrás en el rellano.",
   "r": "Con paradas a propósito."
  },
  {
   "n": 2,
   "t": "La media luna",
   "i": "luna",
   "d": "De lado, en forma de arco, uno se encaja detrás y levanta la pierna del otro.",
   "e": "Una mano queda libre: usadla.",
   "v": "Quien está delante gira el torso para besar.",
   "r": "Constante, como un tambor lejano."
  },
  {
   "n": 2,
   "t": "El abrazo del oso",
   "i": "loto",
   "d": "De rodillas los dos, pecho contra espalda y brazos bien cerrados.",
   "e": "Frente al cabecero, por si hace falta agarrarse.",
   "v": "Echaos hacia delante sin romper el abrazo.",
   "r": "Va creciendo y frena de golpe."
  },
  {
   "n": 3,
   "t": "Contra la pared",
   "i": "llama",
   "d": "De pie, uno apoyado en la pared y con una pierna rodeando al otro.",
   "e": "Sin llegar al dormitorio.",
   "v": "Date la vuelta y apoya las palmas en la pared.",
   "r": "Urgente, con pausas para besaros."
  },
  {
   "n": 3,
   "t": "La silla",
   "i": "corona",
   "d": "Uno sentado en una silla firme y el otro encima, dándole la espalda.",
   "e": "Quien está sentado, con las manos a la espalda.",
   "v": "Gírate para quedar cara a cara.",
   "r": "Lo marca quien está encima, sin avisar."
  },
  {
   "n": 3,
   "t": "Al borde",
   "i": "ancla",
   "d": "Uno tumbado al filo de la cama y el otro de pie, sujetándole las piernas.",
   "e": "Alternad muy lento y muy rápido.",
   "v": "Boca abajo, con las caderas justo en el filo.",
   "r": "Un minuto de calma y diez segundos de tormenta."
  },
  {
   "n": 3,
   "t": "A elección",
   "i": "estrella",
   "d": "Repetid vuestra favorita, pero en un sitio de la casa donde nunca la hayáis probado.",
   "e": "Tenéis un minuto para elegir el sitio.",
   "v": "Repetidla con los papeles cambiados.",
   "r": "El contrario al que usáis siempre."
  },
  {
   "n": 3,
   "t": "El arco",
   "i": "estrella",
   "d": "Quien está encima se arquea hacia atrás con las manos en los tobillos del otro.",
   "e": "Las vistas son la mitad del premio.",
   "v": "Sube solo una mano y guía la del otro.",
   "r": "Intenso y corto, repetido."
  },
  {
   "n": 3,
   "t": "La carretilla lenta",
   "i": "ancla",
   "d": "Apoyado en los antebrazos sobre la cama, mientras el otro sostiene las piernas desde atrás.",
   "e": "Medio minuto basta; no es una competición.",
   "v": "Rodillas a la cama en cuanto os canséis.",
   "r": "Firme, sin acelerones."
  },
  {
   "n": 3,
   "t": "Bajo la ducha",
   "i": "hielo",
   "d": "De pie, espalda contra pecho, una pierna apoyada en un borde estable y buena alfombrilla.",
   "e": "El agua, más caliente que templada.",
   "v": "Mírale de frente y cuélgate de su cuello.",
   "r": "El que marque el agua al caer."
  },
  {
   "n": 3,
   "t": "La ofrenda",
   "i": "corona",
   "d": "Uno tumbado en la mesa y el otro sentado delante, con todo el tiempo del mundo.",
   "e": "Es una postura para la boca.",
   "v": "Los pies sobre los hombros.",
   "r": "Lentísimo y sin contestar a los ruegos."
  },
  {
   "n": 3,
   "t": "El felino",
   "i": "llama",
   "d": "A cuatro apoyos, con la espalda curvada y el otro de rodillas detrás.",
   "e": "Una mano en la cadera y otra en el pelo, con mimo.",
   "v": "Baja el pecho hasta el colchón.",
   "r": "Alternad caricia larga y golpe de cadera."
  },
  {
   "n": 3,
   "t": "Cruce de caminos",
   "i": "lazo",
   "d": "Boca arriba y boca abajo a la vez, en sentidos opuestos, cada uno ocupado con el otro.",
   "e": "Gana quien se distraiga más tarde.",
   "v": "De lado resulta más cómodo.",
   "r": "Imitad exactamente el ritmo del otro."
  }
 ],
 "sabores": ["Fresa", "Chocolate negro", "Miel", "Nata montada", "Mango", "Uva fría", "Queso curado", "Mermelada", "Limón", "Vino dulce", "Café frío", "Plátano", "Yogur", "Canela", "Galleta", "Cereza", "Aceituna", "Leche condensada", "Dátil", "Chocolate blanco", "Coco", "Frambuesa", "Naranja", "Jengibre", "Menta", "Caramelo", "Almendra", "Higo", "Piña", "Vainilla", "Aguacate", "Tomate con sal", "Helado", "Crema de cacao", "Sandía"]
};
