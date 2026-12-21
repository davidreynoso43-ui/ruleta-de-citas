/* Dibujos SVG de la app. Todos originales. */
const ICONO = {
  labios: '<path d="M2 12c4-1 6-5 8-5 1 0 1.5 1 2 1s1-1 2-1c2 0 4 4 8 5-3 4-6 6-10 6s-7-2-10-6zM2 12c5 .6 15 .6 20 0"/>',
  copa: '<path d="M7 3h10c1 6-1 10-5 10S6 9 7 3zM12 13v7M8 21h8M6.8 7h10.4"/>',
  vela: '<path d="M8 11h8v10H8zM12 11V9M12 2.500c2 2.3 2.4 3.2 2.4 4.300a2.4 2.4 0 0 1-4.8 0c0-1.1.7-2.1 2.4-4.300z"/>',
  lazo: '<path d="M12 10C8 4 3 5 3 9s5 5 9 1zM12 10c4-6 9-5 9-1s-5 5-9 1zM11 11l-4 9M13 11l4 9"/>',
  hielo: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.5 8-4.500M12 12v9"/>',
  nota: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',
  antifaz: '<path d="M2 8c4-1.5 7-1 10 0 3-1 6-1.5 10 0 0 6-3 9-6 9-2 0-3-2-4-2s-2 2-4 2c-3 0-6-3-6-9zM6 11.500c1.5-1 3-.5 3.5.8M18 11.500c-1.5-1-3-.5-3.5.8"/>',
  estrella: '<path d="M12 3l2.2 6.800L21 12l-6.8 2.200L12 21l-2.2-6.800L3 12l6.8-2.200z"/>',
  luna: '<path d="M20 14.500A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.500z"/>',
  loto: '<path d="M12 5c3 4 3 10 0 14-3-4-3-10 0-14zM12 19c-6 0-9-4-9.5-9 4 0 7 2 7.5 4M12 19c6 0 9-4 9.5-9-4 0-7 2-7.5 4"/>',
  ancla: '<path d="M12 7v14M8 11h8M4 14c0 4 4 7 8 7s8-3 8-7M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
  corona: '<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z"/>',
  llama: '<path d="M12 21.500c4 0 7-2.7 7-6.8 0-3.7-2.6-6.2-4.3-8.2-.4 2-1.4 3.2-2.7 3.900C12 7.4 10.5 4.3 8 2.500c.3 3.6-3 6.3-3 11.2 0 4.8 3 7.8 7 7.800z"/>',
  corazon: '<path d="M12 20s-7.5-4.6-9.2-9.400C1.6 7 3.8 4 7 4c2 0 3.6 1.1 5 3 1.4-1.900 3-3 5-3 3.2 0 5.4 3 4.2 6.600C19.5 15.4 12 20 12 20z"/>',
  atras: '<path d="M15 5l-7 7 7 7"/>',
  cerrar: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const icono = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONO[n]}</svg>`;

const PALO = {
  c: "M0-7C-6-17-20-13-18-1-16 7-7 12 0 19 7 12 16 7 18-1 20-13 6-17 0-7z",
  p: "M0-19C7-11 18-6 18 3c0 9-11 11-16 5 0 5 2 8 5 11H-7c3-3 5-6 5-11-5 6-16 4-16-5 0-9 11-14 18-22z",
  t: "M-3 4c-4 7-17 5-17-4 0-7 6-10 11-8-4-6 0-12 9-12s13 6 9 12c5-2 11 1 11 8 0 9-13 11-17 4 0 6 2 10 5 13H-8c3-3 5-7 5-13z",
  d: "M0-20C4-10 9-4 16 0 9 4 4 10 0 20-4 10-9 4-16 0-9-4-4-10 0-20z"
};
const palo = (p) => `<svg class="palo" viewBox="-24 -24 48 48" aria-hidden="true"><path d="${PALO[p]}"/></svg>`;

/* Ruleta: 8 sectores; el primero queda centrado arriba */
const ruletaSVG = () => {
  const pt = (g, r) => { const a = (g - 90) * Math.PI / 180; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; };
  const s = DATOS.ruleta.map((x, i) => {
    const g = i * 45;
    return `<path d="M0 0L${pt(g - 22.5, 90)}A90 90 0 0 1 ${pt(g + 22.5, 90)}z" fill="${i % 2 ? "#f0c4c8" : i % 4 ? "#c21f4e" : "#8e1540"}"/>
      <g transform="rotate(${g}) translate(-13 -82) scale(1.080)" class="${i % 2 ? "osc" : "cla"}">${ICONO[x.i]}</g>`;
  }).join("");
  return `<svg viewBox="-100 -100 200 200" class="rueda" aria-hidden="true"><circle r="99" fill="#d79a6b"/><circle r="93" fill="#3a0b20"/>${s}
    <circle r="33" fill="#d79a6b"/><circle r="30" fill="#4a0d28"/></svg>`;
};

const CORAZON = "M0 88C-36 58-88 30-92-20-95-62-48-88-14-62-8-57-3-51 0-44 3-51 8-57 14-62 48-88 95-62 92-20 88 30 36 58 0 88z";
const ANILLOS = [0.24, 0.48, 0.73, 1]; // tamaño de cada anillo, del centro hacia fuera
const dianaSVG = (extra = "") => `<svg viewBox="-110 -110 220 220" class="dianasvg" aria-hidden="true">
  <path d="${CORAZON}" transform="translate(5 8)" fill="#1c0410"/>
  ${[["#b3173f", 3], ["#f7dcd6", 2], ["#6a0f33", 1], ["#ff4d74", 0]].map(([c, k]) => `<path d="${CORAZON}" transform="scale(${ANILLOS[k]})" fill="${c}"/>`).join("")}${extra}</svg>`;

const ARTE = {
  copa: `<svg viewBox="0 0 200 170"><defs><linearGradient id="gv" x2="0" y2="1"><stop stop-color="#e2385f"/><stop offset="1" stop-color="#7c0c30"/></linearGradient></defs>
    <circle cx="112" cy="74" r="72" fill="#ffb27a" opacity=".13"/><circle cx="112" cy="74" r="48" fill="#ffb27a" opacity=".13"/>
    ${[[62, 88, -12], [142, 82, 12]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">
      <path d="M-28-62h56c8 40-4 66-28 66s-36-26-28-66z" fill="#ffe3dc" opacity=".22"/>
      <path d="M-30.5-32c18-7 36 7 61 0 0 22-11 36-30.5 36s-30.5-14-30.5-36z" fill="url(#gv)"/>
      <path d="M-28-62h56c8 40-4 66-28 66s-36-26-28-66zM0 4v56M-20 62h40" fill="none" stroke="#ffe3dc" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-20-52c-3 16-2 27 2 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`).join("")}
    <path d="M102 6v14M84 12l6 11M120 12l-6 11" stroke="#ffd9a0" stroke-width="4" stroke-linecap="round"/></svg>`,
  desafios: `<svg viewBox="0 0 200 160">${[["d", 48, -24], ["t", 100, 0], ["c", 152, 24]].map(([p, x, r]) => `<g transform="translate(${x} ${84 + Math.abs(r) / 2}) rotate(${r})"><rect x="-37" y="-55" width="74" height="110" rx="9" fill="#5e0d30"/><rect x="-37" y="-58" width="74" height="110" rx="9" fill="#b81d4b"/><rect x="-31" y="-52" width="62" height="98" rx="5" fill="none" stroke="#ffd5cf" stroke-width="2"/><path d="${PALO[p]}" transform="translate(0 -3)" fill="#ffd5cf"/></g>`).join("")}</svg>`,
  verdad: `<svg viewBox="0 0 150 140"><g transform="rotate(-10 50 70)"><path d="M32 14h32l-6 72H38z" fill="#9a5bd6"/><path d="M56 14h8l-6 72h-7z" fill="#6f35ab"/><circle cx="48" cy="112" r="15" fill="#9a5bd6"/></g><g transform="rotate(9 108 74)" fill="none" stroke-width="22"><path d="M80 48c2-36 56-32 54 2-1 20-25 18-26 42" stroke="#b01e56"/><path d="M78 46c2-36 56-32 54 2-1 20-25 18-26 42" stroke="#ff6f9c"/><circle cx="106" cy="118" r="14" fill="#ff6f9c" stroke="none"/></g></svg>`,
  rol: `<svg viewBox="0 0 150 140"><g transform="rotate(7 75 80)"><rect x="22" y="48" width="108" height="78" rx="7" fill="#1a0912"/><rect x="22" y="48" width="108" height="7" fill="#f4dcd6"/><path d="M34 74h84M34 92h52M34 109h66" stroke="#8d5468" stroke-width="3" stroke-linecap="round"/><path d="M106 88c-5-8-17-3-14 6 2 5 8 8 14 13 6-5 12-8 14-13 3-9-9-14-14-6z" fill="#ff4d74"/><g transform="rotate(-13 22 46)"><rect x="22" y="24" width="108" height="20" rx="4" fill="#1a0912"/><path d="M34 24h16l-10 20H24zM66 24h16L72 44H56zM98 24h16l-10 20H88z" fill="#f4dcd6"/></g></g></svg>`,
  posiciones: `<svg viewBox="0 0 150 140"><g transform="rotate(12 104 60)"><rect x="76" y="16" width="58" height="84" rx="7" fill="#5b1650"/><rect x="81" y="21" width="48" height="74" rx="4" fill="none" stroke="#e7a6c9" stroke-width="1.5"/></g><g transform="rotate(-9 62 78)"><rect x="22" y="28" width="78" height="104" rx="8" fill="#e9c3a0"/><rect x="28" y="34" width="66" height="92" rx="5" fill="#8f1a48"/><path d="M34 104l20-12-16-4 34-14-28-2 40-14-30-2 32-12" fill="none" stroke="#f7dcd6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g><text x="106" y="66" font-family="Poppins,sans-serif" font-weight="700" font-size="34" text-anchor="middle" fill="#ffd5e6" transform="rotate(12 106 60)">?</text></svg>`,
  sabores: `<svg viewBox="0 0 150 140"><path d="M62 38C34 34 18 56 28 84c7 20 24 38 38 44 16-6 33-24 40-44 9-28-12-50-44-46z" fill="#e02b4b"/><path d="M106 84c9-28-12-50-36-46 22 10 26 56-4 90 16-6 33-24 40-44z" fill="#a51237"/><path d="M27 82c12 7 21-4 32 2s20 5 30-1 13-2 17 2c-7 19-24 37-40 43-14-6-31-24-39-46z" fill="#4a1c14"/><path d="M34 92c3 9 8 16 14 22" stroke="#93503d" stroke-width="4" stroke-linecap="round" fill="none"/><g fill="#ffd9a0"><circle cx="44" cy="58" r="2.5"/><circle cx="60" cy="66" r="2.5"/><circle cx="76" cy="56" r="2.5"/><circle cx="90" cy="68" r="2.5"/></g><path d="M66 40c-14 6-26 2-32-6 10-6 20-6 28-2-2-10 2-18 8-24 6 8 7 16 4 24 9-5 20-3 28 4-8 7-22 9-36 4z" fill="#4e9a54"/><g fill="none" stroke="#6a8f45" stroke-width="3"><path d="M118 88c0-20 6-34 18-46"/></g><circle cx="118" cy="102" r="17" fill="#9c0f36"/><path d="M109 96c2-5 5-7 9-7" stroke="#ff9db4" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
  diana: `<svg viewBox="0 0 150 140"><g transform="translate(70 72) scale(.68)">${dianaSVG().replace(/<svg[^>]*>|<\/svg>/g, "")}</g><path d="M70 66l58 44" stroke="#d79a6b" stroke-width="5" stroke-linecap="round"/><path d="M118 96l10-2 14 11-11 2zM114 102l1 10 14 11-1-12z" fill="#9a5bd6"/></svg>`,
  ruleta: null
};
ARTE.ruleta = `<svg viewBox="0 0 150 140">${ruletaSVG().replace('class="rueda"', 'x="10" y="8" width="130" height="130" class="rueda"')}<path d="M75 22L62 2h26z" fill="#ffd9a0"/></svg>`;
