/* =========================================================
   Ruleta de Citas — lógica de la app (JavaScript puro)
   ========================================================= */
(() => {
  "use strict";

  // ---------- Ideas iniciales (30) ----------
  // presupuesto: gratis | barato | especial · lugar: casa | calle
  const IDEAS_BASE = [
    { id: "b01", emoji: "🕯️", nombre: "Cena casera a la luz de las velas", categoria: "Romántico", presupuesto: "barato", lugar: "casa", descripcion: "Mantel bonito, vuestra música favorita y un menú sencillo hecho con cariño." },
    { id: "b02", emoji: "🧺", nombre: "Picnic en el parque", categoria: "Romántico", presupuesto: "barato", lugar: "calle", descripcion: "Una manta, bocadillos, fruta y algo dulce. Buscad una sombra bonita." },
    { id: "b03", emoji: "🍿", nombre: "Maratón de películas", categoria: "Relax", presupuesto: "gratis", lugar: "casa", descripcion: "Elegid una saga o tres pelis por turnos, con mantita y palomitas." },
    { id: "b04", emoji: "🌙", nombre: "Paseo nocturno por la ciudad", categoria: "Romántico", presupuesto: "gratis", lugar: "calle", descripcion: "Caminad sin rumbo de la mano y descubrid calles que no conocíais." },
    { id: "b05", emoji: "🍰", nombre: "Cocinar un postre juntos", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Brownie, tiramisú o crepes: lo importante es mancharse de harina." },
    { id: "b06", emoji: "🎲", nombre: "Noche de juegos", categoria: "Juegos", presupuesto: "gratis", lugar: "casa", descripcion: "Juegos de mesa o cartas. El que pierda prepara el desayuno mañana." },
    { id: "b07", emoji: "🍷", nombre: "Cena en un restaurante especial", categoria: "Gastronomía", presupuesto: "especial", lugar: "calle", descripcion: "Ese sitio que siempre decís «algún día». Hoy es el día." },
    { id: "b08", emoji: "🌅", nombre: "Ver el atardecer en un mirador", categoria: "Romántico", presupuesto: "gratis", lugar: "calle", descripcion: "Llegad con tiempo, llevad algo de picar y disfrutad del cielo." },
    { id: "b09", emoji: "🛁", nombre: "Spa casero", categoria: "Relax", presupuesto: "barato", lugar: "casa", descripcion: "Mascarillas, velas aromáticas y masajes por turnos." },
    { id: "b10", emoji: "🎤", nombre: "Karaoke en el salón", categoria: "Diversión", presupuesto: "gratis", lugar: "casa", descripcion: "Canciones de vuestra adolescencia y cero vergüenza." },
    { id: "b11", emoji: "💌", nombre: "Escribirnos cartas de amor", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Escribid a mano lo que os gusta del otro y leedlas en voz alta." },
    { id: "b12", emoji: "💃", nombre: "Clase de baile en pareja", categoria: "Aventura", presupuesto: "especial", lugar: "calle", descripcion: "Salsa, bachata o swing. Reírse de los pisotones está permitido." },
    { id: "b13", emoji: "🍕", nombre: "Noche de pizza hecha a mano", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Cada uno diseña su pizza y luego las probáis a ciegas." },
    { id: "b14", emoji: "🖼️", nombre: "Visitar un museo o galería", categoria: "Cultura", presupuesto: "barato", lugar: "calle", descripcion: "Elegid vuestra obra favorita y explicad por qué." },
    { id: "b15", emoji: "🚲", nombre: "Ruta en bici", categoria: "Aventura", presupuesto: "gratis", lugar: "calle", descripcion: "Un carril bici, un parque o la costa. Parad a merendar a mitad." },
    { id: "b16", emoji: "🥞", nombre: "Desayuno en la cama", categoria: "Romántico", presupuesto: "barato", lugar: "casa", descripcion: "Tortitas, zumo y café servidos con bandeja y una flor." },
    { id: "b17", emoji: "🍇", nombre: "Cata de vinos en casa", categoria: "Gastronomía", presupuesto: "especial", lugar: "casa", descripcion: "Tres vinos, quesos y embutidos. Puntuad cada uno como expertos." },
    { id: "b18", emoji: "🎶", nombre: "Concierto o música en directo", categoria: "Cultura", presupuesto: "especial", lugar: "calle", descripcion: "Un concierto grande o un bar con música en vivo." },
    { id: "b19", emoji: "🏰", nombre: "Fuerte de almohadas", categoria: "Diversión", presupuesto: "gratis", lugar: "casa", descripcion: "Sábanas, cojines y lucecitas. Dentro: peli, snacks y secretos." },
    { id: "b20", emoji: "📸", nombre: "Mirar fotos antiguas juntos", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Repasad vuestros mejores recuerdos y contad la historia de cada foto." },
    { id: "b21", emoji: "🧳", nombre: "Escapada de fin de semana", categoria: "Aventura", presupuesto: "especial", lugar: "calle", descripcion: "Un pueblo con encanto, una casa rural o una ciudad nueva." },
    { id: "b22", emoji: "🎨", nombre: "Pintar retratos el uno del otro", categoria: "Creativo", presupuesto: "barato", lugar: "casa", descripcion: "No importa el talento: importa lo mucho que os vais a reír." },
    { id: "b23", emoji: "🍦", nombre: "Helado y paseo por el centro", categoria: "Diversión", presupuesto: "barato", lugar: "calle", descripcion: "Probad sabores raros e intercambiad cucharadas." },
    { id: "b24", emoji: "🔭", nombre: "Observar las estrellas", categoria: "Romántico", presupuesto: "gratis", lugar: "calle", descripcion: "Alejaos de las luces, tumbaos en una manta y buscad constelaciones." },
    { id: "b25", emoji: "🎬", nombre: "Ir al cine", categoria: "Cultura", presupuesto: "barato", lugar: "calle", descripcion: "Elige uno la peli y el otro las palomitas. Después, debate." },
    { id: "b26", emoji: "🌮", nombre: "Cocina del mundo", categoria: "Gastronomía", presupuesto: "barato", lugar: "casa", descripcion: "Elegid un país al azar y preparad un plato típico juntos." },
    { id: "b27", emoji: "📷", nombre: "Sesión de fotos divertida", categoria: "Creativo", presupuesto: "gratis", lugar: "calle", descripcion: "Buscad rincones bonitos de la ciudad y haced fotos de revista." },
    { id: "b28", emoji: "🔐", nombre: "Escape room", categoria: "Juegos", presupuesto: "especial", lugar: "calle", descripcion: "Trabajo en equipo, nervios y mucha complicidad." },
    { id: "b29", emoji: "💞", nombre: "Baile lento con nuestra canción", categoria: "Romántico", presupuesto: "gratis", lugar: "casa", descripcion: "Apagad las luces, poned vuestra canción y bailad abrazados." },
    { id: "b30", emoji: "🌱", nombre: "Plantar algo juntos", categoria: "Creativo", presupuesto: "barato", lugar: "casa", descripcion: "Una maceta, unas semillas y una planta que crecerá con vosotros." }
  ];

  const ETIQUETA_PRESUPUESTO = { gratis: "🆓 Gratis", barato: "🪙 Barato", especial: "💎 Especial" };
  const ETIQUETA_LUGAR = { casa: "🏠 En casa", calle: "🌆 En la calle" };

  // Colores de los segmentos: champán + concha de vino + rosados
  const COLORES = [
    { fondo: "#5B1A2B", texto: "#F7E7CE" }, // concha de vino
    { fondo: "#F7E7CE", texto: "#5B1A2B" }, // champán
    { fondo: "#C9545E", texto: "#FDF8F0" }, // rojo suave
    { fondo: "#F3D1CF", texto: "#5B1A2B" }, // rosa palo
    { fondo: "#7B2D3F", texto: "#F7E7CE" }, // vino medio
    { fondo: "#E2C597", texto: "#4A1624" }, // champán dorado
    { fondo: "#9E3B53", texto: "#FDF8F0" }, // vino claro
    { fondo: "#E6A4A8", texto: "#4A1624" }  // rosa
  ];

  const CLAVES = {
    propias: "ruletaCitas.propias",
    historial: "ruletaCitas.historial",
    filtros: "ruletaCitas.filtros"
  };

  // ---------- Almacenamiento ----------
  const leer = (clave, porDefecto) => {
    try {
      const v = JSON.parse(localStorage.getItem(clave));
      return v ?? porDefecto;
    } catch { return porDefecto; }
  };
  const guardar = (clave, valor) => {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* sin espacio o modo privado */ }
  };

  // ---------- Estado ----------
  const estado = {
    propias: leer(CLAVES.propias, []),
    historial: leer(CLAVES.historial, []),
    filtros: Object.assign({ presupuesto: "todos", lugar: "todos", evitarHechos: false }, leer(CLAVES.filtros, {})),
    visibles: [],
    rotacion: 0,
    girando: false,
    actual: null
  };

  // ---------- Elementos ----------
  const $ = (sel) => document.querySelector(sel);
  const canvas = $("#ruleta");
  const ctx = canvas.getContext("2d");
  const puntero = $("#puntero");
  const btnGirar = $("#btnGirar");
  const btnCentro = $("#btnCentro");
  const infoIdeas = $("#infoIdeas");
  const modalResultado = $("#modalResultado");
  const modalIdeas = $("#modalIdeas");
  const modalHistorial = $("#modalHistorial");

  // ---------- Utilidades ----------
  const todasLasIdeas = () => IDEAS_BASE.concat(estado.propias);

  const idsHechos = () => new Set(estado.historial.map((h) => h.ideaId));

  const filtrar = () => {
    const { presupuesto, lugar, evitarHechos } = estado.filtros;
    const hechos = idsHechos();
    return todasLasIdeas().filter((i) =>
      (presupuesto === "todos" || i.presupuesto === presupuesto) &&
      (lugar === "todos" || i.lugar === lugar) &&
      (!evitarHechos || !hechos.has(i.id))
    );
  };

  const mezclar = (lista) => {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const azar = (max) => {
    if (window.crypto?.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  };

  let temporizadorAviso;
  const avisar = (texto) => {
    const el = $("#aviso");
    el.textContent = texto;
    el.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => el.classList.remove("visible"), 2600);
  };

  const vibrar = (patron) => { try { navigator.vibrate?.(patron); } catch { /* no soportado */ } };

  const lluviaDeCorazones = () => {
    const emojis = ["💖", "💕", "❤️", "🥂", "💗", "✨"];
    for (let i = 0; i < 16; i++) {
      const c = document.createElement("span");
      c.className = "corazon";
      c.textContent = emojis[i % emojis.length];
      c.style.left = Math.random() * 92 + "vw";
      c.style.top = 70 + Math.random() * 25 + "vh";
      c.style.animationDelay = Math.random() * 0.5 + "s";
      c.style.setProperty("--giro", (Math.random() * 80 - 40) + "deg");
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 2600);
    }
  };

  const formatearFecha = (iso) => {
    try {
      return new Date(iso).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    } catch { return iso; }
  };

  // ---------- Dibujar ruleta ----------
  const dibujarRuleta = () => {
    const tam = canvas.clientWidth || 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(tam * dpr);
    canvas.height = Math.round(tam * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const r = tam / 2;
    const ideas = estado.visibles;
    const n = ideas.length;
    ctx.clearRect(0, 0, tam, tam);

    if (n === 0) {
      ctx.fillStyle = "#F7E7CE";
      ctx.beginPath(); ctx.arc(r, r, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#7E5560";
      ctx.font = `700 ${tam * 0.05}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText("Sin planes", r, r - tam * 0.16);
      ctx.fillText("con estos filtros", r, r + tam * 0.2);
      return;
    }

    const seg = (Math.PI * 2) / n;
    const inicio = -Math.PI / 2; // el segmento 0 empieza arriba (en el puntero)
    const fuente = getComputedStyle(document.body).fontFamily;
    const conTexto = n <= 16;

    // Si el número es impar, evitamos que el primer y el último segmento tengan el mismo color
    const colorDe = (i) => {
      let idx = i % COLORES.length;
      if (i === n - 1 && n > 1 && idx === 0) idx = 3;
      return COLORES[idx];
    };

    for (let i = 0; i < n; i++) {
      const a0 = inicio + i * seg;
      const a1 = a0 + seg;
      const col = colorDe(i);

      ctx.beginPath();
      ctx.moveTo(r, r);
      ctx.arc(r, r, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = col.fondo;
      ctx.fill();
      ctx.strokeStyle = "rgba(201, 166, 107, 0.9)";
      ctx.lineWidth = n > 24 ? 1 : 2;
      ctx.stroke();

      // Contenido del segmento
      ctx.save();
      ctx.translate(r, r);
      ctx.rotate(a0 + seg / 2);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";

      const tamEmoji = Math.max(12, Math.min(tam * 0.075, (seg * r * 0.72) * 0.9));
      ctx.font = `${tamEmoji}px ${fuente}`;
      ctx.fillText(ideas[i].emoji || "💝", r - 10, 0);

      if (conTexto) {
        const tamTexto = Math.max(10, Math.min(tam * 0.036, seg * r * 0.35));
        ctx.font = `700 ${tamTexto}px ${fuente}`;
        ctx.fillStyle = col.texto;
        // Ajustamos el texto al espacio libre entre el emoji y el centro de la ruleta
        const finTexto = r - 16 - tamEmoji;
        const anchoMax = finTexto - r * 0.3;
        let texto = ideas[i].nombre;
        while (texto.length > 3 && ctx.measureText(texto).width > anchoMax) {
          texto = texto.slice(0, -1);
        }
        if (texto !== ideas[i].nombre) texto = texto.trimEnd() + "…";
        ctx.fillText(texto, finTexto, 0);
      }
      ctx.restore();
    }

    // Anillo interior decorativo
    ctx.beginPath();
    ctx.arc(r, r, r * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = "#C9A66B";
    ctx.fill();
  };

  // ---------- Actualizar visibles ----------
  const actualizarRuleta = () => {
    if (estado.girando) return;
    estado.visibles = mezclar(filtrar());
    const n = estado.visibles.length;
    infoIdeas.textContent = n === 0
      ? "No hay planes con estos filtros. Probad otra combinación 💭"
      : n === 1 ? "1 plan en la ruleta" : `${n} planes en la ruleta`;
    btnGirar.disabled = n === 0;
    btnCentro.disabled = n === 0;
    dibujarRuleta();
  };

  // ---------- Girar ----------
  const segmentoBajoPuntero = (rotDeg, n) => {
    const ang = ((360 - (rotDeg % 360)) % 360 + 360) % 360;
    return Math.floor(ang / (360 / n));
  };

  const vigilarTics = (n) => {
    let ultimo = -1;
    const paso = () => {
      if (!estado.girando) return;
      const m = getComputedStyle(canvas).transform;
      if (m && m !== "none") {
        const v = m.match(/matrix\(([^)]+)\)/);
        if (v) {
          const [a, b] = v[1].split(",").map(Number);
          const deg = (Math.atan2(b, a) * 180) / Math.PI;
          const s = segmentoBajoPuntero((deg + 360) % 360, n);
          if (s !== ultimo) {
            if (ultimo !== -1) {
              puntero.classList.remove("tic");
              void puntero.offsetWidth;
              puntero.classList.add("tic");
            }
            ultimo = s;
          }
        }
      }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };

  const girar = () => {
    if (estado.girando) return;
    const n = estado.visibles.length;
    if (n === 0) return;

    estado.girando = true;
    btnGirar.disabled = true;
    btnCentro.disabled = true;
    btnGirar.textContent = "Girando… 💫";
    document.querySelectorAll(".chip, #evitarHechos").forEach((el) => (el.disabled = true));

    const elegido = azar(n);
    const segDeg = 360 / n;
    const margen = segDeg * 0.35;
    const jitter = (Math.random() * 2 - 1) * margen;
    const objetivo = (360 - (elegido + 0.5) * segDeg + jitter + 360) % 360;
    const actualMod = ((estado.rotacion % 360) + 360) % 360;
    const delta = (objetivo - actualMod + 360) % 360;
    const vueltas = 5 + azar(3);
    estado.rotacion += vueltas * 360 + delta;

    canvas.classList.add("girando");
    // Forzamos el reflow para que la transición se aplique
    void canvas.offsetWidth;
    canvas.style.transform = `rotate(${estado.rotacion}deg)`;
    vibrar(15);
    vigilarTics(n);

    const alTerminar = () => {
      canvas.removeEventListener("transitionend", alTerminar);
      clearTimeout(seguridad);
      estado.girando = false;
      canvas.classList.remove("girando");
      btnGirar.textContent = "Girar 🎡";
      document.querySelectorAll(".chip, #evitarHechos").forEach((el) => (el.disabled = false));
      btnGirar.disabled = false;
      btnCentro.disabled = false;
      vibrar([30, 60, 30]);
      mostrarResultado(estado.visibles[elegido]);
    };
    const seguridad = setTimeout(alTerminar, 6000);
    canvas.addEventListener("transitionend", alTerminar);
  };

  // ---------- Resultado ----------
  const crearEtiqueta = (texto, extra) => {
    const s = document.createElement("span");
    s.className = "etiqueta" + (extra ? " " + extra : "");
    s.textContent = texto;
    return s;
  };

  const mostrarResultado = (idea) => {
    estado.actual = idea;
    $("#resEmoji").textContent = idea.emoji || "💝";
    $("#resNombre").textContent = idea.nombre;
    const desc = $("#resDescripcion");
    desc.textContent = idea.descripcion || "";
    desc.hidden = !idea.descripcion;
    const et = $("#resEtiquetas");
    et.replaceChildren(
      crearEtiqueta(idea.categoria || "Personal", "cat"),
      crearEtiqueta(ETIQUETA_PRESUPUESTO[idea.presupuesto] || idea.presupuesto),
      crearEtiqueta(ETIQUETA_LUGAR[idea.lugar] || idea.lugar)
    );
    if (idea.propia) et.append(crearEtiqueta("✍️ Idea nuestra"));
    abrir(modalResultado);
  };

  const marcarHecho = () => {
    const idea = estado.actual;
    if (!idea) return;
    estado.historial.unshift({
      ideaId: idea.id,
      emoji: idea.emoji,
      nombre: idea.nombre,
      categoria: idea.categoria,
      fecha: new Date().toISOString()
    });
    guardar(CLAVES.historial, estado.historial);
    cerrar(modalResultado);
    lluviaDeCorazones();
    vibrar([40, 40, 80]);
    avisar("¡Cita guardada en vuestro historial! 💖");
    actualizarContador();
    actualizarRuleta();
  };

  // ---------- Modales ----------
  const abrir = (dlg) => {
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); }
    else dlg.setAttribute("open", "");
  };
  const cerrar = (dlg) => {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
  };

  // Cerrar al tocar fuera del contenido
  [modalResultado, modalIdeas, modalHistorial].forEach((dlg) => {
    dlg.addEventListener("click", (e) => { if (e.target === dlg) cerrar(dlg); });
    dlg.querySelectorAll("[data-cerrar]").forEach((b) => b.addEventListener("click", () => cerrar(dlg)));
  });

  // ---------- Ideas propias ----------
  const pintarPropias = () => {
    const ul = $("#listaPropias");
    ul.replaceChildren();
    estado.propias.slice().reverse().forEach((idea) => {
      const li = document.createElement("li");
      li.className = "item";

      const em = document.createElement("span");
      em.className = "item-emoji";
      em.textContent = idea.emoji;

      const tx = document.createElement("div");
      tx.className = "item-texto";
      const st = document.createElement("strong");
      st.textContent = idea.nombre;
      const et = document.createElement("div");
      et.className = "etiquetas";
      et.append(
        crearEtiqueta(idea.categoria, "cat"),
        crearEtiqueta(ETIQUETA_PRESUPUESTO[idea.presupuesto]),
        crearEtiqueta(ETIQUETA_LUGAR[idea.lugar])
      );
      tx.append(st, et);

      const del = document.createElement("button");
      del.className = "btn-borrar";
      del.setAttribute("aria-label", `Borrar la idea ${idea.nombre}`);
      del.textContent = "🗑️";
      del.addEventListener("click", () => {
        if (!confirm(`¿Borrar «${idea.nombre}»?`)) return;
        estado.propias = estado.propias.filter((p) => p.id !== idea.id);
        guardar(CLAVES.propias, estado.propias);
        pintarPropias();
        actualizarRuleta();
        avisar("Idea borrada");
      });

      li.append(em, tx, del);
      ul.append(li);
    });
    $("#vacioPropias").hidden = estado.propias.length > 0;
  };

  $("#formIdea").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#ideaNombre").value.trim();
    if (!nombre) { $("#ideaNombre").focus(); return; }
    const idea = {
      id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      emoji: $("#ideaEmoji").value.trim() || "💝",
      nombre,
      descripcion: $("#ideaDescripcion").value.trim(),
      categoria: $("#ideaCategoria").value,
      presupuesto: document.querySelector('input[name="ideaPresupuesto"]:checked').value,
      lugar: document.querySelector('input[name="ideaLugar"]:checked').value,
      propia: true
    };
    estado.propias.push(idea);
    guardar(CLAVES.propias, estado.propias);
    e.target.reset();
    pintarPropias();
    actualizarRuleta();
    avisar("¡Idea añadida a la ruleta! 💌");
  });

  // ---------- Historial ----------
  const actualizarContador = () => {
    const c = $("#contadorHistorial");
    c.textContent = estado.historial.length;
    c.hidden = estado.historial.length === 0;
  };

  const pintarHistorial = () => {
    const ul = $("#listaHistorial");
    ul.replaceChildren();
    const total = estado.historial.length;

    estado.historial.forEach((h, indice) => {
      const li = document.createElement("li");
      li.className = "item";

      const em = document.createElement("span");
      em.className = "item-emoji";
      em.textContent = h.emoji || "💝";

      const tx = document.createElement("div");
      tx.className = "item-texto";
      const st = document.createElement("strong");
      st.textContent = h.nombre;
      const sm = document.createElement("small");
      sm.textContent = `${formatearFecha(h.fecha)}${h.categoria ? " · " + h.categoria : ""}`;
      tx.append(st, sm);

      const del = document.createElement("button");
      del.className = "btn-borrar";
      del.setAttribute("aria-label", `Quitar ${h.nombre} del historial`);
      del.textContent = "🗑️";
      del.addEventListener("click", () => {
        if (!confirm(`¿Quitar «${h.nombre}» del historial?`)) return;
        estado.historial.splice(indice, 1);
        guardar(CLAVES.historial, estado.historial);
        pintarHistorial();
        actualizarContador();
        actualizarRuleta();
      });

      li.append(em, tx, del);
      ul.append(li);
    });

    $("#resumenHistorial").textContent = total
      ? `${total === 1 ? "1 cita juntos" : total + " citas juntos"} 🥂 ¡Seguid sumando recuerdos!`
      : "";
    $("#vacioHistorial").hidden = total > 0;
    $("#btnBorrarHistorial").hidden = total === 0;
  };

  $("#btnBorrarHistorial").addEventListener("click", () => {
    if (!confirm("¿Seguro que queréis borrar todo el historial?")) return;
    estado.historial = [];
    guardar(CLAVES.historial, estado.historial);
    pintarHistorial();
    actualizarContador();
    actualizarRuleta();
  });

  // ---------- Filtros ----------
  const pintarFiltros = () => {
    document.querySelectorAll(".chips").forEach((grupo) => {
      const clave = grupo.dataset.filtro;
      grupo.querySelectorAll(".chip").forEach((chip) => {
        const activo = chip.dataset.valor === estado.filtros[clave];
        chip.classList.toggle("activo", activo);
        chip.setAttribute("aria-checked", String(activo));
      });
    });
    $("#evitarHechos").checked = !!estado.filtros.evitarHechos;
  };

  document.querySelectorAll(".chips").forEach((grupo) => {
    grupo.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip || estado.girando) return;
      estado.filtros[grupo.dataset.filtro] = chip.dataset.valor;
      guardar(CLAVES.filtros, estado.filtros);
      pintarFiltros();
      actualizarRuleta();
    });
  });

  $("#evitarHechos").addEventListener("change", (e) => {
    estado.filtros.evitarHechos = e.target.checked;
    guardar(CLAVES.filtros, estado.filtros);
    actualizarRuleta();
  });

  // ---------- Botones ----------
  btnGirar.addEventListener("click", girar);
  btnCentro.addEventListener("click", girar);
  $("#btnHecho").addEventListener("click", marcarHecho);
  $("#btnOtraVez").addEventListener("click", () => {
    cerrar(modalResultado);
    setTimeout(girar, 250);
  });
  $("#btnCerrarResultado").addEventListener("click", () => cerrar(modalResultado));
  $("#btnAbrirIdeas").addEventListener("click", () => { pintarPropias(); abrir(modalIdeas); });
  $("#btnAbrirHistorial").addEventListener("click", () => { pintarHistorial(); abrir(modalHistorial); });

  let temporizadorResize;
  window.addEventListener("resize", () => {
    clearTimeout(temporizadorResize);
    temporizadorResize = setTimeout(dibujarRuleta, 150);
  });

  // ---------- Inicio ----------
  pintarFiltros();
  actualizarContador();
  actualizarRuleta();
  // Redibujar cuando carguen las fuentes (los emojis pueden tardar un instante)
  document.fonts?.ready.then(dibujarRuleta);

  // ---------- Modo sin conexión ----------
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => { /* sin soporte */ });
    });
  }
})();
