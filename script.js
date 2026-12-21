/* =========================================================
   Ruleta de Citas · José & Zareli — lógica (JavaScript puro)
   ========================================================= */
(() => {
  "use strict";

  const EL = "José";
  const ELLA = "Zareli";

  // ---------- Ideas normales (30) ----------
  // presupuesto: gratis | barato | especial · lugar: casa | calle
  const IDEAS_NORMALES = [
    { id: "n01", emoji: "🗺️", nombre: "Cita a ciegas en el mapa", corto: "Mapa al azar", categoria: "Aventura", presupuesto: "gratis", lugar: "calle", descripcion: "Cerrad los ojos, señalad un punto cercano del mapa y id a descubrir qué hay allí.", reto: "Volver sin usar el GPS" },
    { id: "n02", emoji: "🎞️", nombre: "La película de nuestros inicios", corto: "Cine recuerdo", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Volved a ver la peli de vuestra primera cita, o la que más os recuerde a cuando os conocisteis.", reto: "Pausar y contar qué pensabais el uno del otro" },
    { id: "n03", emoji: "🧺", nombre: "Cena con ingrediente misterioso", corto: "Ingrediente secreto", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Cada uno compra un ingrediente secreto y tenéis que inventar un plato que use los dos.", reto: "Emplatado de restaurante con estrella" },
    { id: "n04", emoji: "⏳", nombre: "Cápsula del tiempo", corto: "Cápsula", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Escribid cartas para abrir dentro de un año y guardadlas con una foto y un pequeño objeto.", reto: "Incluir una predicción loca para el año que viene" },
    { id: "n05", emoji: "🌌", nombre: "Picnic nocturno de estrellas", corto: "Picnic estelar", categoria: "Romántico", presupuesto: "barato", lugar: "calle", descripcion: "Manta, termo de chocolate caliente y una app de constelaciones, lejos de las luces.", reto: "Inventar una constelación y ponerle vuestro nombre" },
    { id: "n06", emoji: "🎨", nombre: "Retratos a ciegas", corto: "Retrato a ciegas", categoria: "Creativo", presupuesto: "barato", lugar: "casa", descripcion: "Dibujaos mirándoos a los ojos, sin mirar el papel. El resultado más ridículo se enmarca.", reto: "Firmarlos como pintores famosos" },
    { id: "n07", emoji: "🧩", nombre: "Búsqueda del tesoro en casa", corto: "Tesoro en casa", categoria: "Juegos", presupuesto: "gratis", lugar: "casa", descripcion: "Uno esconde pistas por la casa que llevan a un premio. La próxima vez se cambian los papeles.", reto: "Tiempo límite: 30 minutos" },
    { id: "n08", emoji: "🚋", nombre: "El primer tranvía que pase", corto: "Tranvía al azar", categoria: "Aventura", presupuesto: "barato", lugar: "calle", descripcion: "Subid al primer tranvía o bus que llegue y bajad en la parada que os llame la atención.", reto: "Sin móviles" },
    { id: "n09", emoji: "🍷", nombre: "Cata a ciegas en casa", corto: "Cata a ciegas", categoria: "Gastronomía", presupuesto: "especial", lugar: "casa", descripcion: "Vinos, quesos o chocolates tapados. Adivinad cuál es cuál y puntuadlos como expertos.", reto: "Vestidos elegantes" },
    { id: "n10", emoji: "💃", nombre: "Clase de baile en el salón", corto: "Baile en casa", categoria: "Diversión", presupuesto: "gratis", lugar: "casa", descripcion: "Elegid un baile (bachata, tango, swing) y aprendedlo con un vídeo hasta que salga.", reto: "Grabar el baile final y guardarlo" },
    { id: "n11", emoji: "📚", nombre: "Un libro elegido por el otro", corto: "Libro secreto", categoria: "Cultura", presupuesto: "barato", lugar: "calle", descripcion: "En una librería, separaos 20 minutos y elegid un libro para el otro, con dedicatoria.", reto: "Máximo 15 € cada uno" },
    { id: "n12", emoji: "🌅", nombre: "Desayuno viendo el amanecer", corto: "Amanecer", categoria: "Romántico", presupuesto: "barato", lugar: "calle", descripcion: "Madrugad, preparad un termo de café y ved salir el sol desde un sitio alto.", reto: `${ELLA} elige la música del camino` },
    { id: "n13", emoji: "🎤", nombre: "Concierto de karaoke con entradas", corto: "Karaoke VIP", categoria: "Diversión", presupuesto: "gratis", lugar: "casa", descripcion: "Haced entradas, montad un escenario con lámparas y preparad cinco canciones cada uno.", reto: "Un dueto obligatorio" },
    { id: "n14", emoji: "🏺", nombre: "Taller de cerámica", corto: "Cerámica", categoria: "Creativo", presupuesto: "especial", lugar: "calle", descripcion: "Una clase de torno o modelado. Cada uno hace una taza para el otro.", reto: "Grabar en ella las iniciales del otro" },
    { id: "n15", emoji: "🍓", nombre: "Picnic de un solo color", corto: "Picnic de color", categoria: "Gastronomía", presupuesto: "barato", lugar: "calle", descripcion: "Elegid un color: toda la comida del picnic tiene que ser de ese color.", reto: "Ir vestidos a juego con el color" },
    { id: "n16", emoji: "🎲", nombre: "Torneo de juegos con trofeo", corto: "Torneo", categoria: "Juegos", presupuesto: "gratis", lugar: "casa", descripcion: "Tres juegos y un marcador. Quien gane elige el plan de la próxima cita.", reto: "Quien pierda prepara el desayuno" },
    { id: "n17", emoji: "🛶", nombre: "Paseo en barca", corto: "En barca", categoria: "Aventura", presupuesto: "barato", lugar: "calle", descripcion: "Alquilad una barca o un kayak en un lago o un río y remad sin prisa.", reto: "Foto romántica en mitad del agua" },
    { id: "n18", emoji: "🕯️", nombre: "Las 36 preguntas para enamorarse", corto: "36 preguntas", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Haceos las 36 preguntas a la luz de las velas y terminad con 4 minutos mirándoos a los ojos.", reto: "Sin móviles" },
    { id: "n19", emoji: "🌿", nombre: "Jardín botánico y una planta nuestra", corto: "Botánico", categoria: "Relax", presupuesto: "barato", lugar: "calle", descripcion: "Pasead entre plantas y elegid una para cuidar juntos en casa.", reto: "Ponerle nombre a la planta" },
    { id: "n20", emoji: "📸", nombre: "Recrear nuestras fotos antiguas", corto: "Recrear fotos", categoria: "Creativo", presupuesto: "gratis", lugar: "calle", descripcion: "Volved a los lugares de vuestras primeras fotos y repetid la misma pose.", reto: "Llevar la misma ropa, si aún la tenéis" },
    { id: "n21", emoji: "🍜", nombre: "La vuelta al mundo en una cena", corto: "Vuelta al mundo", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Entrante de un país, principal de otro y postre de un tercero, con música de cada sitio.", reto: "Decorar la mesa según el país" },
    { id: "n22", emoji: "🎡", nombre: "Feria o parque de atracciones", corto: "Feria", categoria: "Diversión", presupuesto: "especial", lugar: "calle", descripcion: "Algodón de azúcar, la noria al atardecer y un peluche ganado a pulso.", reto: "Subir a la atracción que más miedo os dé" },
    { id: "n23", emoji: "🛁", nombre: "Spa de lujo en casa", corto: "Spa casero", categoria: "Relax", presupuesto: "barato", lugar: "casa", descripcion: "Mascarillas, toallas calientes, velas y masajes por turnos.", reto: "Albornoz y música de spa obligatorios" },
    { id: "n24", emoji: "🖼️", nombre: "Museo con misión", corto: "Museo misión", categoria: "Cultura", presupuesto: "barato", lugar: "calle", descripcion: "Cada uno busca la obra que mejor represente vuestra relación y la defiende ante el otro.", reto: "Explicarla como guía turístico" },
    { id: "n25", emoji: "🚲", nombre: "Ruta en bici con merienda", corto: "Ruta en bici", categoria: "Aventura", presupuesto: "gratis", lugar: "calle", descripcion: "Un carril bici, un parque o la orilla de un río, con parada para merendar.", reto: "Parar en un sitio que ninguno conozca" },
    { id: "n26", emoji: "🎬", nombre: "Rodar nuestro propio corto", corto: "Rodar un corto", categoria: "Creativo", presupuesto: "gratis", lugar: "casa", descripcion: "Guion, vestuario y un corto de 3 minutos con el móvil. Estreno con palomitas.", reto: "Tiene que ser de misterio" },
    { id: "n27", emoji: "🍸", nombre: "Coctelería casera", corto: "Coctelería", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Inventad un cóctel con vuestro nombre y diseñad la carta del bar.", reto: "Vestidos elegantes" },
    { id: "n28", emoji: "🎷", nombre: "Jazz o música en directo", corto: "Música en vivo", categoria: "Cultura", presupuesto: "especial", lugar: "calle", descripcion: "Un concierto, un bar de jazz o música en la calle. Lo importante es escucharla juntos.", reto: "Bailar al menos una canción" },
    { id: "n29", emoji: "🧘", nombre: "Yoga en pareja y brunch", corto: "Yoga y brunch", categoria: "Relax", presupuesto: "gratis", lugar: "casa", descripcion: "Una sesión de yoga en pareja y después un brunch largo y sin prisas.", reto: "Intentar una postura acrobática" },
    { id: "n30", emoji: "⛺", nombre: "Acampada en el salón", corto: "Acampada", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Tienda o fuerte de mantas, linternas, nubes tostadas y historias de miedo.", reto: "Apagar todas las luces de la casa" }
  ];

  // ---------- Turín (10) ----------
  const IDEAS_TURIN = [
    { id: "t01", emoji: "🌳", nombre: "Picnic en el Parco del Valentino", corto: "Valentino", presupuesto: "barato", descripcion: "Pasead por la orilla del Po hasta el Borgo Medievale y extended la manta junto al castillo.", reto: "Comprar focaccia en una panadería de camino" },
    { id: "t02", emoji: "🌇", nombre: "Atardecer en el Monte dei Cappuccini", corto: "Cappuccini", presupuesto: "gratis", descripcion: "Subid a pie desde la Gran Madre y ved cómo se encienden la ciudad y los Alpes.", reto: "Sin móviles hasta que se ponga el sol" },
    { id: "t03", emoji: "🍹", nombre: "Aperitivo en el Quadrilatero", corto: "Aperitivo", presupuesto: "barato", descripcion: "Un spritz o un vermut con picoteo en las callejuelas del Quadrilatero Romano.", reto: "Brindar con vermut de Turín" },
    { id: "t04", emoji: "🗼", nombre: "Ascensor de la Mole Antonelliana", corto: "La Mole", presupuesto: "barato", descripcion: "Subid en el ascensor de cristal hasta el mirador y aprovechad para ver el Museo del Cine.", reto: "Elegir la película de vuestra vida" },
    { id: "t05", emoji: "☕", nombre: "Bicerin en un café histórico", corto: "Bicerin", presupuesto: "barato", descripcion: "Café, chocolate y nata en capas, en uno de los cafés históricos del centro.", reto: "Un brindis con la taza por algo del otro" },
    { id: "t06", emoji: "⛪", nombre: "Superga en tren de cremallera", corto: "Superga", presupuesto: "barato", descripcion: "Subid de Sassi a Superga en el tren de cremallera y disfrutad de la vista sobre Turín.", reto: "Foto juntos en el mirador" },
    { id: "t07", emoji: "🏛️", nombre: "Una tarde en el Museo Egipcio", corto: "Museo Egipcio", presupuesto: "especial", descripcion: "Uno de los museos egipcios más importantes del mundo. Elegid vuestra pieza favorita.", reto: "Inventar la historia de amor de una momia" },
    { id: "t08", emoji: "🧅", nombre: "Mercado de Porta Palazzo y cena", corto: "Porta Palazzo", presupuesto: "barato", descripcion: "Comprad ingredientes en el gran mercado al aire libre y cocinad juntos en casa.", reto: "Solo productos de temporada" },
    { id: "t09", emoji: "🌉", nombre: "Paseo nocturno por los Murazzi", corto: "Murazzi", presupuesto: "gratis", descripcion: "Caminad junto al Po de noche hasta la Gran Madre, con la ciudad iluminada.", reto: "Contar una anécdota que nunca hayáis contado" },
    { id: "t10", emoji: "🍫", nombre: "Ruta de los gianduiotti", corto: "Gianduiotti", presupuesto: "barato", descripcion: "Recorred chocolaterías del centro y puntuad cada gianduiotto que probéis.", reto: "Comprar una caja para alguien de la familia" }
  ].map((i) => ({ ...i, categoria: "Turín", lugar: "calle", ciudad: "turin" }));

  // ---------- Modo picante (30) ----------
  const IDEAS_PICANTES = [
    { id: "x01", nivel: "suave", emoji: "💆", nombre: "Masaje con aceite y velas", corto: "Masaje", descripcion: "Aceite templado, velas y música lenta. Turnos sin prisa.", reto: "Turnos de 15 minutos exactos" },
    { id: "x02", nivel: "suave", emoji: "🛁", nombre: "Baño juntos con espuma y vino", corto: "Baño y vino", descripcion: "Bañera llena de espuma, dos copas y la luz apagada.", reto: "Solo a la luz de las velas" },
    { id: "x03", nivel: "suave", emoji: "🌑", nombre: "Baile lento a oscuras", corto: "Baile a oscuras", descripcion: "Apagad todo, poned una canción lenta y bailad muy, muy cerca.", reto: `${EL} elige la canción` },
    { id: "x04", nivel: "suave", emoji: "💋", nombre: "Dados de besos", corto: "Dados de besos", descripcion: "Un dado dice dónde y otro cuántos segundos. Lo que salga, se cumple.", reto: "Ronda extra con los ojos cerrados" },
    { id: "x05", nivel: "suave", emoji: "🍓", nombre: "Fresas y chocolate a ciegas", corto: "Fresas a ciegas", descripcion: "Con los ojos vendados, uno da de probar al otro fresas, chocolate y nata.", reto: "Adivinar sin usar las manos" },
    { id: "x06", nivel: "suave", emoji: "💌", nombre: "Notas sugerentes escondidas", corto: "Notas secretas", descripcion: "Esconded por la casa notitas con promesas para la noche.", reto: "Que la última nota esté en la almohada" },
    { id: "x07", nivel: "suave", emoji: "☁️", nombre: "Mañana lenta en la cama", corto: "Mañana lenta", descripcion: "Sin alarma, desayuno en la cama y cero prisas por levantarse.", reto: "Móviles en otra habitación" },
    { id: "x08", nivel: "suave", emoji: "🎧", nombre: "Playlist sensual a medias", corto: "Playlist", descripcion: "Cada uno añade cinco canciones que le recuerden al otro. Escuchadla a media luz.", reto: "Explicar por qué elegiste cada canción" },
    { id: "x09", nivel: "suave", emoji: "🪶", nombre: "Caricias con pluma", corto: "Pluma", descripcion: "Ojos cerrados: adivina dónde te acaricia el otro con una pluma.", reto: `${ELLA} pone las reglas` },
    { id: "x10", nivel: "suave", emoji: "🥂", nombre: "Brindis de cumplidos", corto: "Cumplidos", descripcion: "Cada sorbo, un cumplido sobre lo que más te atrae del otro.", reto: "Ningún cumplido repetido" },

    { id: "x11", nivel: "atrevido", emoji: "🃏", nombre: "Strip póker", corto: "Strip póker", descripcion: "Partida de cartas donde cada mano perdida cuesta una prenda.", reto: "Vestidos elegantes para empezar" },
    { id: "x12", nivel: "atrevido", emoji: "🎭", nombre: "Verdad o reto picante", corto: "Verdad o reto", descripcion: "Preguntas atrevidas y retos sugerentes. Pasar tiene castigo.", reto: "Palabra de seguridad divertida" },
    { id: "x13", nivel: "atrevido", emoji: "🙈", nombre: "Cena con los ojos vendados", corto: "Cena a ciegas", descripcion: "Uno cocina y da de comer al otro, que no puede ver nada.", reto: "Postre servido sin cubiertos" },
    { id: "x14", nivel: "atrevido", emoji: "🎀", nombre: "Noche de lencería sorpresa", corto: "Lencería", descripcion: "Uno elige y regala, el otro sorprende. El resto, a vuestra imaginación.", reto: "Desfile con música" },
    { id: "x15", nivel: "atrevido", emoji: "📷", nombre: "Sesión de fotos boudoir", corto: "Boudoir", descripcion: "Luz tenue, sábanas y fotos elegantes solo para vosotros.", reto: "Guardarlas bajo llave o borrarlas al final" },
    { id: "x16", nivel: "atrevido", emoji: "🧊", nombre: "Frío y calor", corto: "Frío y calor", descripcion: "Cubitos de hielo y una bebida caliente: alternad sensaciones con besos.", reto: "Con antifaz" },
    { id: "x17", nivel: "atrevido", emoji: "🍸", nombre: "Desconocidos en un bar", corto: "Desconocidos", descripcion: "Llegad por separado, ligad como si no os conocierais y volved juntos a casa.", reto: "Nombres y vidas inventadas" },
    { id: "x18", nivel: "atrevido", emoji: "🎟️", nombre: "Cupones picantes", corto: "Cupones", descripcion: "Cinco cupones canjeables cada uno (un masaje, un deseo…). Esta noche se canjea uno.", reto: "Canjear dos en vez de uno" },
    { id: "x19", nivel: "atrevido", emoji: "🪩", nombre: "Show privado con canción elegida", corto: "Show privado", descripcion: "Uno elige la canción y el otro hace el espectáculo. Risas aseguradas.", reto: `${ELLA} elige la música` },
    { id: "x20", nivel: "atrevido", emoji: "⏱️", nombre: "Diez minutos sin manos", corto: "Sin manos", descripcion: "Durante diez minutos solo valen los labios. Quien use las manos, pierde.", reto: "El que pierda cumple un deseo" },

    { id: "x21", nivel: "fuego", emoji: "✉️", nombre: "Deseos en un sobre", corto: "Deseos", descripcion: "Escribid tres fantasías en papelitos, mezcladlas y sacad una al azar. Siempre se puede pasar.", reto: "Leerlo en voz alta, mirándoos" },
    { id: "x22", nivel: "fuego", emoji: "🎗️", nombre: "Juego de control con pañuelo de seda", corto: "Seda", descripcion: "Uno manda y el otro obedece, con un pañuelo de seda y una palabra de seguridad pactada.", reto: "Cambiar los papeles a mitad" },
    { id: "x23", nivel: "fuego", emoji: "🏨", nombre: "Noche de hotel improvisada", corto: "Hotel", descripcion: "Reservad una habitación en vuestra propia ciudad, solo por una noche.", reto: "Sin equipaje, solo lo puesto" },
    { id: "x24", nivel: "fuego", emoji: "🎲", nombre: "Dados picantes", corto: "Dados picantes", descripcion: "Un dado de acción y otro de zona. Lo que salga, manda.", reto: "Tres tiradas seguidas sin pasar" },
    { id: "x25", nivel: "fuego", emoji: "🚿", nombre: "Ducha a la luz de las velas", corto: "Ducha juntos", descripcion: "Velas en el baño, agua caliente y nada de prisa.", reto: "Música sensual de fondo" },
    { id: "x26", nivel: "fuego", emoji: "🎬", nombre: "Escena de película", corto: "Rol de cine", descripcion: "Elegid una escena romántica famosa y reinterpretadla a vuestra manera.", reto: "Con vestuario" },
    { id: "x27", nivel: "fuego", emoji: "🍫", nombre: "Postre sin platos", corto: "Sin platos", descripcion: "Chocolate y nata… servidos sobre la piel del otro.", reto: `${EL} elige el postre` },
    { id: "x28", nivel: "fuego", emoji: "🚪", nombre: "El desconocido en la puerta", corto: "Juego de rol", descripcion: "Uno llama a la puerta con un personaje y una historia; el otro decide si le deja entrar.", reto: "No salir del personaje en toda la noche" },
    { id: "x29", nivel: "fuego", emoji: "🌹", nombre: "Noche del sí", corto: "Noche del sí", descripcion: "Por una noche, cada uno dice sí a un deseo del otro. Los límites se pactan antes.", reto: "Pactar tres límites antes de empezar" },
    { id: "x30", nivel: "fuego", emoji: "🔥", nombre: "Juego de las velas de masaje", corto: "Velas de masaje", descripcion: "Vela de masaje encendida, cera tibia sobre la piel y manos lentas.", reto: "Con los ojos vendados" }
  ].map((i) => ({ ...i, categoria: "Picante", picante: true }));

  const RETOS_GENERICOS = [
    "Sin móviles", "Vestidos elegantes", `${ELLA} elige la música`, `${EL} elige la música`,
    "Una foto juntos para el recuerdo", "Decir tres cosas que os encantan del otro",
    "Probar algo que nunca hayáis probado", "Hablar solo de sueños y planes futuros"
  ];

  const ETQ_PRESUPUESTO = { gratis: "Gratis", barato: "Barato", especial: "Especial" };
  const ETQ_LUGAR = { casa: "En casa", calle: "En la calle" };
  const ETQ_NIVEL = { suave: "Suave", atrevido: "Atrevido", fuego: "Fuego" };
  const MAX_PORCIONES = 10;

  // Colores de la ruleta (fondo / texto)
  const COLORES_NORMAL = [
    ["#4A0E1F", "#F3E3C6"], ["#F3E6D4", "#4A0E1F"], ["#9B1B30", "#FFF3E8"], ["#E8B4B8", "#4A0E1F"],
    ["#6B1A2E", "#F3E3C6"], ["#D9B77E", "#3A0C18"], ["#B8475A", "#FFF3E8"], ["#F7EFE6", "#6B1A2E"],
    ["#7E2238", "#F3E3C6"], ["#EBCFC0", "#4A0E1F"]
  ];
  const COLORES_PICANTE = [
    ["#2A0812", "#E8C98F"], ["#9B1B30", "#FFE9D6"], ["#4A0E1F", "#F0D9B0"], ["#C2213E", "#FFF1E4"],
    ["#1F060D", "#D9B77E"], ["#7A1426", "#FFE3CC"], ["#B08A4E", "#1A0A10"], ["#5E0F22", "#F3D9B1"],
    ["#E14B5A", "#2A0812"], ["#3A0A18", "#E8B4B8"]
  ];

  // ---------- Almacenamiento (mismas claves que la versión anterior) ----------
  const CLAVES = {
    propias: "ruletaCitas.propias",
    historial: "ruletaCitas.historial",
    filtros: "ruletaCitas.filtros",
    ajustes: "ruletaCitas.ajustes",
    pin: "ruletaCitas.pin"
  };
  const leer = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } };

  const nuevoId = (pref) => pref + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // Migración suave del historial antiguo: añadimos un id único a cada entrada
  const historialGuardado = leer(CLAVES.historial, []);
  let migrado = false;
  historialGuardado.forEach((h) => { if (!h.uid) { h.uid = nuevoId("h"); migrado = true; } });
  if (migrado) guardar(CLAVES.historial, historialGuardado);

  const estado = {
    propias: leer(CLAVES.propias, []),
    historial: historialGuardado,
    filtros: Object.assign({ presupuesto: "todos", lugar: "todos", nivel: "todos", evitarHechos: false }, leer(CLAVES.filtros, {})),
    ajustes: Object.assign({ sonido: true, tema: null }, leer(CLAVES.ajustes, {})),
    picante: false,          // nunca se guarda: al reabrir la app siempre empieza en modo normal
    porciones: [],
    rot: 0,
    girando: false,
    actual: null,
    sorpresa: null
  };
  if (!["casa", "calle", "turin", "todos"].includes(estado.filtros.lugar)) estado.filtros.lugar = "todos";

  // ---------- Elementos ----------
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const html = document.documentElement;
  const canvas = $("#ruleta");
  const ctx = canvas.getContext("2d");
  const puntero = $("#puntero");
  const btnGirar = $("#btnGirar");
  const btnCentro = $("#btnCentro");
  const modales = {
    resultado: $("#modalResultado"), ideas: $("#modalIdeas"), historial: $("#modalHistorial"),
    sorpresa: $("#modalSorpresa"), pin: $("#modalPin")
  };

  // ---------- Utilidades ----------
  const azar = (max) => {
    if (window.crypto && crypto.getRandomValues) {
      const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % max;
    }
    return Math.floor(Math.random() * max);
  };
  const mezclar = (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = azar(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const icono = (id, cls = "i") => `<svg class="${cls}"><use href="#${id}"/></svg>`;
  const escapar = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cortoDe = (idea) => idea.corto || (idea.nombre.length > 16 ? idea.nombre.slice(0, 15).trimEnd() + "…" : idea.nombre);
  const retoDe = (idea) => idea.reto || RETOS_GENERICOS[[...idea.id].reduce((s, c) => s + c.charCodeAt(0), 0) % RETOS_GENERICOS.length];
  const fuente = (peso, tam, fam) => `${peso} ${tam}px ${fam}`;
  const SANS = '"DM Sans", "Nunito", ui-rounded, -apple-system, system-ui, sans-serif';
  const SERIF = '"Fraunces", "Playfair Display", Georgia, serif';
  const esPicante = (x) => !!(x && (x.picante || (typeof x.ideaId === "string" && /^x\d/.test(x.ideaId))));

  let tAviso;
  const avisar = (t) => {
    const el = $("#aviso"); el.textContent = t; el.classList.add("visible");
    clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove("visible"), 2600);
  };
  const vibrar = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch { /* */ } };

  const abrir = (d) => { if (d.open) return; if (d.showModal) d.showModal(); else d.setAttribute("open", ""); };
  const cerrar = (d) => { if (d.close) d.close(); else d.removeAttribute("open"); };
  Object.values(modales).forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d) cerrar(d); });
    d.querySelectorAll("[data-cerrar]").forEach((b) => b.addEventListener("click", () => cerrar(d)));
  });

  // ---------- Sonido (Web Audio, sin archivos) ----------
  let audio = null;
  const prepararAudio = () => {
    if (!estado.ajustes.sonido) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
    } catch { audio = null; }
  };
  const tono = (frec, dur, vol, tipo = "triangle", retraso = 0) => {
    if (!estado.ajustes.sonido || !audio) return;
    const t = audio.currentTime + retraso;
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(frec, t);
    o.frequency.exponentialRampToValueAtTime(frec * 0.6, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + dur + 0.02);
  };
  const sonarTic = () => tono(1600, 0.035, 0.07);
  const sonarFinal = () => { tono(784, 0.35, 0.09, "sine"); tono(1175, 0.5, 0.07, "sine", 0.12); };
  const sonarRevelar = () => { [659, 880, 1319].forEach((f, i) => tono(f, 0.4, 0.06, "sine", i * 0.09)); };

  const pintarSonido = () => {
    const b = $("#btnSonido");
    b.innerHTML = icono(estado.ajustes.sonido ? "i-sound" : "i-mute");
    b.setAttribute("aria-label", estado.ajustes.sonido ? "Silenciar sonido" : "Activar sonido");
    b.setAttribute("aria-pressed", String(estado.ajustes.sonido));
  };
  $("#btnSonido").addEventListener("click", () => {
    estado.ajustes.sonido = !estado.ajustes.sonido;
    guardar(CLAVES.ajustes, estado.ajustes);
    pintarSonido();
    if (estado.ajustes.sonido) { prepararAudio(); sonarTic(); }
    avisar(estado.ajustes.sonido ? "Sonido activado" : "Sonido silenciado");
  });

  // ---------- Tema claro / noche ----------
  const temaSistema = () => (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
  const temaActual = () => estado.ajustes.tema || temaSistema();
  const aplicarTema = () => {
    const t = temaActual();
    html.dataset.tema = t;
    html.classList.toggle("picante", estado.picante);
    const oscuro = t === "oscuro" || estado.picante;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", oscuro ? "#1A0A10" : "#4A0E1F");
    const b = $("#btnTema");
    b.innerHTML = icono(t === "oscuro" ? "i-sun" : "i-moon");
    b.setAttribute("aria-label", t === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo noche");
    b.disabled = estado.picante;
    b.style.opacity = estado.picante ? 0.4 : 1;
  };
  $("#btnTema").addEventListener("click", () => {
    estado.ajustes.tema = temaActual() === "oscuro" ? "claro" : "oscuro";
    guardar(CLAVES.ajustes, estado.ajustes);
    aplicarTema();
    dibujarRuleta();
  });
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const alCambiar = () => { if (!estado.ajustes.tema) { aplicarTema(); dibujarRuleta(); } };
    mq.addEventListener ? mq.addEventListener("change", alCambiar) : mq.addListener(alCambiar);
  }

  // ---------- Filtrado ----------
  const poolActual = () => {
    const hechos = new Set(estado.historial.map((h) => h.ideaId));
    const f = estado.filtros;
    let pool;
    if (estado.picante) {
      pool = IDEAS_PICANTES.concat(estado.propias.filter((p) => p.picante))
        .filter((i) => f.nivel === "todos" || i.nivel === f.nivel);
    } else {
      pool = IDEAS_NORMALES.concat(IDEAS_TURIN, estado.propias.filter((p) => !p.picante))
        .filter((i) =>
          (f.presupuesto === "todos" || i.presupuesto === f.presupuesto) &&
          (f.lugar === "todos" ||
            (f.lugar === "turin" ? i.ciudad === "turin" : i.lugar === f.lugar)));
    }
    if (f.evitarHechos) {
      const sinHechos = pool.filter((i) => !hechos.has(i.id));
      if (sinHechos.length) pool = sinHechos;
    }
    return pool;
  };

  // ---------- Dibujar ruleta ----------
  const ajustarTexto = (texto, anchoMax, tamInicial, tamMin, peso, fam) => {
    let tam = tamInicial;
    ctx.font = fuente(peso, tam, fam);
    while (ctx.measureText(texto).width > anchoMax && tam > tamMin) {
      tam -= 0.5;
      ctx.font = fuente(peso, tam, fam);
    }
    let t = texto;
    while (ctx.measureText(t).width > anchoMax && t.length > 3) t = t.slice(0, -1);
    if (t !== texto) t = t.trimEnd() + "…";
    return t;
  };

  function dibujarRuleta() {
    const tam = canvas.clientWidth || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(tam * dpr);
    canvas.height = Math.round(tam * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = tam / 2;
    const items = estado.porciones;
    const n = items.length;
    ctx.clearRect(0, 0, tam, tam);

    if (!n) {
      ctx.fillStyle = estado.picante || html.dataset.tema === "oscuro" ? "#2A0E18" : "#F3E6D4";
      ctx.beginPath(); ctx.arc(r, r, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#9B7A80";
      ctx.textAlign = "center";
      ctx.font = fuente(600, tam * 0.045, SANS);
      ctx.fillText("Sin planes con", r, r - tam * 0.18);
      ctx.fillText("estos filtros", r, r + tam * 0.22);
      return;
    }

    const colores = estado.picante ? COLORES_PICANTE : COLORES_NORMAL;
    const seg = (Math.PI * 2) / n;
    const inicio = -Math.PI / 2;

    for (let i = 0; i < n; i++) {
      const a0 = inicio + i * seg;
      let ci = i % colores.length;
      if (i === n - 1 && n > 1 && ci === 0) ci = 2;
      const [fondo, color] = colores[ci];

      // Porción con un ligero degradado para dar volumen
      const g = ctx.createRadialGradient(r, r, r * 0.15, r, r, r);
      g.addColorStop(0, fondo);
      g.addColorStop(1, fondo);
      ctx.beginPath();
      ctx.moveTo(r, r);
      ctx.arc(r, r, r, a0, a0 + seg);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();

      // Separadores dorados
      ctx.strokeStyle = "rgba(217, 183, 126, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r, r);
      ctx.lineTo(r + r * Math.cos(a0), r + r * Math.sin(a0));
      ctx.stroke();

      // Emoji y título corto, en horizontal a lo largo del radio
      // En la mitad izquierda se gira 180° para que el texto no quede boca abajo
      const medio = a0 + seg / 2;
      const ang = ((medio % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const izquierda = ang > Math.PI / 2 && ang < Math.PI * 1.5;
      const s = izquierda ? -1 : 1;
      ctx.save();
      ctx.translate(r, r);
      ctx.rotate(izquierda ? medio + Math.PI : medio);
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      const tamEmoji = Math.min(tam * 0.085, seg * r * 0.5);
      ctx.font = fuente(400, tamEmoji, SANS);
      ctx.fillText(items[i].emoji || "💝", s * r * 0.82, 0);

      ctx.fillStyle = color;
      ctx.textAlign = izquierda ? "left" : "right";
      const finTexto = r * 0.82 - tamEmoji * 0.75;
      const anchoMax = finTexto - r * 0.3;
      const tamTexto = Math.min(tam * 0.043, seg * r * 0.34);
      const texto = ajustarTexto(cortoDe(items[i]), anchoMax, tamTexto, tam * 0.03, 600, SANS);
      ctx.fillText(texto, s * finTexto, 1);
      ctx.restore();
    }

    // Brillo interior y anillo
    const brillo = ctx.createRadialGradient(r, r * 0.6, r * 0.1, r, r, r);
    brillo.addColorStop(0, "rgba(255,255,255,0.12)");
    brillo.addColorStop(0.6, "rgba(255,255,255,0)");
    brillo.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = brillo;
    ctx.beginPath(); ctx.arc(r, r, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(217, 183, 126, 0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(r, r, r - 1, 0, Math.PI * 2); ctx.stroke();
  }

  const elegirPorciones = () => {
    const pool = poolActual();
    estado.porciones = mezclar(pool).slice(0, MAX_PORCIONES);
    const n = estado.porciones.length;
    const total = pool.length;
    $("#infoIdeas").textContent = !n
      ? "No hay planes con estos filtros"
      : total > n ? `${n} de ${total} planes en la ruleta` : (n === 1 ? "1 plan en la ruleta" : `${n} planes en la ruleta`);
    $("#btnBarajar").hidden = total <= n;
    btnGirar.disabled = !n;
    btnCentro.disabled = !n;
    dibujarRuleta();
  };

  // ---------- Girar con física realista ----------
  // Velocidad: sube en línea recta (arranque) y luego frena de forma cúbica hasta parar.
  const posicion = (t, ta) => {
    const vmax = 1 / (ta / 2 + (1 - ta) / 4);
    if (t <= ta) return (vmax * t * t) / (2 * ta);
    const u = (t - ta) / (1 - ta);
    return (vmax * ta) / 2 + ((vmax * (1 - ta)) / 4) * (1 - Math.pow(1 - u, 4));
  };
  const porcionBajoPuntero = (rot, n) => {
    const a = ((360 - (rot % 360)) % 360 + 360) % 360;
    return Math.floor(a / (360 / n)) % n;
  };
  const tic = () => {
    puntero.classList.remove("tic"); void puntero.offsetWidth; puntero.classList.add("tic");
    sonarTic();
  };

  const bloquear = (si) => {
    estado.girando = si;
    btnGirar.disabled = si || !estado.porciones.length;
    btnCentro.disabled = si || !estado.porciones.length;
    btnGirar.classList.toggle("girando", si);
    btnGirar.querySelector("span").textContent = si ? "Girando…" : "Girar la ruleta";
    $$(".chip, #evitarHechos, #modoPicante, #btnBarajar").forEach((el) => (el.disabled = si));
  };

  const girar = () => {
    if (estado.girando || !estado.porciones.length) return;
    prepararAudio();
    const n = estado.porciones.length;
    const elegido = azar(n);
    const seg = 360 / n;
    const jitter = (Math.random() * 2 - 1) * seg * 0.32;
    const objetivo = (360 - (elegido + 0.5) * seg + jitter + 3600) % 360;
    const actual = ((estado.rot % 360) + 360) % 360;
    const delta = (objetivo - actual + 360) % 360;
    const reducido = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vueltas = reducido ? 1 : 6 + azar(3);
    const desde = estado.rot;
    const distancia = vueltas * 360 + delta;
    const duracion = reducido ? 1200 : 5600 + azar(900);
    const ta = 0.1;

    bloquear(true);
    vibrar(12);
    $("#zonaRuleta").scrollIntoView({ behavior: "smooth", block: "center" });

    let ultima = porcionBajoPuntero(desde, n);
    let t0 = null;
    const paso = (ahora) => {
      if (t0 === null) t0 = ahora;
      const t = Math.min(1, (ahora - t0) / duracion);
      estado.rot = desde + distancia * posicion(t, ta);
      canvas.style.transform = `rotate(${estado.rot}deg)`;
      const p = porcionBajoPuntero(estado.rot, n);
      if (p !== ultima) { ultima = p; tic(); }
      if (t < 1) requestAnimationFrame(paso);
      else terminar(estado.porciones[elegido]);
    };
    requestAnimationFrame(paso);
  };

  const terminar = (idea) => {
    bloquear(false);
    sonarFinal();
    vibrar([30, 50, 30]);
    lluviaDeCorazones(22);
    setTimeout(() => mostrarResultado(idea), 650);
  };

  // ---------- Corazones ----------
  const lluviaDeCorazones = (cantidad = 18) => {
    const capa = $("#efectos");
    const tonos = estado.picante ? ["#E3324F", "#D9B77E", "#9B1B30", "#F0C27A"] : ["#9B1B30", "#E8B4B8", "#D9B77E", "#C2213E"];
    for (let i = 0; i < cantidad; i++) {
      const c = document.createElement("span");
      c.className = "corazon";
      const col = tonos[i % tonos.length];
      const relleno = i % 3 !== 0;
      c.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7 3.8 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 3 4.2 6.6C19.5 15.4 12 20 12 20z" fill="${relleno ? col : "none"}" stroke="${col}" stroke-width="1.6"/></svg>`;
      const tam = 14 + Math.random() * 22;
      c.style.width = c.style.height = tam + "px";
      c.style.left = Math.random() * 94 + "%";
      c.style.animationDelay = Math.random() * 0.7 + "s";
      c.style.setProperty("--dur", 2.2 + Math.random() * 1.6 + "s");
      c.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      c.style.setProperty("--giro", (Math.random() * 240 - 120) + "deg");
      capa.appendChild(c);
      setTimeout(() => c.remove(), 4800);
    }
  };

  // ---------- Resultado: rasca y descubre ----------
  const etiquetasDe = (idea) => {
    const e = [];
    if (idea.picante) {
      e.push(`<span class="etiqueta destacada">Picante · ${ETQ_NIVEL[idea.nivel] || ""}</span>`);
    } else {
      e.push(`<span class="etiqueta destacada">${escapar(idea.categoria || "Nuestra idea")}</span>`);
      if (idea.presupuesto) e.push(`<span class="etiqueta">${ETQ_PRESUPUESTO[idea.presupuesto]}</span>`);
      if (idea.ciudad === "turin" && idea.categoria !== "Turín") e.push(`<span class="etiqueta">Turín</span>`);
      else if (idea.lugar && idea.ciudad !== "turin") e.push(`<span class="etiqueta">${ETQ_LUGAR[idea.lugar]}</span>`);
    }
    if (idea.propia) e.push(`<span class="etiqueta">Idea nuestra</span>`);
    return e.join("");
  };

  let rasca = null;

  const mostrarResultado = (idea) => {
    estado.actual = idea;
    $("#resEmoji").textContent = idea.emoji || "💝";
    $("#resNombre").textContent = idea.nombre;
    const d = $("#resDescripcion");
    d.textContent = idea.descripcion || "";
    d.hidden = !idea.descripcion;
    $("#resEtiquetas").innerHTML = etiquetasDe(idea);
    $("#resRetoTexto").textContent = retoDe(idea);
    $("#retoAceptado").checked = false;
    $("#resFinal").hidden = true;
    $("#btnRevelar").hidden = false;
    abrir(modales.resultado);
    requestAnimationFrame(() => requestAnimationFrame(prepararRasca));
  };

  const prepararRasca = () => {
    const capa = $("#rascaCapa");
    const caja = $("#rasca").getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    capa.width = Math.round(caja.width * dpr);
    capa.height = Math.round(caja.height * dpr);
    capa.classList.remove("revelada");
    const c = capa.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "source-over";
    const w = caja.width, h = caja.height;

    // Capa champán con brillo y grano
    const g = c.createLinearGradient(0, 0, w, h);
    if (estado.picante) {
      g.addColorStop(0, "#5E0F22"); g.addColorStop(0.5, "#9B1B30"); g.addColorStop(1, "#3A0A18");
    } else {
      g.addColorStop(0, "#E9D2A6"); g.addColorStop(0.45, "#D9B77E"); g.addColorStop(0.7, "#F1E0BE"); g.addColorStop(1, "#C7A066");
    }
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "74,14,31"},${Math.random() * 0.08})`;
      c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    // Corazones de adorno
    c.strokeStyle = estado.picante ? "rgba(217,183,126,0.35)" : "rgba(74,14,31,0.15)";
    c.lineWidth = 1.2;
    for (let i = 0; i < 14; i++) {
      const x = (i % 4) * (w / 4) + w / 8 + (Math.floor(i / 4) % 2 ? w / 8 : 0);
      const y = Math.floor(i / 4) * (h / 3.5) + 30;
      const s = 9;
      c.beginPath();
      c.moveTo(x, y + s * 0.9);
      c.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.3, x, y - s * 0.3);
      c.bezierCurveTo(x + s * 0.6, y - s * 1.3, x + s * 1.6, y - s * 0.2, x, y + s * 0.9);
      c.stroke();
    }
    const colorTexto = estado.picante ? "#F3D9B1" : "#4A0E1F";
    c.fillStyle = colorTexto;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = fuente(600, Math.min(30, w * 0.085), SERIF);
    c.fillText("Rasca y descubre", w / 2, h / 2 - 12);
    c.font = fuente(500, 14, SANS);
    c.globalAlpha = 0.8;
    c.fillText("Desliza el dedo por la tarjeta", w / 2, h / 2 + 20);
    c.globalAlpha = 1;

    rasca = { c, w, h, dpr, ultimo: null, movs: 0, hecho: false };
  };

  const revelar = () => {
    if (!rasca || rasca.hecho) return;
    rasca.hecho = true;
    $("#rascaCapa").classList.add("revelada");
    $("#btnRevelar").hidden = true;
    $("#resFinal").hidden = false;
    sonarRevelar();
    vibrar(20);
    lluviaDeCorazones(12);
  };

  const porcentajeRascado = () => {
    const { c } = rasca;
    const { width, height } = c.canvas;
    const datos = c.getImageData(0, 0, width, height).data;
    let claros = 0, total = 0;
    for (let i = 3; i < datos.length; i += 4 * 24) { total++; if (datos[i] < 100) claros++; }
    return claros / total;
  };

  const rascar = (e) => {
    if (!rasca || rasca.hecho) return;
    const capa = $("#rascaCapa");
    const b = capa.getBoundingClientRect();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    const { c } = rasca;
    c.globalCompositeOperation = "destination-out";
    c.strokeStyle = "#000";
    c.globalAlpha = 1;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = 46;
    c.beginPath();
    const p = rasca.ultimo || { x, y };
    c.moveTo(p.x, p.y);
    c.lineTo(x + 0.1, y + 0.1);
    c.stroke();
    rasca.ultimo = { x, y };
    if (++rasca.movs % 10 === 0) {
      if (rasca.movs % 30 === 0) sonarTic();
      if (porcentajeRascado() > 0.5) revelar();
    }
  };

  const capaRasca = $("#rascaCapa");
  capaRasca.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    try { capaRasca.setPointerCapture(e.pointerId); } catch { /* */ }
    rasca && (rasca.ultimo = null);
    rascar(e);
  });
  capaRasca.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") rascar(e); });
  capaRasca.addEventListener("pointerup", () => { if (rasca) rasca.ultimo = null; });
  $("#btnRevelar").addEventListener("click", revelar);

  const marcarHecho = () => {
    const idea = estado.actual;
    if (!idea) return;
    const entrada = {
      uid: nuevoId("h"),
      ideaId: idea.id,
      emoji: idea.emoji,
      nombre: idea.nombre,
      categoria: idea.picante ? "Picante" : idea.categoria,
      fecha: new Date().toISOString()
    };
    if (idea.picante) { entrada.picante = true; entrada.nivel = idea.nivel; }
    if ($("#retoAceptado").checked) entrada.reto = retoDe(idea);
    estado.historial.unshift(entrada);
    guardar(CLAVES.historial, estado.historial);
    cerrar(modales.resultado);
    lluviaDeCorazones(26);
    vibrar([40, 40, 80]);
    avisar(entrada.reto ? "¡Cita y reto guardados!" : "¡Cita guardada en el historial!");
    pintarStats();
    elegirPorciones();
  };

  $("#btnHecho").addEventListener("click", marcarHecho);
  $("#btnOtraVez").addEventListener("click", () => {
    cerrar(modales.resultado);
    elegirPorciones();
    setTimeout(girar, 350);
  });

  // ---------- Estadísticas y racha ----------
  const inicioSemana = (fecha) => {
    const d = new Date(fecha);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // lunes
    return d.getTime();
  };
  const SEMANA = 7 * 24 * 3600 * 1000;
  const calcularRachas = () => {
    const semanas = [...new Set(estado.historial.map((h) => inicioSemana(h.fecha)))].sort((a, b) => a - b);
    const set = new Set(semanas);
    const esta = inicioSemana(Date.now());
    // Diferencia en semanas redondeada (evita errores por cambio de hora)
    const anterior = (t) => inicioSemana(t - SEMANA + 12 * 3600 * 1000);
    let desde = set.has(esta) ? esta : (set.has(anterior(esta)) ? anterior(esta) : null);
    let actual = 0;
    while (desde !== null && set.has(desde)) { actual++; desde = anterior(desde); }
    let mejor = 0, run = 0, prev = null;
    semanas.forEach((s) => { run = prev !== null && anterior(s) === prev ? run + 1 : 1; mejor = Math.max(mejor, run); prev = s; });
    return { actual, mejor, estaSemana: set.has(esta) };
  };

  const pintarStats = () => {
    const total = estado.historial.length;
    const { actual } = calcularRachas();
    const ahora = new Date();
    const mes = estado.historial.filter((h) => { const d = new Date(h.fecha); return d.getMonth() === ahora.getMonth() && d.getFullYear() === ahora.getFullYear(); }).length;
    $("#statTotal").textContent = total;
    $("#statRacha").textContent = actual;
    $("#statRachaTxt").textContent = actual === 1 ? "semana de racha" : "semanas de racha";
    $("#statMes").textContent = mes;
  };

  // ---------- Historial ----------
  const formatearFecha = (iso) => {
    try { return new Date(iso).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "long", year: "numeric" }); }
    catch { return iso; }
  };
  const historialVisible = () => estado.historial.filter((h) => estado.picante || !esPicante(h));

  const pintarHistorial = () => {
    const lista = historialVisible();
    const { actual, mejor } = calcularRachas();
    $("#resumenHistorial").innerHTML =
      `<div><b>${estado.historial.length}</b><span>citas hechas</span></div>` +
      `<div><b>${actual}</b><span>racha actual</span></div>` +
      `<div><b>${mejor}</b><span>mejor racha</span></div>`;
    $("#listaHistorial").innerHTML = lista.map((h) => `
      <li class="item">
        <span class="item-emoji">${escapar(h.emoji || "💝")}</span>
        <div class="item-texto">
          <strong>${escapar(h.nombre)}</strong>
          <small>${escapar(formatearFecha(h.fecha))}${h.categoria ? " · " + escapar(h.categoria) : ""}${h.nivel ? " · " + ETQ_NIVEL[h.nivel] : ""}</small>
          ${h.reto ? `<small class="item-reto">${icono("i-trophy")}Reto: ${escapar(h.reto)}</small>` : ""}
        </div>
        <button class="btn-borrar" data-uid="${escapar(h.uid)}" aria-label="Quitar del historial">${icono("i-trash")}</button>
      </li>`).join("");
    $("#vacioHistorial").hidden = lista.length > 0;
    $("#btnBorrarHistorial").hidden = lista.length === 0;
  };

  $("#listaHistorial").addEventListener("click", (e) => {
    const b = e.target.closest(".btn-borrar");
    if (!b) return;
    const h = estado.historial.find((x) => x.uid === b.dataset.uid);
    if (!h || !confirm(`¿Quitar «${h.nombre}» del historial?`)) return;
    estado.historial = estado.historial.filter((x) => x.uid !== h.uid);
    guardar(CLAVES.historial, estado.historial);
    pintarHistorial(); pintarStats(); elegirPorciones();
  });

  $("#btnBorrarHistorial").addEventListener("click", () => {
    const visibles = new Set(historialVisible().map((h) => h.uid));
    if (!confirm("¿Seguro que queréis borrar estas citas del historial?")) return;
    estado.historial = estado.historial.filter((h) => !visibles.has(h.uid));
    guardar(CLAVES.historial, estado.historial);
    pintarHistorial(); pintarStats(); elegirPorciones();
  });

  // ---------- Ideas propias ----------
  const pintarPropias = () => {
    const lista = estado.propias.filter((p) => !!p.picante === estado.picante).slice().reverse();
    $("#listaPropias").innerHTML = lista.map((p) => `
      <li class="item">
        <span class="item-emoji">${escapar(p.emoji || "💝")}</span>
        <div class="item-texto">
          <strong>${escapar(p.nombre)}</strong>
          ${p.reto ? `<small class="item-reto">${icono("i-trophy")}${escapar(p.reto)}</small>` : ""}
          <div class="etiquetas">${etiquetasDe({ ...p, propia: false })}</div>
        </div>
        <button class="btn-borrar" data-id="${escapar(p.id)}" aria-label="Borrar idea">${icono("i-trash")}</button>
      </li>`).join("");
    $("#vacioPropias").hidden = lista.length > 0;
    $("#camposNormales").hidden = estado.picante;
    $("#camposPicantes").hidden = !estado.picante;
    $("#notaIdeas").textContent = estado.picante
      ? "Ideas picantes propias: solo se ven con el modo picante activado."
      : "Añadid vuestros propios planes. Se guardan en este móvil.";
  };

  $("#listaPropias").addEventListener("click", (e) => {
    const b = e.target.closest(".btn-borrar");
    if (!b) return;
    const p = estado.propias.find((x) => x.id === b.dataset.id);
    if (!p || !confirm(`¿Borrar «${p.nombre}»?`)) return;
    estado.propias = estado.propias.filter((x) => x.id !== p.id);
    guardar(CLAVES.propias, estado.propias);
    pintarPropias(); elegirPorciones();
    avisar("Idea borrada");
  });

  $("#formIdea").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#ideaNombre").value.trim();
    if (!nombre) return;
    const idea = {
      id: nuevoId("p"),
      emoji: $("#ideaEmoji").value.trim() || (estado.picante ? "🔥" : "💝"),
      nombre,
      descripcion: $("#ideaDescripcion").value.trim(),
      reto: $("#ideaReto").value.trim(),
      propia: true
    };
    if (estado.picante) {
      idea.picante = true;
      idea.categoria = "Picante";
      idea.nivel = $('input[name="ideaNivel"]:checked').value;
    } else {
      idea.categoria = $("#ideaCategoria").value;
      idea.presupuesto = $('input[name="ideaPresupuesto"]:checked').value;
      const lugar = $('input[name="ideaLugar"]:checked').value;
      idea.lugar = lugar === "turin" ? "calle" : lugar;
      if (lugar === "turin") idea.ciudad = "turin";
    }
    estado.propias.push(idea);
    guardar(CLAVES.propias, estado.propias);
    e.target.reset();
    pintarPropias(); elegirPorciones();
    avisar("¡Idea añadida a la ruleta!");
  });

  // ---------- Filtros ----------
  const pintarFiltros = () => {
    $$(".chips").forEach((g) => {
      g.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-checked", String(c.dataset.valor === estado.filtros[g.dataset.filtro])));
    });
    $("#evitarHechos").checked = !!estado.filtros.evitarHechos;
    $("#filtrosNormales").hidden = estado.picante;
    $("#filtrosPicantes").hidden = !estado.picante;
  };
  $$(".chips").forEach((g) => g.addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (!c || estado.girando) return;
    estado.filtros[g.dataset.filtro] = c.dataset.valor;
    guardar(CLAVES.filtros, estado.filtros);
    pintarFiltros(); elegirPorciones();
  }));
  $("#evitarHechos").addEventListener("change", (e) => {
    estado.filtros.evitarHechos = e.target.checked;
    guardar(CLAVES.filtros, estado.filtros);
    elegirPorciones();
  });
  $("#btnBarajar").addEventListener("click", () => { elegirPorciones(); avisar("Ruleta barajada"); });

  // ---------- Modo picante con PIN ----------
  // Nota: el PIN es un candado de privacidad, no un cifrado. Se guarda como huella, nunca en claro.
  const huella = (pin) => {
    let h = 2166136261;
    const s = "ruleta-citas·" + pin;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  };
  const pinState = { modo: "entrar", valor: "", primero: "" };

  const pintarPin = () => {
    const titulos = { crear: "Elige un PIN", confirmar: "Repite el PIN", entrar: "Introduce el PIN" };
    const notas = {
      crear: "4 cifras para proteger el modo picante. Lo pediremos cada vez.",
      confirmar: "Escríbelo otra vez para confirmar.",
      entrar: "Modo picante protegido."
    };
    $("#pinTitulo").textContent = titulos[pinState.modo];
    $("#pinNota").textContent = notas[pinState.modo];
    $$("#pinPuntos i").forEach((p, i) => p.classList.toggle("lleno", i < pinState.valor.length));
    $("#btnOlvidePin").hidden = pinState.modo !== "entrar";
  };

  const errorPin = (msg) => {
    const p = $("#pinPuntos");
    p.classList.remove("error"); void p.offsetWidth; p.classList.add("error");
    vibrar([60, 40, 60]);
    pinState.valor = "";
    setTimeout(pintarPin, 200);
    if (msg) $("#pinNota").textContent = msg;
  };

  const pinCompleto = () => {
    const v = pinState.valor;
    if (pinState.modo === "crear") {
      pinState.primero = v; pinState.modo = "confirmar"; pinState.valor = ""; pintarPin();
    } else if (pinState.modo === "confirmar") {
      if (v !== pinState.primero) { pinState.modo = "crear"; pinState.primero = ""; errorPin(); setTimeout(() => ($("#pinNota").textContent = "No coincidían. Elige el PIN de nuevo."), 220); return; }
      guardar(CLAVES.pin, huella(v));
      cerrar(modales.pin);
      activarPicante(true);
      avisar("PIN guardado. Modo picante activado");
    } else {
      if (huella(v) !== leer(CLAVES.pin, null)) { errorPin(); setTimeout(() => ($("#pinNota").textContent = "PIN incorrecto. Inténtalo de nuevo."), 220); return; }
      cerrar(modales.pin);
      activarPicante(true);
    }
  };

  const pulsarTecla = (n) => {
    if (n === "borrar") pinState.valor = pinState.valor.slice(0, -1);
    else if (pinState.valor.length < 4) pinState.valor += n;
    pintarPin();
    if (pinState.valor.length === 4) setTimeout(pinCompleto, 140);
  };
  $("#teclado").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    vibrar(5);
    pulsarTecla(b.hasAttribute("data-borrar") ? "borrar" : b.dataset.n);
  });
  document.addEventListener("keydown", (e) => {
    if (!modales.pin.open) return;
    if (/^\d$/.test(e.key)) pulsarTecla(e.key);
    else if (e.key === "Backspace") pulsarTecla("borrar");
  });

  $("#btnOlvidePin").addEventListener("click", () => {
    if (!confirm("Para crear un PIN nuevo se borrarán las citas picantes del historial y las ideas picantes propias. ¿Continuar?")) return;
    estado.historial = estado.historial.filter((h) => !esPicante(h));
    estado.propias = estado.propias.filter((p) => !p.picante);
    guardar(CLAVES.historial, estado.historial);
    guardar(CLAVES.propias, estado.propias);
    localStorage.removeItem(CLAVES.pin);
    pinState.modo = "crear"; pinState.valor = ""; pinState.primero = "";
    pintarPin(); pintarStats();
  });

  modales.pin.addEventListener("close", () => { $("#modoPicante").checked = estado.picante; });

  const activarPicante = (si) => {
    estado.picante = si;
    $("#modoPicante").checked = si;
    $("#txtPicante").textContent = si ? "Activado · se apaga al cerrar la app" : "Solo para nosotros · protegido con PIN";
    $("#enlaceJuegos").hidden = !si;
    aplicarTema();
    pintarFiltros();
    elegirPorciones();
    if (si) { lluviaDeCorazones(16); vibrar([20, 30, 20]); }
  };

  $("#modoPicante").addEventListener("change", (e) => {
    if (!e.target.checked) { activarPicante(false); avisar("Modo picante desactivado"); return; }
    e.target.checked = false; // se marca solo si el PIN es correcto
    pinState.valor = ""; pinState.primero = "";
    pinState.modo = leer(CLAVES.pin, null) ? "entrar" : "crear";
    pintarPin();
    abrir(modales.pin);
  });

  // Ya se ha escrito el PIN aquí: los juegos no lo vuelven a pedir en esta sesión
  $("#enlaceJuegos").addEventListener("click", () => {
    try { sessionStorage.setItem("nocheDeDos.abierto", "1"); } catch { /* lo pedirá otra vez */ }
  });

  // ---------- Cita sorpresa ----------
  const proximoSabado = () => {
    const d = new Date();
    d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7));
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  const fechaBonita = (fecha, hora) => {
    if (!fecha) return hora ? `a las ${hora}` : "pronto";
    const [y, m, d] = fecha.split("-").map(Number);
    const txt = new Date(y, m - 1, d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    return hora ? `${txt} a las ${hora}` : txt;
  };

  const datosInvitacion = () => {
    const s = estado.sorpresa;
    const invita = $('input[name="quienInvita"]:checked').value;
    const de = invita === "jose" ? EL : ELLA;
    const para = invita === "jose" ? ELLA : EL;
    const invitado = invita === "jose" ? "invitada" : "invitado";
    const revelar = $("#sorpresaRevelar").checked;
    const i = s.idea;
    const pista = i.picante
      ? `Nivel ${ETQ_NIVEL[i.nivel] || "picante"}`
      : [i.ciudad === "turin" ? "En Turín" : ETQ_LUGAR[i.lugar], i.categoria !== "Turín" ? i.categoria : null, i.presupuesto ? ETQ_PRESUPUESTO[i.presupuesto] : null].filter(Boolean).join(" · ");
    return {
      de, para, invitado, revelar, pista,
      cuando: fechaBonita($("#sorpresaFecha").value, $("#sorpresaHora").value),
      mensaje: $("#sorpresaMensaje").value.trim(),
      reto: retoDe(i),
      plan: `${i.emoji} ${i.nombre}`
    };
  };

  const textoInvitacion = (d) => [
    `💌 ${d.para}, estás ${d.invitado} a una cita sorpresa`,
    `📅 ${d.cuando.charAt(0).toUpperCase() + d.cuando.slice(1)}`,
    d.revelar ? `✨ El plan: ${d.plan}` : `🔎 Pista: ${d.pista}`,
    `🎯 Condición especial: ${d.reto}`,
    d.mensaje ? `💬 ${d.mensaje}` : null,
    `Con amor, ${d.de} ❤️`
  ].filter(Boolean).join("\n");

  const pintarInvitacion = () => {
    const d = datosInvitacion();
    $("#invitacion").innerHTML = `
      <p class="inv-ante">Invitación</p>
      <h3 class="inv-titulo">${escapar(d.para)}, estás <em>${d.invitado}</em> a una cita sorpresa</h3>
      <p class="inv-fecha">${escapar(d.cuando.charAt(0).toUpperCase() + d.cuando.slice(1))}</p>
      <p class="inv-linea">${d.revelar ? `El plan: <b>${escapar(d.plan)}</b>` : `Pista: <b>${escapar(d.pista)}</b>`}</p>
      <p class="inv-linea">Condición especial: <b>${escapar(d.reto)}</b></p>
      ${d.mensaje ? `<p class="inv-linea">“${escapar(d.mensaje)}”</p>` : ""}
      <p class="inv-firma">Con amor, ${escapar(d.de)}</p>`;
  };

  const girarSecreto = () => {
    const pool = poolActual();
    if (!pool.length) { avisar("No hay planes con los filtros actuales"); return; }
    prepararAudio();
    const idea = pool[azar(pool.length)];
    estado.sorpresa = { idea };
    $("#sorpresaPaso1").hidden = true;
    $("#sorpresaPaso2").hidden = false;
    $("#invitacion").hidden = true;
    $$("#sorpresaPaso2 .res-botones").forEach((x) => (x.hidden = true));
    const em = $("#secretoEmoji");
    em.classList.add("barajando");
    $("#secretoPlan").textContent = "Eligiendo en secreto…";
    let i = 0;
    const muestras = mezclar(pool);
    const total = 18;
    const paso = () => {
      em.textContent = muestras[i % muestras.length].emoji;
      sonarTic();
      i++;
      if (i < total) setTimeout(paso, 50 + i * i * 0.9);
      else {
        em.classList.remove("barajando");
        em.textContent = idea.emoji;
        $("#secretoPlan").textContent = idea.nombre;
        sonarFinal();
        pintarInvitacion();
        $("#invitacion").hidden = false;
        $$("#sorpresaPaso2 .res-botones").forEach((x) => (x.hidden = false));
      }
    };
    paso();
  };

  // Imagen de la invitación para compartir
  const imagenInvitacion = (d) => new Promise((resolve) => {
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#5A1426"); g.addColorStop(0.6, "#4A0E1F"); g.addColorStop(1, "#2E0812");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const brillo = x.createRadialGradient(W / 2, 0, 50, W / 2, 0, W);
    brillo.addColorStop(0, "rgba(232,180,184,0.3)"); brillo.addColorStop(1, "rgba(232,180,184,0)");
    x.fillStyle = brillo; x.fillRect(0, 0, W, H);
    x.strokeStyle = "rgba(217,183,126,0.75)"; x.lineWidth = 3;
    x.beginPath(); x.roundRect ? x.roundRect(50, 50, W - 100, H - 100, 50) : x.rect(50, 50, W - 100, H - 100); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle";

    const parrafo = (texto, y, tam, fam, peso, color, maxW, interlinea) => {
      x.font = fuente(peso, tam, fam); x.fillStyle = color;
      const palabras = texto.split(" "); let linea = ""; const lineas = [];
      palabras.forEach((p) => { const prueba = linea ? linea + " " + p : p; if (x.measureText(prueba).width > maxW && linea) { lineas.push(linea); linea = p; } else linea = prueba; });
      lineas.push(linea);
      lineas.forEach((l, i) => x.fillText(l, W / 2, y + i * interlinea));
      return y + lineas.length * interlinea;
    };

    x.font = fuente(600, 30, SANS); x.fillStyle = "#D9B77E";
    x.fillText("I N V I T A C I Ó N", W / 2, 170);
    x.font = fuente(400, 150, SANS);
    x.fillText(d.revelar ? estado.sorpresa.idea.emoji : "💌", W / 2, 330);
    let y = parrafo(`${d.para}, estás ${d.invitado} a una cita sorpresa`, 500, 70, SERIF, 600, "#F7EFE6", 860, 86);
    y = parrafo(d.cuando.charAt(0).toUpperCase() + d.cuando.slice(1), y + 50, 42, SANS, 600, "#F3D9B1", 860, 54);
    y = parrafo(d.revelar ? `El plan: ${d.plan.replace(/^\S+\s/, "")}` : `Pista: ${d.pista}`, y + 50, 38, SANS, 500, "#F7EFE6", 860, 50);
    y = parrafo(`Condición especial: ${d.reto}`, y + 30, 36, SANS, 500, "#E8B4B8", 860, 48);
    if (d.mensaje) y = parrafo(`“${d.mensaje}”`, y + 30, 36, SERIF, 500, "#F7EFE6", 860, 48);
    x.font = `italic 500 54px ${SERIF}`; x.fillStyle = "#D9B77E";
    x.fillText(`Con amor, ${d.de}`, W / 2, H - 170);
    c.toBlob((b) => resolve(b), "image/png");
  });

  $("#btnCompartir").addEventListener("click", async () => {
    const d = datosInvitacion();
    const texto = textoInvitacion(d);
    try {
      if (navigator.share) {
        const blob = await imagenInvitacion(d);
        const archivo = blob && new File([blob], "invitacion-cita.png", { type: "image/png" });
        if (archivo && navigator.canShare && navigator.canShare({ files: [archivo] })) {
          await navigator.share({ files: [archivo], text: texto, title: "Cita sorpresa" });
        } else {
          await navigator.share({ text: texto, title: "Cita sorpresa" });
        }
        return;
      }
    } catch (err) { if (err && err.name === "AbortError") return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank");
  });

  $("#btnWhatsApp").addEventListener("click", () => {
    window.open("https://wa.me/?text=" + encodeURIComponent(textoInvitacion(datosInvitacion())), "_blank");
  });

  ["#sorpresaRevelar", "#sorpresaFecha", "#sorpresaHora", "#sorpresaMensaje"].forEach((s) =>
    $(s).addEventListener("input", () => { if (estado.sorpresa && !$("#sorpresaPaso2").hidden) pintarInvitacion(); }));
  $$('input[name="quienInvita"]').forEach((r) => r.addEventListener("change", () => { if (estado.sorpresa && !$("#sorpresaPaso2").hidden) pintarInvitacion(); }));

  $("#btnGirarSecreto").addEventListener("click", girarSecreto);
  $("#btnOtraSorpresa").addEventListener("click", girarSecreto);
  $("#btnSorpresa").addEventListener("click", () => {
    if (!$("#sorpresaFecha").value) $("#sorpresaFecha").value = proximoSabado();
    $("#sorpresaPaso1").hidden = false;
    $("#sorpresaPaso2").hidden = true;
    abrir(modales.sorpresa);
  });

  // ---------- Botones principales ----------
  btnGirar.addEventListener("click", girar);
  btnCentro.addEventListener("click", girar);
  $("#btnIdeas").addEventListener("click", () => { pintarPropias(); abrir(modales.ideas); });
  $("#btnHistorial").addEventListener("click", () => { pintarHistorial(); abrir(modales.historial); });

  let tResize;
  window.addEventListener("resize", () => { clearTimeout(tResize); tResize = setTimeout(dibujarRuleta, 150); });

  // ---------- Inicio ----------
  aplicarTema();
  pintarSonido();
  pintarFiltros();
  pintarStats();
  elegirPorciones();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibujarRuleta);

  // ---------- Sin conexión ----------
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
