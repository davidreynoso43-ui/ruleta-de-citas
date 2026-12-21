/* Noche de Dos: juegos para parejas. JavaScript puro, sin dependencias. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const vista = $("#vista"), barra = $("#barra"), puerta = $("#puerta");
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const azar = (l) => l[Math.floor(Math.random() * l.length)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vibrar = (p) => { try { navigator.vibrate?.(p); } catch { /* no disponible */ } };

  // ---------- Estado ----------
  const CLAVE = "nocheDeDos.v1", CLAVE_PIN = "ruletaCitas.pin"; // el PIN es el mismo que el de la ruleta
  const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } };
  const E = { nombres: ["José", "Zareli"], nivel: 1, turno: 0, favs: [], mayor: false, ...leer(CLAVE, {}) };
  const guardar = () => escribir(CLAVE, E);
  const puntos = { sabores: [0, 0], diana: [0, 0] }; // solo duran esta partida

  const A = () => E.nombres[E.turno], B = () => E.nombres[1 - E.turno];
  const decir = (t) => t.replaceAll("{a}", A()).replaceAll("{b}", B()); // texto sin escapar
  const pasarTurno = () => { E.turno = 1 - E.turno; guardar(); };

  // Baraja: no repite hasta agotar todas las cartas
  const barajas = (E.barajas ??= {}); // se guarda: las cartas vistas no vuelven al recargar
  const sacar = (clave, lista) => {
    clave += ":" + lista.length;
    if (!barajas[clave]?.length) {
      const l = lista.map((_, i) => i);
      for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
      barajas[clave] = l;
    }
    const i = barajas[clave].pop();
    guardar();
    return lista[i];
  };

  let tAviso;
  const avisar = (t) => {
    const a = $("#aviso"); a.textContent = t; a.classList.add("ver");
    clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("ver"), 2200);
  };

  // Lo que hay que parar al cambiar de pantalla o de carta
  let paradas = [];
  const parar = () => { paradas.forEach((f) => f()); paradas = []; };

  // ---------- Piezas ----------
  const turnoHTML = (t = "Turno de") => `<p class="turno">${t} <b>${esc(A())}</b></p>`;
  const PIE = '<p class="pie">Cualquiera puede pasar o parar cuando quiera, sin dar explicaciones.</p>';
  const nivelesHTML = () => `<div class="niveles" role="group" aria-label="Nivel">${["Suave", "Picante", "Fuego"].map((n, i) => `<button data-nivel="${i}" aria-pressed="${i === E.nivel}">${n}</button>`).join("")}</div>`;
  const relojHTML = (s) => (s ? `<button class="reloj" data-reloj="${s}">Empezar ${s < 60 ? s + " s" : s / 60 + " min"}</button>` : "").replace(".5", ",5");
  const favHTML = (juego, texto) => {
    const si = E.favs.some((f) => f.t === texto);
    return `<button class="fav" aria-label="Guardar en favoritos" aria-pressed="${si}" data-fav="${esc(juego)}" data-texto="${esc(texto)}">${icono("corazon")}</button>`;
  };

  const arrancarReloj = (b) => {
    if (b.dataset.fin) return;
    const s = +b.dataset.reloj, fin = performance.now() + s * 1000;
    b.dataset.fin = "1";
    const paso = () => {
      const q = Math.max(0, fin - performance.now());
      b.style.setProperty("--p", (q / s / 10) + "%");
      const r = Math.ceil(q / 1000);
      b.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
      if (!q) { clearInterval(id); b.textContent = "Repetir"; delete b.dataset.fin; b.style.removeProperty("--p"); vibrar([200, 100, 200]); avisar("¡Tiempo!"); }
    };
    const id = setInterval(paso, 100);
    paradas.push(() => clearInterval(id));
    paso();
  };

  // ---------- Juegos ----------
  const JUEGOS = {
    copa: { n: "Copa a copa", sub: "Un brindis, un sorbo, una confesión", ancha: 1 },
    desafios: { n: "Desafíos sensuales", ancha: 1 },
    ruleta: { n: "Ruleta traviesa" },
    verdad: { n: "¿Verdad o reto?" },
    rol: { n: "Juego de rol" },
    posiciones: { n: "Posiciones secretas" },
    sabores: { n: "Sabores a ciegas" },
    diana: { n: "Diana del deseo" }
  };
  // El orden de la portada alterna fichas anchas y pequeñas
  const ORDEN = ["copa", "ruleta", "verdad", "desafios", "rol", "posiciones", "sabores", "diana"];

  const inicio = () => {
    vista.innerHTML = nivelesHTML() + `<div class="rejilla">${ORDEN.map((k) => { const j = JUEGOS[k]; return `<a class="ficha f-${k} ${j.ancha ? "ancha" : ""}" href="#${k}">${ARTE[k].replace("<svg", '<svg aria-hidden="true"')}<b>${j.n}${j.sub ? `<small>${j.sub}</small>` : ""}</b></a>`; }).join("")}</div>`;
  };

  // Mazo genérico: dorso → carta → siguiente turno
  const mazo = (juego, pie, dibujar) => {
    const dorso = () => {
      parar();
      vista.innerHTML = nivelesHTML() + turnoHTML() + `<button class="carta dorso" id="sacar">${palo(azar(["c", "p", "t", "d"]))}<p>Toca para sacar carta</p></button>` + pie;
      $("#sacar").onclick = carta;
    };
    const carta = () => {
      parar(); vibrar(15);
      const c = dibujar();
      vista.innerHTML = nivelesHTML() + turnoHTML() + `<article class="carta sale">${favHTML(JUEGOS[juego].n, c.texto)}${c.html}</article>
        <div class="fila"><button class="btn sec" id="otra">Cambiar</button><button class="btn" id="hecho">Hecho</button></div>` + pie;
      $("#otra").onclick = carta;
      $("#hecho").onclick = () => { pasarTurno(); dorso(); };
    };
    dorso();
  };

  const desafios = () => mazo("desafios", PIE, () => {
    const [p, t, s] = sacar("desafios" + E.nivel, DATOS.desafios[E.nivel]), texto = decir(t);
    return { texto, html: `${palo(p)}<p>${esc(texto)}</p>${relojHTML(s)}` };
  });

  const copa = () => mazo("copa", '<p class="pie">El sorbo puede ser de vino, de mosto o de agua. Cualquiera puede pasar o parar cuando quiera.</p>', () => {
    const [n, t, s] = sacar("copa" + E.nivel, DATOS.copa[E.nivel]), texto = decir(t);
    return { texto, html: `${icono("copa")}<h2>${n}</h2><p>${esc(texto)}</p>${relojHTML(s)}` };
  });

  let giroTotal = 0;
  const ruleta = () => {
    vista.innerHTML = nivelesHTML() + turnoHTML("Gira") + `<div class="giro">${ruletaSVG()}<button id="girar">Girar</button></div><div id="sale" aria-live="polite"></div>` + PIE;
    const rueda = $(".giro .rueda"), boton = $("#girar");
    rueda.style.transform = `rotate(${giroTotal}deg)`;
    boton.onclick = () => {
      parar();
      boton.disabled = true; $("#sale").innerHTML = "";
      const k = Math.floor(Math.random() * 8), desvio = Math.random() * 34 - 17;
      const base = Math.ceil(giroTotal / 360) * 360;
      giroTotal = base + 360 * 5 - k * 45 + desvio;
      rueda.style.transform = `rotate(${giroTotal}deg)`;
      const id = setTimeout(() => {
        vibrar([30, 40, 60]);
        const x = DATOS.ruleta[k], [t, s] = sacar("ruleta" + k + E.nivel, x.t[E.nivel]), texto = decir(t);
        $("#sale").innerHTML = `<article class="carta sale" style="min-height:230px">${favHTML(JUEGOS.ruleta.n, texto)}<h2>${x.n}</h2><p>${esc(texto)}</p>${relojHTML(s)}</article><button class="btn solo" id="hecho">Hecho, siguiente turno</button>`;
        $("#hecho").onclick = () => { pasarTurno(); pintar(); };
        $("#sale").scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "center" });
        boton.disabled = false;
      }, quieto ? 100 : 4300);
      paradas.push(() => clearTimeout(id));
    };
  };

  const verdad = () => {
    vista.innerHTML = nivelesHTML() + turnoHTML("Elige") + '<div class="eleccion"><button data-e="verdad">Verdad</button><button data-e="reto">Reto</button></div>' + PIE;
    vista.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => ficha(b.dataset.e)));
    const ficha = (tipo) => {
      parar(); vibrar(15);
      const it = sacar(tipo + E.nivel, DATOS[tipo][E.nivel]), [t, s] = Array.isArray(it) ? it : [it];
      const texto = decir(t);
      vista.innerHTML = nivelesHTML() + turnoHTML() + `<article class="carta sale">${favHTML(JUEGOS.verdad.n, texto)}<h2>${tipo === "reto" ? "Reto" : "Verdad"}</h2><p>${esc(texto)}</p>${relojHTML(s)}</article>
        <div class="fila"><button class="btn sec" id="otra">Cambiar</button><button class="btn" id="hecho">Hecho</button></div>` + PIE;
      $("#otra").onclick = () => ficha(tipo);
      $("#hecho").onclick = () => { pasarTurno(); pintar(); };
    };
  };

  const porNivel = (l) => l.filter((x) => x.n === E.nivel + 1);

  const rol = () => {
    const nueva = () => { esc1 = sacar("rol" + E.nivel, porNivel(DATOS.rol)); cambio = Math.random() < 0.5; ver(); };
    let esc1, cambio;
    const ver = () => {
      const x = esc1, [p, q] = cambio ? [1, 0] : [0, 1];
      vista.innerHTML = nivelesHTML() + `<article class="carta sale">${favHTML(JUEGOS.rol.n, `${x.t}. ${x.l}. «${x.f}» ${x.g}`)}
        <h2>${x.t}</h2><p class="nota">${x.l}</p>
        <div class="papeles"><div><b>${esc(E.nombres[p])}</b>${x.x}</div><div><b>${esc(E.nombres[q])}</b>${x.y}</div></div>
        <p>«${x.f}»</p><p class="nota">Regla: ${x.g}</p><div id="giros" aria-live="polite"></div></article>
        <button class="btn sec solo" id="giro">Giro sorpresa</button>
        <div class="fila"><button class="btn sec" id="cambiar">Cambiar papeles</button><button class="btn" id="otra">Otra escena</button></div>` + PIE;
      let giros = 0;
      $("#giro").onclick = () => {
        $("#giros").insertAdjacentHTML("beforeend", `<p class="nota giro-texto">${x.s[giros++]}</p>`);
        vibrar(30);
        $("#giro").hidden = giros >= x.s.length;
      };
      $("#cambiar").onclick = () => { cambio = !cambio; ver(); };
      $("#otra").onclick = nueva;
    };
    nueva();
  };

  const posiciones = () => {
    const x = sacar("pos" + E.nivel, porNivel(DATOS.posiciones));
    vista.innerHTML = nivelesHTML() + `<div class="rasca"><article class="carta" id="secreto" inert>${favHTML(JUEGOS.posiciones.n, `${x.t}. ${x.d}`)}${icono(x.i)}<h2>${x.t}</h2><p>${x.d}</p><p class="nota">${x.e}</p><p class="nota"><b>Variante:</b> ${x.v}</p><p class="nota"><b>Ritmo:</b> ${x.r}</p></article><canvas aria-hidden="true"></canvas></div>
      <button class="btn sec solo" id="abrir">Descubrir sin rascar</button><button class="btn solo" id="otra" hidden>Otra tarjeta</button>` + PIE;
    const cv = $(".rasca canvas"), g = cv.getContext("2d"), r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr; g.scale(dpr, dpr);
    const f = g.createLinearGradient(0, 0, r.width, r.height);
    f.addColorStop(0, "#8f1a48"); f.addColorStop(1, "#4b1246");
    g.fillStyle = f; g.fillRect(0, 0, r.width, r.height);
    g.fillStyle = "#ffffff14";
    for (let y = 24; y < r.height; y += 44) for (let k = 0, w = 24 + (y % 88 > 44 ? 22 : 0); w + k < r.width; k += 44) { g.save(); g.translate(w + k, y); g.scale(0.5, 0.5); g.fill(new Path2D(PALO.c)); g.restore(); }
    g.fillStyle = "#ffe3dc"; g.textAlign = "center";
    g.font = "700 26px Poppins, sans-serif"; g.fillText("Rascad juntos", r.width / 2, r.height / 2);
    g.globalCompositeOperation = "destination-out"; g.lineWidth = 54; g.lineCap = g.lineJoin = "round";
    const abrir = () => { cv.remove(); $("#secreto").inert = false; $("#abrir").hidden = true; $("#otra").hidden = false; vibrar(30); };
    // Casillas ya rascadas: más barato que leer los píxeles
    const casillas = new Set(), N = 8;
    let antes = null;
    const mover = (e) => {
      if (!antes) return;
      const q = cv.getBoundingClientRect(), p = [e.clientX - q.left, e.clientY - q.top];
      g.beginPath(); g.moveTo(...antes); g.lineTo(p[0] + 0.1, p[1]); g.stroke();
      const pasos = Math.ceil(Math.hypot(p[0] - antes[0], p[1] - antes[1]) / 15) || 1;
      for (let i = 0; i <= pasos; i++) {
        const cx = Math.floor((antes[0] + (p[0] - antes[0]) * i / pasos) / q.width * N), cy = Math.floor((antes[1] + (p[1] - antes[1]) * i / pasos) / q.height * N);
        if (cx >= 0 && cy >= 0 && cx < N && cy < N) casillas.add(cy * N + cx);
      }
      antes = p;
      if (casillas.size > N * N * 0.5) abrir();
    };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); const q = cv.getBoundingClientRect(); antes = [e.clientX - q.left, e.clientY - q.top]; mover(e); };
    cv.onpointermove = mover;
    cv.onpointerup = cv.onpointercancel = () => { antes = null; };
    $("#abrir").onclick = abrir;
    $("#otra").onclick = pintar;
  };

  const marcador = (p) => `<div class="marcador">${E.nombres.map((n, i) => `<div><b>${p[i]}</b>${esc(n)}</div>`).join("")}</div>`;

  // Quien tiene el turno sirve; la otra persona prueba y adivina
  const sabores = () => {
    const m = puntos.sabores;
    vista.innerHTML = nivelesHTML() + marcador(m) + `<article class="carta">${icono("antifaz")}<p>${esc(B())} se tapa los ojos y ${esc(A())} coge el móvil.</p><p class="nota">Descartad antes lo que no podáis comer.</p></article><button class="btn solo" id="ver">Ver el sabor secreto</button>` + PIE;
    const ver = () => {
      const s = sacar("sabores", DATOS.sabores), como = sacar("servir" + E.nivel, DATOS.servir[E.nivel]);
      vista.innerHTML = nivelesHTML() + marcador(m) + `<article class="carta sale"><p class="nota">Solo para ${esc(A())}</p><h2>${s}</h2><p>Dáselo a probar ${como}.</p></article>
        <div class="fila"><button class="btn sec" id="no">Ha fallado</button><button class="btn" id="si">Ha acertado</button></div>
        <button class="btn sec solo" id="otro" style="margin-top:10px">No lo tenemos, otro</button>`;
      $("#otro").onclick = ver;
      $("#si").onclick = () => fin(true);
      $("#no").onclick = () => fin(false);
    };
    const fin = (bien) => {
      const quien = B();
      if (bien) m[1 - E.turno]++;
      vista.innerHTML = nivelesHTML() + marcador(m) + `<article class="carta sale">${icono(bien ? "estrella" : "lazo")}<h2>${bien ? "¡Acierto!" : "Fallo"}</h2><p>${esc(quien)}: ${(bien ? sacar("acierto" + E.nivel, DATOS.acierto[E.nivel]) : sacar("fallo" + E.nivel, DATOS.fallo[E.nivel])).replace(/^./, (c) => c.toLowerCase())}</p></article><button class="btn solo" id="sigue">Cambiar los papeles</button>` + PIE;
      $("#sigue").onclick = () => { pasarTurno(); pintar(); };
    };
    $("#ver").onclick = ver;
  };

  const META = 30;
  const diana = () => {
    const m = puntos.diana;
    const mira = '<g id="mira"><circle r="11" fill="none" stroke="#fff" stroke-width="3"/><path d="M-17 0h10M17 0H7M0-17v10M0 17V7" stroke="#fff" stroke-width="3"/><circle r="2.5" fill="#ffd9a0"/></g>';
    vista.innerHTML = nivelesHTML() + marcador(m) + turnoHTML("Dispara") + `<button class="tiro" id="tiro" aria-label="Disparar">${dianaSVG(mira)}</button><div id="sale" aria-live="polite"><p class="pie">Toca la diana para disparar. Gana quien llegue antes a ${META} puntos.</p></div>`;
    const g = $("#mira"), forma = $("#tiro path"), fase = Math.random() * 100;
    let pos = [0, 0], vivo = true, id;
    const mover = (t) => {
      t = t / 1000 + fase;
      pos = [66 * Math.sin(t * 2.3), 58 * Math.sin(t * 1.7 + 1) - 8];
      g.setAttribute("transform", `translate(${pos})`);
      if (vivo) id = requestAnimationFrame(mover);
    };
    id = requestAnimationFrame(mover);
    paradas.push(() => { vivo = false; cancelAnimationFrame(id); });
    $("#tiro").onclick = () => {
      if (!vivo) return;
      vivo = false; cancelAnimationFrame(id); vibrar(40);
      const k = ANILLOS.findIndex((s) => {
        const p = $(".tiro svg").createSVGPoint(); p.x = pos[0] / s; p.y = pos[1] / s;
        return forma.isPointInFill(p);
      });
      const z = DATOS.diana[k];
      if (z) m[E.turno] += z.p;
      const [premio, seg] = [sacar("diana" + k + E.nivel, z ? z.t[E.nivel] : DATOS.dianaFuera[E.nivel])].flat();
      const gana = m[E.turno] >= META, quien = A();
      const texto = gana ? `${quien} gana la partida y pide un deseo. ${B()} lo cumple.` : decir(premio);
      $(".marcador").outerHTML = marcador(m);
      $("#sale").innerHTML = `<article class="carta sale" style="min-height:210px;padding-block:28px"><h2>${gana ? "¡Victoria!" : z ? `${z.n} +${z.p}` : "Fuera"}</h2><p>${esc(texto)}</p>${gana ? "" : relojHTML(seg)}</article><button class="btn solo" id="sigue">${gana ? "Jugar otra vez" : "Siguiente turno"}</button>`;
      $("#sigue").onclick = () => { if (gana) puntos.diana = [0, 0]; pasarTurno(); pintar(); };
      $("#sale").scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "end" });
    };
  };

  // ---------- Favoritos y ajustes ----------
  const favoritos = () => {
    vista.innerHTML = E.favs.length
      ? `<ul class="lista">${E.favs.map((f, i) => `<li><span>${esc(f.t)}<small>${esc(f.g)}</small></span><button class="redondo" data-quitar="${i}" aria-label="Quitar de favoritos">${icono("cerrar")}</button></li>`).join("")}</ul>`
      : `<div class="vacio">${icono("corazon")}<p>Toca el corazón de una carta para guardarla y repetirla otra noche.</p></div>`;
    vista.querySelectorAll("[data-quitar]").forEach((b) => (b.onclick = () => { E.favs.splice(+b.dataset.quitar, 1); guardar(); favoritos(); }));
  };

  const camposNombres = () => `<div class="campos">${E.nombres.map((n, i) => `<label for="nombre${i}">${i ? "Y tú, ¿cómo te llamas?" : "¿Cómo te llamas?"}<input id="nombre${i}" maxlength="16" autocomplete="off" value="${esc(n)}"></label>`).join("")}</div>`;
  const leerNombres = (r) => { E.nombres = [0, 1].map((i) => $(`#nombre${i}`, r).value.trim() || `Jugador ${i + 1}`); guardar(); };

  const nosotros = () => {
    const pin = leer(CLAVE_PIN, null);
    const conRuleta = location.pathname.endsWith("/juegos/") || location.pathname.endsWith("/juegos/index.html");
    vista.innerHTML = camposNombres() + `
      <section class="bloque"><h2>PIN de entrada</h2>${pin
        ? "<p>Activado. Es el mismo PIN que protege el modo picante de la Ruleta de Citas.</p>"
        : '<p>Pide 4 cifras al abrir la app. Es un candado sencillo contra miradas curiosas, no un cifrado.</p><form id="crearPin"><input id="pin" inputmode="numeric" type="password" autocomplete="off" pattern="[0-9]{4}" maxlength="4" required aria-label="PIN nuevo de 4 cifras" placeholder="••••"><button class="btn">Activar PIN</button></form>'}</section>
      <section class="bloque"><h2>Antes de empezar</h2><p>Decid cada uno un límite y una palabra para parar. Los juegos con manos atadas, ojos vendados u hielo, siempre con cuidado. Y si alguien ha bebido de más, se deja para otra noche.</p></section>
      ${conRuleta ? '<section class="bloque"><a href="../">Volver a la Ruleta de Citas</a></section>' : ""}`;
    vista.querySelectorAll(".campos input").forEach((c) => (c.onchange = () => { leerNombres(vista); avisar("Nombres guardados"); }));
    if (!pin) $("#crearPin").onsubmit = (e) => { e.preventDefault(); escribir(CLAVE_PIN, huella($("#pin").value)); abierto(); avisar("PIN activado"); nosotros(); };
  };

  // Misma huella que usa la ruleta (../script.js), para compartir el PIN
  const huella = (pin) => {
    let h = 2166136261;
    for (const c of "ruleta-citas·" + pin) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  };
  const abierto = () => { try { sessionStorage.setItem("nocheDeDos.abierto", "1"); } catch { /* da igual */ } };
  const estaAbierto = () => { try { return sessionStorage.getItem("nocheDeDos.abierto") === "1"; } catch { return false; } };

  const comprobarPuerta = () => {
    const pin = leer(CLAVE_PIN, null);
    if (pin && !estaAbierto()) {
      puerta.innerHTML = `${ARTE.copa}<h2 id="puertaTitulo">Noche de Dos</h2><p>Escribe vuestro PIN para entrar.</p><form><input id="pin" inputmode="numeric" type="password" autocomplete="off" maxlength="4" aria-label="PIN de 4 cifras"></form><p id="error" role="alert"></p><p>¿Lo habéis olvidado? Se cambia desde el modo picante de la <a href="../">Ruleta de Citas</a>.</p>`;
      const c = $("#pin", puerta);
      const probar = () => {
        if (huella(c.value) === pin) { abierto(); puerta.close(); comprobarPuerta(); }
        else { $("#error").textContent = "Ese no es. Prueba otra vez."; c.value = ""; vibrar([60, 40, 60]); }
      };
      c.oninput = () => { if (c.value.length === 4) probar(); };
      $("form", puerta).onsubmit = (e) => { e.preventDefault(); probar(); };
      puerta.showModal();
    } else if (!E.mayor) {
      puerta.innerHTML = `${ARTE.copa}<h2 id="puertaTitulo">Noche de Dos</h2><p>Servid las copas. Ocho juegos para parejas adultas, por turnos y con un solo móvil.</p><form>${camposNombres()}<button class="btn">Somos mayores de 18, empezar</button></form>`;
      $("form", puerta).onsubmit = (e) => { e.preventDefault(); leerNombres(puerta); E.mayor = true; guardar(); puerta.close(); pintar(); };
      puerta.showModal();
    }
  };
  puerta.addEventListener("cancel", (e) => e.preventDefault());
  puerta.addEventListener("close", () => { if ((leer(CLAVE_PIN, null) && !estaAbierto()) || !E.mayor) comprobarPuerta(); });

  // ---------- Navegación ----------
  const VISTAS = { inicio, copa, desafios, ruleta, verdad, rol, posiciones, sabores, diana, favoritos, nosotros };
  const TITULOS = { inicio: "Noche de Dos", favoritos: "Favoritos", nosotros: "Nosotros" };
  const actual = () => { const h = location.hash.slice(1); return Object.hasOwn(VISTAS, h) ? h : "inicio"; };
  const pintar = () => {
    parar();
    const v = actual(), juego = JUEGOS[v];
    barra.innerHTML = (juego ? `<a class="redondo" href="#inicio" aria-label="Volver a los juegos">${icono("atras")}</a>` : "") + `<h1>${juego ? juego.n : TITULOS[v]}</h1>`;
    $("#menu").hidden = !!juego;
    document.querySelectorAll("#menu a").forEach((a) => a.hash === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    VISTAS[v]();
  };
  addEventListener("hashchange", () => { pintar(); scrollTo(0, 0); vista.focus({ preventScroll: true }); });

  vista.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.nivel) { E.nivel = +b.dataset.nivel; guardar(); pintar(); $(`[data-nivel="${E.nivel}"]`)?.focus({ preventScroll: true }); }
    else if (b.dataset.reloj) arrancarReloj(b);
    else if (b.dataset.fav) {
      const i = E.favs.findIndex((f) => f.t === b.dataset.texto);
      if (i < 0) E.favs.unshift({ g: b.dataset.fav, t: b.dataset.texto }); else E.favs.splice(i, 1);
      guardar(); b.setAttribute("aria-pressed", i < 0); avisar(i < 0 ? "Guardado en favoritos" : "Quitado de favoritos");
    }
  });

  pintar();
  comprobarPuerta();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && location.pathname.includes("/juegos/"))
    navigator.serviceWorker.register("../sw.js").catch(() => {});
})();
