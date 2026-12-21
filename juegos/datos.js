/* Contenido de los juegos.
   {a} = quien tiene el turno · {b} = la otra persona.
   Los textos van por nivel: [suave, picante, fuego]. Un número al final son los segundos del cronómetro. */
const DATOS = {
  desafios: [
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
      ["p", "Hasta tu próximo turno, {b} decide dónde pones las manos."]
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
      ["p", "Siéntate en el regazo de {b} y cuéntale un secreto."]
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
      ["p", "Quien tenga más ropa puesta pierde dos prendas ahora mismo."]
    ]
  ],

  verdad: [
    [
      "¿Qué fue lo primero que pensaste al verme?", "¿Qué gesto mío te derrite sin que yo lo sepa?",
      "¿Cuál es tu recuerdo favorito de los dos?", "¿Qué canción te recuerda a mí y por qué?",
      "¿En qué momento supiste que esto iba en serio?", "¿Qué te gustaría que hiciéramos más a menudo?",
      "¿Cuál ha sido nuestra mejor cita?", "¿Qué te da ternura de mí?",
      "¿Qué viaje sueñas con hacer conmigo?", "¿Qué detalle mío no olvidarás nunca?",
      "¿Cuál es tu forma preferida de que te abrace?", "¿Qué has contado de mí a tus amigos?"
    ],
    [
      "¿En qué sitio poco apropiado has pensado en besarme?", "¿Qué prenda mía te gusta más… quitarme?",
      "¿Cuál es el beso nuestro que más recuerdas?", "¿Has soñado conmigo algo que no me contaste?",
      "¿Qué mensaje mío te ha hecho sonrojarte?", "¿Dónde te gusta más que te bese?",
      "¿Prefieres despacio y largo, o de repente y sin avisar?", "¿Qué es lo más atrevido que harías esta noche?",
      "¿Qué parte de tu cuerpo te gusta que mire?", "¿Luz encendida, velas o a oscuras?",
      "¿Qué hago sin querer que te enciende?", "¿A qué película nos pareceríamos esta noche?"
    ],
    [
      "¿Cuál es la fantasía que más se repite en tu cabeza?", "¿Qué te gustaría que te pidiera y nunca te pido?",
      "¿Cuál ha sido nuestra mejor noche y por qué?", "¿Prefieres mandar o que mande yo?",
      "¿En qué lugar te gustaría que nos dejáramos llevar?", "¿Qué te gustaría repetir hoy mismo?",
      "¿Qué cosa nueva probarías conmigo?", "¿Qué me harías si tuviera los ojos vendados?",
      "¿Qué palabra mía al oído te hace perder la cabeza?", "¿Qué juego te da curiosidad y un poco de vergüenza?",
      "¿Qué es lo que más echas de menos cuando dormimos separados?", "¿Qué ritmo te gusta más y cuándo quieres que cambie?"
    ]
  ],

  reto: [
    [
      ["Imita la primera vez que hablaste con {b}."], ["Haz reír a {b} sin tocarle.", 30],
      ["Da un beso de película a {b}, con música y todo."], ["Manda a {b} un mensaje de amor ahora mismo y observa cómo lo lee."],
      ["Baila para {b} la canción que elija.", 45], ["Dile un piropo a {b} con acento extranjero."],
      ["Da la mano a {b} y no la sueltes hasta tu próximo turno."], ["Inventa un apodo cariñoso para {b} y úsalo toda la noche."],
      ["Lleva a {b} en brazos (o a caballito) hasta otra habitación."], ["Besa a {b} en diez sitios distintos de la cara.", 30],
      ["Haz un masaje de manos a {b}.", 60], ["Brinda por {b} con un discurso de boda.", 45]
    ],
    [
      ["Quítate una prenda como si fuera un espectáculo.", 30], ["Besa a {b} detrás de la oreja hasta que se le ponga la piel de gallina.", 30],
      ["Cámbiate la camiseta con {b}, sin apagar la luz."], ["Muerde con cuidado el labio inferior de {b}."],
      ["Desabrocha un botón o una cremallera de {b} con una sola mano."], ["Haz una sesión de fotos con la mirada: posa para {b}, sin móvil.", 30],
      ["Da a {b} un beso con sabor: busca algo dulce en la cocina."], ["Dibuja un corazón con la lengua en el cuello de {b}."],
      ["Baila pegando tu espalda al pecho de {b}.", 60], ["Seduce a {b} usando solo una silla.", 45],
      ["Susurra la receta de una tortilla con la voz más sensual que tengas.", 30], ["Deja que {b} te bese donde quiera sin moverte.", 45]
    ],
    [
      ["Quédate en ropa interior hasta el final de la partida."], ["Besa el interior de los muslos de {b} sin pasar de ahí.", 45],
      ["Guía las manos de {b} por tu cuerpo sin decir una palabra.", 60], ["Véndate los ojos y deja que {b} haga lo que quiera.", 90],
      ["Haz un baile privado en el regazo de {b}. Las manos de {b}, quietas.", 90], ["Cumple el primer deseo que {b} te diga al oído."],
      ["Llévate a {b} a la pared más cercana y bésale como si os fueran a pillar.", 45], ["Desnuda a {b} sin que tus manos toquen su piel."],
      ["Provoca a {b} durante un minuto sin llegar a besarle.", 60], ["Ata las muñecas de {b} con un pañuelo flojo y decide qué viene ahora.", 90],
      ["Mostrad cada uno en el cuerpo del otro dónde queréis el próximo beso."], ["Pon una alarma de dos minutos. Hasta que suene, solo se permiten los labios.", 120]
    ]
  ],

  // Un texto por nivel
  ruleta: [
    { n: "Beso", i: "labios", t: [["Un beso lento en los labios.", 20], ["Un beso en el cuello, sin manos.", 30], ["{b} elige el lugar exacto del beso.", 45]] },
    { n: "Copa", i: "copa", t: [["Brindad con los brazos entrelazados."], ["Da de beber a {b} de tu copa, muy despacio."], ["Bebe un sorbo directamente de la piel de {b}."]] },
    { n: "Masaje", i: "vela", t: [["Masaje en los pies de {b}.", 90], ["Masaje en la espalda de {b}, sin camiseta.", 120], ["Masaje con aceite donde {b} te diga.", 180]] },
    { n: "Prenda", i: "lazo", t: [["Quítate los zapatos y los calcetines con estilo."], ["{b} te quita una prenda."], ["{b} te quita dos prendas, sin prisa."]] },
    { n: "Hielo", i: "hielo", t: [["Beso con los labios fríos: hielo primero, {b} después."], ["Un cubito por la espalda de {b}.", 30], ["Un cubito, el cuerpo de {b} y tu boca detrás.", 60]] },
    { n: "Susurro", i: "nota", t: [["Dile al oído a {b} algo bonito que nunca le hayas dicho."], ["Dile al oído qué te gustaría hacerle."], ["Dile al oído una fantasía, con todos los detalles.", 45]] },
    { n: "Antifaz", i: "antifaz", t: [["Con los ojos cerrados, reconoce la cara de {b} con los dedos.", 30], ["{b} con los ojos vendados: sorpréndele con tres caricias."], ["{b} con los ojos vendados y tú al mando.", 120]] },
    { n: "Deseo", i: "estrella", t: [["{b} te concede un capricho romántico."], ["{b} te concede un deseo de un minuto.", 60], ["{b} te concede un deseo. Sin reloj."]] }
  ],

  rol: [
    { n: 1, t: "Desconocidos en el tren", l: "Un vagón de noche", x: "Viaja sin billete", y: "Ocupa el asiento de enfrente", f: "¿Este asiento está libre o me esperabas a mí?", g: "No podéis decir vuestros nombres reales." },
    { n: 1, t: "La cita de 1955", l: "Una terraza con gramola", x: "Invita a bailar", y: "Se hace de rogar", f: "Llevo tres canciones reuniendo valor para acercarme.", g: "Nada de besos hasta la tercera canción." },
    { n: 1, t: "Clase particular", l: "Un estudio de baile", x: "Enseña los pasos", y: "Aprende demasiado rápido", f: "Más cerca. El tango no se baila a distancia.", g: "Cada pisotón se paga con un beso." },
    { n: 1, t: "El retrato", l: "Una buhardilla de artista", x: "Dibuja", y: "Posa", f: "No te muevas… aunque así me cuesta concentrarme.", g: "Hay que hacer el dibujo de verdad." },
    { n: 2, t: "Agente doble", l: "El bar de un hotel", x: "Guarda un secreto", y: "Viene a sacárselo", f: "Podemos hacerlo por las buenas o por las muy buenas.", g: "El secreto se escribe en un papel y se esconde en la ropa." },
    { n: 2, t: "Masajista a domicilio", l: "Vuestro dormitorio, con velas", x: "Trae el aceite", y: "Ha reservado una hora", f: "Dígame dónde nota más tensión.", g: "Tratarse de usted hasta que alguien no pueda más." },
    { n: 2, t: "Servicio de habitaciones", l: "La suite 214", x: "Llama a la puerta", y: "No había pedido nada", f: "Cortesía de la casa. ¿Dónde se lo dejo?", g: "Hay que llamar a la puerta de verdad." },
    { n: 2, t: "El reencuentro", l: "Una estación, diez años después", x: "Nunca lo superó", y: "Finge que sí", f: "Sigues mirándome igual que entonces.", g: "Inventad juntos por qué os separasteis." },
    { n: 3, t: "La apuesta", l: "Un casino privado", x: "Lo ha perdido todo", y: "Propone otra forma de pagar", f: "Me quedan una carta y la camisa. Tú eliges.", g: "Se juega a la carta más alta. Quien pierde, se quita algo." },
    { n: 3, t: "Ladrón de guante blanco", l: "Una mansión a oscuras", x: "Ha entrado a robar", y: "Enciende la luz", f: "Las joyas no están ahí. ¿Buscabas otra cosa?", g: "Hay que registrar a fondo a quien ha entrado." },
    { n: 3, t: "Majestad", l: "Los aposentos reales", x: "Lleva la corona", y: "Cumple sus órdenes", f: "Esta noche no quiero consejos. Quiero obediencia.", g: "A mitad de escena, la corona cambia de cabeza." },
    { n: 3, t: "Última noche en la ciudad", l: "Un hotel junto al puerto", x: "Se marcha al amanecer", y: "Quiere que se quede", f: "Tienes hasta que salga el sol para convencerme.", g: "Prohibido mirar el reloj." }
  ],

  // Solo texto: nombre, cómo se hace y un detalle para el ambiente
  posiciones: [
    { n: 1, t: "La cuchara", i: "luna", d: "De lado, uno detrás del otro, con los cuerpos encajados y un brazo rodeando la cintura.", e: "Ideal para mañanas sin alarma." },
    { n: 1, t: "El loto", i: "loto", d: "Sentados frente a frente, piernas entrelazadas, frente contra frente.", e: "Respirad a la vez antes de moveros." },
    { n: 1, t: "El ancla", i: "ancla", d: "Uno se tumba sobre el otro y se queda quieto, dejando caer todo el peso con cuidado.", e: "Un minuto entero solo de besos." },
    { n: 1, t: "El columpio", i: "estrella", d: "Uno se sienta al borde de la cama y el otro en su regazo, abrazando con las piernas.", e: "Con una canción lenta de fondo." },
    { n: 2, t: "La amazona", i: "corona", d: "Quien está arriba marca el ritmo; quien está abajo solo puede mirar y sujetar las caderas.", e: "Luz encendida." },
    { n: 2, t: "El puente", i: "luna", d: "Boca arriba, con un cojín bajo las caderas y las piernas sobre los hombros del otro.", e: "Buscad el cojín más firme de la casa." },
    { n: 2, t: "Espejo", i: "antifaz", d: "Los dos de pie, mirando hacia el mismo lado, delante de un espejo.", e: "Prohibido cerrar los ojos." },
    { n: 2, t: "La tijera", i: "lazo", d: "Tumbados en sentidos distintos, con las piernas cruzadas, cogidos de las manos.", e: "Despacio funciona mejor." },
    { n: 3, t: "Contra la pared", i: "llama", d: "De pie, uno apoyado en la pared y con una pierna rodeando al otro.", e: "Sin llegar al dormitorio." },
    { n: 3, t: "La silla", i: "corona", d: "Uno sentado en una silla firme y el otro encima, dándole la espalda.", e: "Quien está sentado, con las manos a la espalda." },
    { n: 3, t: "Al borde", i: "ancla", d: "Uno tumbado al filo de la cama y el otro de pie, sujetándole las piernas.", e: "Alternad muy lento y muy rápido." },
    { n: 3, t: "A elección", i: "estrella", d: "Repetid vuestra favorita, pero en un sitio de la casa donde nunca la hayáis probado.", e: "Tenéis un minuto para elegir el sitio." }
  ],

  sabores: ["Fresa", "Chocolate negro", "Miel", "Nata montada", "Mango", "Uva fría", "Queso curado", "Mermelada", "Limón", "Vino dulce", "Café frío", "Plátano", "Yogur", "Canela", "Galleta", "Cereza", "Aceituna", "Leche condensada"],
  servir: [
    ["en una cuchara, rozando antes sus labios", "con los dedos, muy despacio", "tras tres segundos dejando que lo huela", "a trocitos, haciéndole esperar"],
    ["directamente de tus labios", "sobre la punta de tu dedo", "en el dorso de tu mano", "en tu cuello: que lo encuentre a besos"],
    ["en tu clavícula", "en tu ombligo", "en un punto de tu piel que tenga que buscar", "sobre su piel, y lo pruebas tú primero"]
  ],
  acierto: ["Gana un beso con ese mismo sabor.", "Elige dónde quiere el próximo beso.", "Puede quitarle una prenda a quien sirve.", "Gana un masaje de un minuto."],
  fallo: ["Pierde una prenda.", "Debe un beso de treinta segundos.", "Repite con los ojos vendados y las manos quietas.", "Tiene que confesar un secreto."],

  // Del centro hacia fuera
  diana: [
    { p: 10, n: "¡Pleno!", t: ["{b} te debe un capricho romántico esta semana.", "{b} te concede un deseo de dos minutos.", "{b} hace realidad ahora mismo el deseo que le digas al oído."] },
    { p: 6, n: "Muy cerca", t: ["Un beso largo donde tú digas.", "Elige qué prenda se quita {b}.", "Elige qué prenda se quita {b}… y cómo."] },
    { p: 3, n: "Buen tiro", t: ["{b} te da un masaje en los hombros.", "{b} te besa el cuello durante medio minuto.", "{b} te acaricia un minuto donde quieras."] },
    { p: 1, n: "Por los pelos", t: ["Un beso rápido y a otra cosa.", "Un mordisquito en la oreja.", "Un beso de tornillo sin manos."] }
  ],
  dianaFuera: ["Dile a {b} un piropo para compensar.", "Te quitas una prenda.", "{b} decide tu castigo."],

  copa: [
    [
      ["Brindis", "Brindad por el día en que os conocisteis, sin apartar la mirada."],
      ["Sorbo de memoria", "¿Qué llevaba puesto {b} en vuestra primera cita? Si fallas, bebes. Si aciertas, bebe {b}."],
      ["Cata", "Describe el vino como si describieras a {b}. Un sorbo por cada adjetivo repetido."],
      ["Yo nunca", "Di algo que nunca hayas hecho con {b} y te gustaría. Quien lo haya pensado, bebe."],
      ["Pausa", "Un vaso de agua cada uno y un beso largo. La noche es joven."],
      ["A la vez", "Contad hasta tres y decid quién dio el primer paso. Si no coincidís, bebéis los dos."],
      ["Copa cruzada", "Bebed con los brazos entrelazados y terminad en beso."],
      ["Piropo o sorbo", "Por turnos, un piropo cada uno. Quien tarde más de tres segundos, bebe."]
    ],
    [
      ["Labios de vino", "Moja tus labios en la copa y deja que {b} los pruebe."],
      ["Prenda o sorbo", "{b} elige: quitarse una prenda o contestar a lo que le preguntes."],
      ["Yo nunca", "Di algo atrevido que nunca hayas hecho. Quien sí lo haya hecho, bebe y lo cuenta."],
      ["Más probable", "¿Quién es más probable que empiece esta noche? Señalad a la vez. Quien reciba más dedos, bebe."],
      ["Mirada", "Miraos sin tocaros. Quien se acerque primero, pierde una prenda.", 45],
      ["Pausa", "Agua para los dos. Mientras tanto, dile a {b} qué te apetece después."],
      ["Etiqueta", "Ponle nombre a un vino inspirado en la mejor noche con {b}. Si se ríe, le debes un beso en el cuello."],
      ["Dos verdades", "Di dos deseos verdaderos y uno falso. Si {b} no pilla el falso, se quita algo."]
    ],
    [
      ["Copa de piel", "Deja caer una gota de vino en la clavícula de {b} y no la desperdicies."],
      ["Yo nunca", "Di una fantasía que nunca hayas cumplido. Si {b} también la tiene, ya hay plan."],
      ["Última gota", "Busca con los labios el rincón de {b} que mejor combina con este vino.", 60],
      ["Quien manda, sirve", "{b} se queda sin manos hasta el próximo turno: tú decides cuándo bebe y cuándo besa."],
      ["Todo o nada", "Cara o cruz. Quien pierda, se queda en ropa interior."],
      ["Pausa", "Agua, un respiro y una pregunta: ¿seguimos aquí o en la cama?"],
      ["A oscuras", "Apagad la luz. Encuentra los labios de {b} usando solo los tuyos.", 60],
      ["Brindis final", "Dile a {b} al oído cómo quieres que termine esta noche. Dejad las copas en la mesa."]
    ]
  ]
};
