/* Los retos de Marian — retos de escritura con su gatita. Todo corre en el navegador; el progreso se guarda en este dispositivo. */
(() => {
'use strict';

/* ---------------- icons (Lucide, ISC) ---------------- */
const ICONS = {
  star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  vol:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  mute:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  gift:'<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  del:'<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  again:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  pen:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  eraser:'<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  calc:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  shuffle:'<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------------- state ---------------- */
const KEY = 'marian-retos-v1';
const DEFAULT = {
  points: 0, earned: 0, rounds: 0,
  levels: { trazo: 1, silabas: 1, falta: 1, dictado: 1, oraciones: 1, punt: 1, sumas: 1, valor: 1, ingles: 1, lectura: 1 },
  lect: {}, lstats: {}, lectLast: [], notas: {}, diario: [], stats: {}, hist: [], savedAt: 0,
  vales: [], cuaderno: { idx: 0, hechos: [] },
  settings: { ratePts: 100, rateRobux: 80, pin: '2626', cuadernoPts: 30, gatita: 'Stella Panque', parade: true, sound: true, voice: true, tts: true, palabras: '' },
};
let S;
try {
  S = Object.assign(structuredClone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || '{}'));
  S.settings = Object.assign({}, DEFAULT.settings, S.settings);
  S.levels = Object.assign({}, DEFAULT.levels, S.levels);
  S.cuaderno = Object.assign({}, DEFAULT.cuaderno, S.cuaderno);
  for (const k of ['lect', 'lstats', 'lectLast', 'notas', 'diario', 'stats', 'hist']) if (!S[k] || typeof S[k] !== 'object') S[k] = structuredClone(DEFAULT[k]);
} catch { S = structuredClone(DEFAULT); }
const save = () => { S.savedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} try { schedulePush(); } catch {} };
if (S.settings.gatita === 'Mishi') { S.settings.gatita = 'Stella Panque'; save(); }
// Reinicio de progreso pedido por los papás: subir este número borra puntos, niveles y vales (no la configuración).
const RESET_VERSION = 1;
if (S.resetV !== RESET_VERSION) { const keep = S.settings; S = structuredClone(DEFAULT); S.settings = keep; S.resetV = RESET_VERSION; save(); }

const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => n.toLocaleString('es-MX');
// Quita acentos pero respeta la ñ.
const plain = s => String(s ?? '').toLowerCase().replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');
const G = () => S.settings.gatita || 'Stella Panque';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- panel en vivo para papás (Netlify Functions) ---------------- */
const LIVE = /^https?:$/.test(location.protocol) && !/claude|localhost|127\.0\.0\.1/.test(location.hostname);
function track(t, data = {}) {
  if (!LIVE) return;
  const body = JSON.stringify({ t, vista: document.body.dataset.view, puntos: S.points, ...data });
  try {
    if (t === 'salir' && navigator.sendBeacon) navigator.sendBeacon('/api/evento', new Blob([body], { type: 'application/json' }));
    else fetch('/api/evento', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true }).catch(() => {});
  } catch {}
}
async function syncPagados() {
  if (!LIVE) return;
  try {
    const paid = await (await fetch('/api/pagados', { cache: 'no-store' })).json();
    let changed = false;
    for (const v of S.vales) if (!v.paid && paid.includes(v.code)) { v.paid = true; changed = true; }
    if (changed) { save(); if (document.body.dataset.view === 'robux') viewRobux(); }
  } catch {}
}
setInterval(() => { if (!document.hidden) track('pulso'); }, 20000);
document.addEventListener('visibilitychange', () => { track(document.hidden ? 'salir' : 'pulso'); if (document.hidden && LIVE && S.savedAt) { try { navigator.sendBeacon('/api/progreso', new Blob([JSON.stringify({ estado: S })], { type: 'application/json' })); } catch {} } });

/* ---------------- sound (synthesized, no files) ---------------- */
let ac;
const actx = () => (ac ||= new (window.AudioContext || window.webkitAudioContext)());
function tone(f, t0, dur, type = 'sine', vol = .18, slide) {
  const c = actx(), o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, c.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + t0 + .012);
  g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + dur);
  o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + .05);
}
const SFX = {
  tap: () => tone(1046, 0, .05, 'triangle', .06),
  pop: () => tone(660, 0, .09, 'sine', .14, 990),
  win: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, .08 + i * .075, .28, 'triangle', .15)),
  oops: () => { tone(392, 0, .16, 'sine', .13, 349); tone(330, .14, .26, 'sine', .13, 294); },
  meow: () => { tone(620, 0, .32, 'triangle', .1, 880); tone(880, .3, .28, 'triangle', .08, 560); },
  fanfare: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, i === 5 ? .6 : .18, 'triangle', .1)),
  coins: () => [1319, 1568, 2093, 1568, 2093, 2637].forEach((f, i) => tone(f, i * .07, .2, 'triangle', .1)),
};
const sfx = n => { if (!S.settings.sound) return; try { SFX[n](); } catch {} };

/* ---------------- voz: grabaciones de papá con la voz del navegador como respaldo ---------------- */
const VOICE = {
  bienvenida: ['¡Hola, Marian! Soy {G}. ¿Escribimos juntas?'],
  empezar: ['¡Vamos! Tú puedes, Marian.'],
  correcto: ['¡Muy bien!', '¡Excelente, Marian!', '¡Miau, qué bonito!', '¡Lo hiciste perfecto!'],
  intenta: ['¡Casi! Inténtalo otra vez.', 'No pasa nada, vamos de nuevo.', 'Mira la pista y prueba otra vez.'],
  solucion: ['Mira cómo se escribe. La próxima te sale.'],
  racha: ['¡Tres seguidas! Estás en racha.'],
  ronda: ['¡Terminaste! Lo hiciste increíble.'],
  perfecta: ['¡Ronda perfecta! {G} está muy orgullosa de ti.'],
  nivel: ['¡Subiste de nivel!'],
  canje: ['¡Canjeaste Robux! Enséñale el vale a tus papás.'],
  cuaderno: ['¡Qué bonita letra! Ganaste puntos.'],
};
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); } catch {} };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const FEMALE = /paulina|m[oó]nica|sabina|dalia|helena|laura|elvira|lupe|marisol|female|mujer|google español/i;
const bestVoice = () => voices.find(v => v.lang === 'es-MX' && FEMALE.test(v.name)) || voices.find(v => v.lang === 'es-MX') || voices.find(v => FEMALE.test(v.name)) || voices[0];
function speak(text, { rate = 1, pitch = 1.2 } = {}) {
  if (!('speechSynthesis' in window)) return false;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-MX'; u.rate = rate; u.pitch = pitch;
    const v = bestVoice(); if (v) u.voice = v;
    speechSynthesis.speak(u);
    return u;
  } catch { return false; }
}
const missing = new Set();
let current;
function say(key) {
  if (!S.settings.voice) return;
  const lines = VOICE[key]; const i = rnd(0, lines.length - 1);
  const file = `assets/voz/${key}${lines.length > 1 ? '-' + (i + 1) : ''}.mp3`;
  const tts = () => { if (S.settings.tts) speak(lines[i].replace('{G}', G()), { pitch: 1.3 }); };
  if (missing.has(file) || !LIVE) { if (!LIVE) missing.add(file); return tts(); }
  try { current?.pause(); } catch {}
  current = new Audio(file);
  current.addEventListener('error', () => { missing.add(file); tts(); }, { once: true });
  current.play().catch(() => {});
}
// Las palabras del dictado siempre se leen (son el ejercicio).
function sayWord(w, slow) { try { current?.pause(); } catch {} return speak(w, { rate: slow ? .62 : .82, pitch: 1.15 }); }

/* ---------------- la gatita ---------------- */
function kittySVG() {
  return `<svg viewBox="0 0 200 224" role="img" aria-label="${esc(G())}, la gatita">
  <g class="k-tail"><path d="M146 196c26-6 40-30 32-58-4-14-16-20-22-14" fill="none" stroke="#8a8580" stroke-width="15" stroke-linecap="round"/><path d="M160 132c-4-6-10-7-8-2" fill="none" stroke="#4a4542" stroke-width="15" stroke-linecap="round"/></g>
  <g class="k-body">
    <ellipse cx="100" cy="168" rx="54" ry="50" fill="#f3efe9"/>
    <path d="M58 160q8-4 12 4M142 160q-8-4-12 4" stroke="#4a4542" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="100" cy="176" rx="30" ry="36" fill="#ffffff"/>
    <ellipse cx="80" cy="212" rx="17" ry="11" fill="#ffffff"/><ellipse cx="120" cy="212" rx="17" ry="11" fill="#ffffff"/>
    <path d="M75 214v4M85 214v4M115 214v4M125 214v4" stroke="#d6cfc8" stroke-width="2" stroke-linecap="round"/>
    
  </g>
  <g class="k-head">
    <g class="k-earL"><path d="M50 74 56 22l38 28z" fill="#f3efe9"/><path d="M58 64l3-30 21 17z" fill="#ffa3bf"/></g>
    <g class="k-earR"><path d="M150 74l-6-52-38 28z" fill="#f3efe9"/><path d="M142 64l-3-30-21 17z" fill="#ffa3bf"/></g>
    <ellipse cx="100" cy="94" rx="60" ry="52" fill="#f3efe9"/>
    <path d="M90 46q4 10 0 18M100 44v20M110 46q-4 10 0 18" stroke="#4a4542" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="100" cy="114" rx="26" ry="17" fill="#ffffff"/>
    <g class="k-eyes">
      <g class="open"><ellipse cx="78" cy="92" rx="10" ry="12" fill="#0b1020"/><ellipse cx="122" cy="92" rx="10" ry="12" fill="#0b1020"/><ellipse cx="78" cy="93" rx="8" ry="10" fill="#3d72c5"/><ellipse cx="122" cy="93" rx="8" ry="10" fill="#3d72c5"/><ellipse cx="78" cy="94" rx="2.6" ry="6" fill="#05060c"/><ellipse cx="122" cy="94" rx="2.6" ry="6" fill="#05060c"/><circle cx="81" cy="88" r="3.5" fill="#fff"/><circle cx="125" cy="88" r="3.5" fill="#fff"/><circle cx="75" cy="96" r="1.6" fill="#fff"/><circle cx="119" cy="96" r="1.6" fill="#fff"/></g>
      <g class="smile"><path d="M69 95q9-11 18 0M113 95q9-11 18 0" stroke="#3b2340" stroke-width="4.5" stroke-linecap="round" fill="none"/></g>
    </g>
    <ellipse cx="64" cy="110" rx="9" ry="5.5" fill="#ff8fb4" opacity=".7"/><ellipse cx="136" cy="110" rx="9" ry="5.5" fill="#ff8fb4" opacity=".7"/>
    <path d="M94 104h12l-6 7z" fill="#f2709c" stroke="#f2709c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M100 111q-5 7-11 3M100 111q5 7 11 3" stroke="#3b2340" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <path d="M70 112 40 106M70 118l-30 4M130 112l30-6M130 118l30 4" stroke="#c9c2bb" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g transform="translate(122 46) rotate(18)"><path d="M0 0-22-12v24z" fill="#ff2a6b"/><path d="M0 0 22-12v24z" fill="#ff2a6b"/><circle r="6" fill="#c2104a"/></g>
  <g class="k-hearts"><path d="M162 40c-4-6-14-2-10 6l10 9 10-9c4-8-6-12-10-6z" fill="#ff6f9f"/><path d="M34 52c-3-4-10-1-7 4l7 6 7-6c3-5-4-8-7-4z" fill="#c4a5ff"/></g>
</svg>`;
}
function kittyHTML() { return kittySVG(); }
function paintKitties() { document.querySelectorAll('.kitty:not(.has3d)').forEach(k => { k.innerHTML = kittyHTML(); }); }
// La gatita 3D (stella3d.js) se monta en el contenedor visible.
window.marianKittyTarget = () => document.body.dataset.view === 'home' ? $('#heroKitty') : $('#kitty');
const mount3d = () => { try { window.Stella3D?.mount(window.marianKittyTarget()); } catch {} };
function react(kind) {
  try { window.Stella3D?.react(kind); } catch {}
  if (reduced) return;
  document.querySelectorAll('.kitty').forEach(k => { k.classList.remove('happy', 'sad'); void k.offsetWidth; k.classList.add(kind); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove(kind), kind === 'sad' ? 1500 : 1400); });
}

/* ---------------- banco de palabras ---------------- */
// w: palabra · s: sílabas · e: dibujo · L: nivel
const W = [
  // nivel 1: dos sílabas sencillas
  ['gato', 'ga-to', '🐱', 1], ['casa', 'ca-sa', '🏠', 1], ['luna', 'lu-na', '🌙', 1], ['pato', 'pa-to', '🦆', 1], ['mano', 'ma-no', '✋', 1],
  ['vaca', 'va-ca', '🐮', 1], ['rana', 'ra-na', '🐸', 1], ['oso', 'o-so', '🐻', 1], ['pera', 'pe-ra', '🍐', 1], ['uva', 'u-va', '🍇', 1],
  ['piña', 'pi-ña', '🍍', 1], ['taza', 'ta-za', '☕', 1], ['nube', 'nu-be', '☁️', 1], ['bota', 'bo-ta', '👢', 1], ['moto', 'mo-to', '🏍️', 1],
  ['coco', 'co-co', '🥥', 1], ['dado', 'da-do', '🎲', 1], ['rosa', 'ro-sa', '🌹', 1], ['foco', 'fo-co', '💡', 1], ['mono', 'mo-no', '🐒', 1],
  ['papa', 'pa-pa', '🥔', 1], ['sopa', 'so-pa', '🍲', 1], ['lupa', 'lu-pa', '🔍', 1], ['foca', 'fo-ca', '🦭', 1], ['mesa', 'me-sa', '🍽️', 1],
  // nivel 2: tres sílabas y sílabas cerradas
  ['paloma', 'pa-lo-ma', '🕊️', 2], ['tomate', 'to-ma-te', '🍅', 2], ['conejo', 'co-ne-jo', '🐰', 2], ['camisa', 'ca-mi-sa', '👕', 2],
  ['pelota', 'pe-lo-ta', '⚽', 2], ['zapato', 'za-pa-to', '👟', 2], ['gatito', 'ga-ti-to', '🐱', 2], ['manzana', 'man-za-na', '🍎', 2],
  ['tortuga', 'tor-tu-ga', '🐢', 2], ['caracol', 'ca-ra-col', '🐌', 2], ['helado', 'he-la-do', '🍦', 2], ['cereza', 'ce-re-za', '🍒', 2],
  ['corona', 'co-ro-na', '👑', 2], ['regalo', 're-ga-lo', '🎁', 2], ['ratón', 'ra-tón', '🐭', 2], ['limón', 'li-món', '🍋', 2],
  ['jirafa', 'ji-ra-fa', '🦒', 2], ['sandía', 'san-dí-a', '🍉', 2], ['camello', 'ca-me-llo', '🐫', 2], ['mariposa', 'ma-ri-po-sa', '🦋', 2],
  ['pescado', 'pes-ca-do', '🐟', 2], ['vestido', 'ves-ti-do', '👗', 2], ['muñeca', 'mu-ñe-ca', '🧸', 2], ['cohete', 'co-he-te', '🚀', 2],
  // nivel 3: trabadas, ll, qu, ch, rr, gu, h
  ['flor', 'flor', '🌸', 3], ['globo', 'glo-bo', '🎈', 3], ['fresa', 'fre-sa', '🍓', 3], ['plato', 'pla-to', '🍽️', 3], ['tren', 'tren', '🚂', 3],
  ['libro', 'li-bro', '📖', 3], ['queso', 'que-so', '🧀', 3], ['chocolate', 'cho-co-la-te', '🍫', 3], ['llave', 'lla-ve', '🔑', 3],
  ['guitarra', 'gui-ta-rra', '🎸', 3], ['perro', 'pe-rro', '🐶', 3], ['estrella', 'es-tre-lla', '⭐', 3], ['cebra', 'ce-bra', '🦓', 3],
  ['pluma', 'plu-ma', '🪶', 3], ['princesa', 'prin-ce-sa', '👸', 3], ['gusano', 'gu-sa-no', '🐛', 3], ['hormiga', 'hor-mi-ga', '🐜', 3],
  ['huevo', 'hue-vo', '🥚', 3], ['galleta', 'ga-lle-ta', '🍪', 3], ['ballena', 'ba-lle-na', '🐳', 3], ['brocha', 'bro-cha', '🖌️', 3],
  ['blusa', 'blu-sa', '👚', 3], ['tigre', 'ti-gre', '🐯', 3], ['quince', 'quin-ce', '1️⃣5️⃣', 3], ['arcoíris', 'ar-co-í-ris', '🌈', 3],
].map(([w, s, e, L]) => ({ w, s: s.split('-'), e, L }));
const wordsAt = L => W.filter(x => x.L === L);
const teacherWords = () => String(S.settings.palabras || '').split(/[\n,]+/).map(x => x.trim()).filter(x => x && x.length <= 24);

const FRASES = {
  1: [['{G} come pescado.', '🐟'], ['El sol brilla.', '☀️'], ['Yo amo a mamá.', '❤️'], ['La luna sale.', '🌙'], ['Mi papá canta.', '🎤'],
      ['El pato nada.', '🦆'], ['Yo tomo leche.', '🥛'], ['La flor es rosa.', '🌸'], ['Me gusta pintar.', '🎨'], ['El perro ladra.', '🐶'], ['Mi gata es bonita.', '🐱']],
  2: [['La niña lee un libro.', '📖'], ['{G} toma su leche.', '🥛'], ['El sol sale muy temprano.', '🌅'], ['Me gusta comer fresas rojas.', '🍓'],
      ['Mi mamá hace ricos pasteles.', '🎂'], ['Las mariposas vuelan alto.', '🦋'], ['Yo juego con mi gatita.', '🧶'], ['El conejo come una zanahoria.', '🥕'],
      ['Hoy voy a la escuela.', '🏫'], ['La ballena vive en el mar.', '🐳']],
  3: [['{G} juega con una bola de estambre.', '🧶'], ['Los domingos visito a mis abuelitos.', '👵'], ['En el parque hay muchos árboles verdes.', '🌳'],
      ['Me gusta escribir con mi lápiz rosa.', '✏️'], ['La princesa vive en un castillo grande.', '🏰'], ['Mañana vamos a ir a la playa.', '🏖️'],
      ['Después de la escuela hago mi tarea.', '📚'], ['El arcoíris tiene muchos colores bonitos.', '🌈'], ['{G} tiene los ojos muy grandes.', '🐱'], ['Mi mejor amiga se llama Sofía.', '👭']],
};

const CUADERNO = [
  'Escribe tu nombre completo tres veces.',
  'Escribe cinco palabras que empiecen con la letra m.',
  'Copia con tu mejor letra: «Mi gatita {G} es muy bonita.»',
  'Escribe las vocales en mayúscula y en minúscula: A a, E e, I i, O o, U u.',
  'Escribe el nombre de tres animales.',
  'Escribe tres cosas que te gusta comer.',
  'Escribe una oración sobre {G}.',
  'Copia con tu mejor letra: «Yo quiero mucho a mi familia.»',
  'Escribe cuatro colores.',
  'Escribe cinco palabras que empiecen con la letra p.',
  'Copia con tu mejor letra: «El sol sale por la mañana.»',
  'Escribe los nombres de tus papás.',
  'Escribe cinco palabras que empiecen con la letra s.',
  'Escribe qué hiciste hoy, en una oración.',
  'Copia con tu mejor letra: «Me gusta ir a la escuela.»',
];
function cuadernoTasks() {
  const tw = teacherWords();
  const extra = tw.length ? [`Escribe en tu cuaderno las palabras de la maestra: ${tw.slice(0, 6).join(', ')}.`] : [];
  return [...extra, ...CUADERNO].map(t => t.replace('{G}', G()));
}

/* ---------------- silabeo (español) ---------------- */
const VOC = 'aeiouáéíóúü', INSEP = ['bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'kl', 'kr', 'pl', 'pr', 'tr', 'tl'];
function silabas(word) {
  const src = String(word).trim(); if (/\s/.test(src)) return src.split(/\s+/);
  const w = src.toLowerCase(), u = [];
  for (let i = 0; i < w.length;) {
    const two = w.slice(i, i + 2), nx = w[i + 2] || '';
    if (['ch', 'll', 'rr'].includes(two) || ((two === 'qu' || two === 'gu') && 'eiéí'.includes(nx))) { u.push([i, 2]); i += 2; } else { u.push([i, 1]); i++; }
  }
  const t = u.map(([i, n], k) => n === 1 && (VOC.includes(w[i]) || (w[i] === 'y' && k === u.length - 1 && k > 0 && VOC.includes(w[u[k - 1][0]]))) ? 'V' : 'C');
  const nuc = [];
  t.forEach((x, k) => {
    if (x !== 'V') return;
    const last = nuc[nuc.length - 1];
    const a = last && last[1] === k - 1 ? w[u[k - 1][0]] : null, b = w[u[k][0]];
    const fuerte = x => 'aeoáéó'.includes(x), tilde = x => 'íú'.includes(x);
    const hiato = a && ((fuerte(a) && fuerte(b)) || tilde(a) || tilde(b));
    if (a && !hiato) last[1] = k; else nuc.push([k, k]);
  });
  if (!nuc.length) return [src];
  const cuts = [];
  for (let k = 0; k < nuc.length - 1; k++) {
    const c0 = nuc[k][1] + 1, c1 = nuc[k + 1][0] - 1, n = c1 - c0 + 1;
    const pair = (a, b) => w.slice(u[a][0], u[a][0] + u[a][1]) + w.slice(u[b][0], u[b][0] + u[b][1]);
    let at;
    if (n <= 0) at = nuc[k + 1][0];
    else if (n === 1) at = c0;
    else if (n === 2) at = INSEP.includes(pair(c0, c0 + 1)) ? c0 : c0 + 1;
    else if (n === 3) at = INSEP.includes(pair(c0 + 1, c0 + 2)) ? c0 + 1 : c0 + 2;
    else at = c0 + 2;
    cuts.push(u[at][0]);
  }
  const out = []; let prev = 0;
  for (const c of cuts) { out.push(src.slice(prev, c)); prev = c; }
  out.push(src.slice(prev));
  return out.filter(Boolean);
}
const partsOf = text => W.find(x => x.w === String(text).toLowerCase())?.s || silabas(text);

/* ---------------- 3D Teardown ---------------- */
function tdHTML(text, parts, join = '') {
  parts = parts || partsOf(text); let i = 0;
  return `<span class="td" role="img" tabindex="0" aria-label="${esc(text)}: ${esc(parts.join(' - '))}" data-td="${esc(parts.join('|'))}" data-join="${join}">${parts.map(p => `<span class="td-syl">${[...p].map(ch => `<span class="td-ch" style="--i:${i++}">${esc(ch)}</span>`).join('')}</span>`).join('')}</span>`;
}
function runTD(el, speakIt, delay = 1400) {
  if (!el) return;
  el.classList.remove('run', 'split'); void el.offsetWidth;
  el.querySelectorAll('.td-ch').forEach(c => {
    c.style.setProperty('--tx', rnd(-90, 90) + 'px'); c.style.setProperty('--ty', rnd(-120, -24) + 'px'); c.style.setProperty('--tz', rnd(80, 280) + 'px');
    c.style.setProperty('--rx', rnd(-170, 170) + 'deg'); c.style.setProperty('--ry', rnd(-170, 170) + 'deg'); c.style.setProperty('--rz', rnd(-60, 60) + 'deg');
  });
  if (reduced) el.classList.add('split'); else { el.classList.add('run'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.add('split'), 520); }
  if (speakIt) speakParts(el, delay);
}
function speakParts(el, delay) {
  const parts = el.dataset.td.split('|'), join = el.dataset.join || '', syls = [...el.querySelectorAll('.td-syl')];
  let k = 0; clearTimeout(el._s);
  const step = () => {
    if (!el.isConnected) return;
    syls.forEach(x => x.classList.remove('say'));
    if (k >= parts.length) { el._s = setTimeout(() => el.isConnected && sayWord(parts.join(join)), 250); return; }
    void syls[k].offsetWidth; syls[k].classList.add('say');
    const u = speak(parts[k], { rate: .72, pitch: 1.15 }); k++;
    if (u) u.onend = () => { el._s = setTimeout(step, 140); }; else el._s = setTimeout(step, 650);
  };
  el._s = setTimeout(step, delay);
}
function showTD(x) {
  const box = $('#tdx'); if (!box || !x || x.noTD) return;
  const text = x.kind === 'oracion' || x.kind === 'trazo' ? x.text : x.word;
  const parts = x.kind === 'oracion' ? x.words : x.kind === 'silabas' ? x.parts : partsOf(text);
  box.innerHTML = `<div class="tdbox">${tdHTML(text, parts, x.kind === 'oracion' ? ' ' : '')}<small>${x.kind === 'oracion' ? 'Palabra por palabra' : 'Por sílabas'} · tócala para oírla</small></div>`;
  runTD(box.querySelector('.td'), true);
}

/* ---------------- temas ---------------- */
const TOPICS = {
  trazo: { grp: 'esc', name: 'Traza letras', desc: 'Sigue la letra con tu dedito, sin salirte.', face: 'Aa', cls: 't-rosa', n: 5 },
  silabas: { grp: 'esc', name: 'Arma palabras', desc: 'Junta las sílabas para formar la palabra.', face: 'ga·to', cls: 't-lila', n: 8 },
  falta: { grp: 'esc', name: '¿Qué letra falta?', desc: 'Encuentra la letra que se escapó.', face: 'g_to', cls: 't-durazno', n: 8 },
  dictado: { grp: 'esc', name: 'Dictado', desc: 'Escucha la palabra y escríbela.', face: '🔊 abc', cls: 't-menta', n: 8 },
  oraciones: { grp: 'esc', name: 'Oraciones', desc: 'Ordena las palabras para formar la oración.', face: 'Mi gata.', cls: 't-cielo', n: 6 },
  punt: { grp: 'lee', name: 'Puntuación', desc: 'Elige la oración con punto, coma, acento y mayúscula.', face: '¿.,!', cls: 't-lila', n: 8 },
  sumas: { grp: 'mat', name: 'Sumas y restas', desc: 'Suma y resta. ¡Usa tus dedos si quieres!', face: '7+5', cls: 't-rosa', n: 8 },
  valor: { grp: 'mat', name: 'Centenas, decenas y unidades', desc: 'Descubre cuánto vale cada número según su lugar.', face: 'C·D·U', cls: 't-durazno', n: 8 },
  ingles: { grp: 'ing', name: 'Juego de inglés', desc: 'Escucha la palabra y elige qué significa.', face: 'cat=gato', cls: 't-menta', n: 8 },
};
const LV_NAME = { 1: 'Nivel 1', 2: 'Nivel 2', 3: 'Nivel 3' };

/* ---------------- generadores ---------------- */
const VOWELS = ['a', 'e', 'i', 'o', 'u'];
const CONFUSE = { b: ['d', 'p', 'v'], d: ['b', 'p', 't'], p: ['b', 'q', 't'], m: ['n', 'ñ', 'p'], n: ['m', 'ñ', 'r'], ñ: ['n', 'm', 'll'], s: ['c', 'z', 'x'], c: ['s', 'k', 'z'], z: ['s', 'c', 'x'],
  v: ['b', 'f', 'd'], l: ['r', 'll', 't'], r: ['l', 'rr', 'd'], t: ['d', 'p', 'f'], g: ['j', 'q', 'c'], j: ['g', 'h', 'y'], f: ['v', 't', 'p'], ll: ['y', 'l', 'ch'], rr: ['r', 'l', 'd'],
  ch: ['ll', 'c', 's'], qu: ['c', 'k', 'gu'], gu: ['g', 'qu', 'j'], h: ['j', 'g', 'b'], y: ['ll', 'i', 'j'], x: ['s', 'z', 'c'], k: ['c', 'qu', 'g'] };
function letterUnits(w) { // separa en unidades: ll, rr, ch, qu, gu+e/i
  const out = []; const s = w;
  for (let i = 0; i < s.length;) {
    const two = s.slice(i, i + 2), nx = plain(s[i + 2] || '');
    if (['ll', 'rr', 'ch'].includes(two) || (two === 'qu') || (two === 'gu' && (nx === 'e' || nx === 'i'))) { out.push(two); i += 2; }
    else { out.push(s[i]); i++; }
  }
  return out;
}
function genFalta(L, custom) {
  const item = custom ? { w: custom.toLowerCase(), e: '✏️' } : pick(wordsAt(L));
  const u = letterUnits(item.w);
  let cand;
  if (custom) cand = u.map((x, i) => i).filter(i => /[a-zñáéíóú]/.test(u[i]));
  else if (L === 1) cand = u.map((x, i) => i).filter(i => VOWELS.includes(plain(u[i])));
  else if (L === 2) cand = u.map((x, i) => i).filter(i => u[i].length === 1 && !VOWELS.includes(plain(u[i])));
  else {
    cand = u.map((x, i) => i).filter(i => u[i].length === 2 || u[i] === 'h' || (/[rl]/.test(u[i]) && /[bcdfgpt]/.test(u[i - 1] || '')));
    if (!cand.length) cand = u.map((x, i) => i).filter(i => !VOWELS.includes(plain(u[i])));
  }
  if (!cand.length) cand = u.map((x, i) => i);
  const at = pick(cand), ans = u[at];
  const pool = VOWELS.includes(plain(ans)) ? VOWELS.filter(v => v !== plain(ans)) : (CONFUSE[ans] || ['m', 's', 't', 'l'].filter(x => x !== ans));
  const opts = shuffle([ans, ...shuffle(pool.slice()).slice(0, L === 1 ? 2 : 3)]);
  return { kind: 'falta', word: item.w, e: item.e, units: u, at, answer: ans, choices: opts, op: item.w.replace(ans, '_') };
}
function genSilabas(L) {
  const pool = wordsAt(L).filter(x => x.s.length > 1);
  const item = pick(pool);
  const others = shuffle(W.filter(x => x.w !== item.w).flatMap(x => x.s).filter(s => !item.s.includes(s)));
  const extra = [...new Set(others)].slice(0, L === 1 ? 1 : 2);
  return { kind: 'silabas', word: item.w, e: item.e, parts: item.s, tiles: shuffle([...item.s, ...extra]), op: item.w };
}
function genDictado(L, custom) {
  const item = custom ? { w: custom.toLowerCase(), e: '' } : pick(wordsAt(L));
  return { kind: 'dictado', word: item.w, e: L < 3 ? item.e : '', syl: item.s, op: item.w };
}
function genOracion(L) {
  const [f, e] = pick(FRASES[L]);
  const text = f.replace('{G}', G());
  const words = text.split(' ');
  let tiles; do { tiles = shuffle(words.map((w, i) => ({ w, i }))); } while (tiles.every((t, i) => t.i === i) && words.length > 1);
  return { kind: 'oracion', text, e, words, tiles, op: text };
}
const TRAZO = {
  1: ['a', 'e', 'i', 'o', 'u', 'm', 'p', 's', 'l', 't', 'n', 'd', 'c', 'r'],
  2: ['ma', 'me', 'mi', 'mo', 'mu', 'pa', 'pe', 'sa', 'la', 'ta', 'A', 'E', 'M', 'P', 'S', 'mamá', 'papá'],
};
function genTrazo(L, i, n) {
  if (i === n - 1) return { kind: 'trazo', text: 'Marian', op: 'Marian' };
  let text;
  if (L === 3) { const tw = teacherWords().filter(x => x.length <= 7); text = tw.length && Math.random() < .4 ? pick(tw) : pick(wordsAt(1).map(x => x.w).filter(w => w.length <= 4)); }
  else text = pick(TRAZO[L]);
  return { kind: 'trazo', text, op: text };
}
function buildRound(topic) {
  const L = S.levels[topic] || 1, n = TOPICS[topic].n, items = [], seen = new Set();
  const tw = teacherWords().filter(x => x.length <= 12);
  for (let i = 0, guard = 0; items.length < n && guard < 200; guard++) {
    let it;
    if (topic === 'trazo') it = genTrazo(L, items.length, n);
    else if (topic === 'silabas') it = genSilabas(L);
    else if (topic === 'falta') it = tw.length && Math.random() < .3 ? genFalta(L, pick(tw)) : genFalta(L);
    else if (topic === 'dictado') it = tw.length && Math.random() < .35 ? genDictado(L, pick(tw)) : genDictado(L);
    else if (topic === 'punt') it = genPunt(L);
    else if (topic === 'sumas') it = genSumas(L);
    else if (topic === 'valor') it = genValor(L);
    else if (topic === 'ingles') it = genIngles(L);
    else it = genOracion(L);
    if (seen.has(it.op) && guard < 150) continue;
    seen.add(it.op); items.push(it); i++;
  }
  return items;
}

/* ---------------- vistas ---------------- */
const main = $('#main'), note = $('#note'), homeEl = $('#home'), deskEl = $('#desk');
function show(view) {
  document.body.dataset.view = view;
  const home = view === 'home';
  homeEl.hidden = !home; deskEl.hidden = home;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  renderTools();
  if (!home) mount3d();
}
function setNote(html, lead) { note.innerHTML = `${lead ? `<span class="note__lead">${lead}</span>` : ''}${html}`; }
function renderTools() {
  $('#tools').innerHTML = `<span class="chip" aria-label="${S.points} puntos">${icon('star')}<span>${fmt(S.points)}</span> pts</span>
    <button class="iconbtn" data-act="robux" aria-label="Mis Robux">${icon('gift')}</button>
    <button class="iconbtn" data-act="sound" aria-label="${S.settings.sound ? 'Quitar sonido' : 'Poner sonido'}" aria-pressed="${S.settings.sound}">${icon(S.settings.sound ? 'vol' : 'mute')}</button>
    <button class="papasbtn" data-act="parent" aria-label="Zona de papás">${icon('lock')}<span>Papás</span></button>`;
}
function greeting() { const h = new Date().getHours(); return h < 12 ? '¡Buenos días' : h < 19 ? '¡Buenas tardes' : '¡Buenas noches'; }
function todayTask() { const t = cuadernoTasks(); return t[(S.cuaderno.idx % t.length + t.length) % t.length]; }
const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

function viewHome() {
  show('home');
  const { ratePts, rateRobux, cuadernoPts } = S.settings;
  const pct = Math.min(100, S.points / ratePts * 100), left = Math.max(0, ratePts - S.points);
  const hoy = S.cuaderno.hechos.filter(h => h.day === dayKey()).length;
  const card = k => { const t = TOPICS[k]; return `
    <button class="tcard ${t.cls}" data-topic="${k}">
      <span class="tcard__face" aria-hidden="true">${t.face}</span>
      <h3>${t.name}</h3><p>${t.desc}</p>
      <span class="tcard__lv" aria-label="${LV_NAME[S.levels[k]]}">${[1, 2, 3].map(n => `<i class="${n <= S.levels[k] ? 'on' : ''}"></i>`).join('')}&nbsp;${LV_NAME[S.levels[k]]}</span>
    </button>`; };
  const grupo = (g, h, sub) => `<div class="sec-h"><h2>${h}</h2><p>${sub}</p></div>
  <div class="cards">${Object.keys(TOPICS).filter(k => TOPICS[k].grp === g).map(card).join('')}</div>`;
  homeEl.innerHTML = `
  <div id="climaBox">${climaHTML()}</div>
  ${diccDiaHTML()}
  <section class="hero">
    <div class="hero__copy">
      <p class="hero__hi glass">${icon('heart')} ${greeting()}, Marian!</p>
      <h1 class="title3d" aria-label="Los retos de Marian"><span>Los retos</span><span>de <em>Marian</em></span></h1>
      <p class="hero__lead">Lee, escribe, suma y aprende inglés con <b>${esc(G())}</b>. Junta puntos para tus Robux.</p>
      <div class="wordcard glass" id="wordcard"></div>
      <div class="hero__cta"><button class="btn" data-topic="trazo">${icon('pen')} ¡A escribir!</button><button class="btn ghost" data-act="robux">${icon('gift')} Mis Robux</button></div>
      <div class="goalcard glass">
        <div class="goalcard__row"><b>${fmt(S.points)} pts</b><small>${left ? `Te faltan ${fmt(left)} para ${rateRobux} Robux` : `¡Ya puedes canjear ${rateRobux} Robux!`}</small></div>
        <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}" aria-label="Avance hacia los Robux"><span style="width:${pct}%"></span></div>
      </div>
    </div>
    <div class="hero__art"><div class="portal"></div><div class="ring"></div><div class="ring r2"></div><figure class="kitty" id="heroKitty">${kittyHTML()}</figure><p class="hero__bubble glass">¡Miau! Soy ${esc(G())}</p><p class="hero__hint">Gírala con tu dedo · tócala para que brinque</p></div>
  </section>

  ${grupo('esc', 'Escritura', 'Hasta 10 puntos por respuesta')}

  <div class="sec-h"><h2>Lectura</h2><p>Lee, entiende y gana puntos</p></div>
  <div class="cards">
    <button class="tcard t-rosa feat" data-act="lecturas"><span class="tcard__face" aria-hidden="true">📖</span><h3>Lecturas</h3><p>Lee un cuento y contesta 4 preguntas. Papá te lo lee si quieres.</p>
      <span class="tcard__lv">${[1, 2, 3, 4].map(n => `<i class="${n <= lectNivelMax() ? 'on' : ''}"></i>`).join('')}&nbsp;${LNIV[lectNivelMax()]}</span></button>
    <button class="tcard t-cielo" data-act="signos"><span class="tcard__face" aria-hidden="true">¿¡.,</span><h3>Signos</h3><p>Aprende el punto, la coma, los acentos y los signos.</p></button>
    ${card('punt')}
  </div>

  ${grupo('mat', 'Matemáticas', 'Sumas, restas y valor posicional')}

  <div class="sec-h"><h2>Inglés</h2><p>Palabras que ya conoces y nuevas</p></div>
  <div class="cards">
    <button class="tcard t-lila" data-act="dicc"><span class="tcard__face" aria-hidden="true">A–Z</span><h3>Diccionario</h3><p>${dictEntries().length} palabras en inglés. Tócalas para escucharlas.</p></button>
    ${card('ingles')}
  </div>

  <div class="sec-h"><h2>Reto de cuaderno</h2><p>${hoy ? `Hoy ya hiciste ${hoy}` : `Vale hasta ${cuadernoPts} puntos`}</p></div>
  <section class="cuad">
    <div class="cuad__ico">${icon('pen')}</div>
    <div><h3>Escribe en tu cuaderno</h3><p class="cuad__task">${esc(todayTask())}</p><p class="cuad__meta">Cuando termines, enséñaselo a papá o mamá para que te den tus estrellas.</p></div>
    <div class="cuad__act"><button class="btn" data-act="cuaderno">${icon('check')} ¡Ya lo escribí!</button><button class="btn ghost sm" data-act="otroReto">${icon('shuffle')} Otro reto</button></div>
  </section>

  <ul class="rules">
    <li>${icon('star')} A la primera: 10 puntos</li><li>${icon('again')} Al segundo intento: 6 puntos</li><li>${icon('heart')} Ronda perfecta: +20 puntos</li><li>${icon('gift')} ${fmt(ratePts)} puntos = ${rateRobux} Robux</li>
  </ul>

  <div id="notasBox" style="margin-top:44px">${notasHTML()}</div>

  <button class="papas-link glass" data-act="parent">${icon('lock')} <span><b>Zona de papás</b><small>Reporte de avance, áreas de oportunidad y configuración (con PIN)</small></span></button>`;
  homeEl.querySelectorAll('.tcard,.cuad').forEach(c => c.classList.add('glass'));
  if (!clima) loadClima();
  wordOfMoment();
  mount3d();
}
function wordOfMoment() {
  const box = $('#wordcard'); if (!box) return;
  const it = pick(W.filter(x => x.L <= 2 && x.s.length > 1));
  box.innerHTML = `<span class="emo" aria-hidden="true">${it.e}</span><span><span class="lab">Palabra del momento</span>${tdHTML(it.w, it.s)}</span>`;
  runTD(box.querySelector('.td'));
}
setInterval(() => { if (document.body.dataset.view === 'home' && !document.hidden) wordOfMoment(); }, 9000);
// tarjetas con inclinación 3D
document.addEventListener('pointermove', e => {
  const c = e.target.closest?.('.tcard'); if (!c || reduced || e.pointerType === 'touch') return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--ry', ((x - .5) * 16).toFixed(1) + 'deg'); c.style.setProperty('--rx', (-(y - .5) * 16).toFixed(1) + 'deg');
  c.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); c.style.setProperty('--my', (y * 100).toFixed(0) + '%');
});
document.addEventListener('pointerout', e => { const c = e.target.closest?.('.tcard'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } });

/* ---------------- ronda ---------------- */
let R = null;
function startRound(topic) {
  const level = S.levels[topic] || 1;
  R = { topic, level, items: buildRound(topic), idx: 0, tries: 0, res: [], gained: 0, first: 0, streak: 0, solved: false };
  show('play');
  track('ronda', { tema: TOPICS[topic].name, nivel: level, total: R.items.length });
  sfx('pop'); say('empezar');
  renderItem();
}
const it = () => R && R.items[R.idx];
const still = x => it() === x && document.body.dataset.view === 'play';
function header() {
  const t = TOPICS[R.topic];
  return `<div class="bar"><button class="back" data-act="home">${icon('back')} Salir</button>
    <div class="dots" aria-label="Reto ${R.idx + 1} de ${R.items.length}">${R.items.map((_, i) => `<i class="${R.res[i] || (i === R.idx ? 'now' : '')}"></i>`).join('')}</div></div>
    <p class="qh">${t.name} <span class="lvpill">${LV_NAME[R.level]}</span> <span>${R.idx + 1} de ${R.items.length}</span></p>`;
}
function renderItem() {
  R.tries = 0; R.solved = false;
  const x = it();
  ({ trazo: renderTrazo, silabas: renderSilabas, falta: renderFalta, dictado: renderDictado, oracion: renderOracion, choice: renderChoice, num: renderNum })[x.kind](x);
}
function nextBtn(label = 'Siguiente') { return `<button class="btn lila" data-act="next">${label} ${icon('arrow')}</button>`; }
function setFeedback(html, cls) { const f = $('#fb'); if (f) { f.className = 'feedback ' + (cls || ''); f.innerHTML = html; } }
function showHint(html) { const h = $('#hint'); if (h) h.innerHTML = html ? `<div class="hint">${icon('bulb')}<span>${html}</span></div>` : ''; }
function showActions(html) { const a = $('#acts'); if (a) a.innerHTML = html; }

function solvedOk(dio) {
  const x = it(); const pts = R.tries === 0 ? 10 : R.tries === 1 ? 6 : 3;
  R.solved = true; R.res[R.idx] = R.tries === 0 ? 'ok' : 'meh'; R.gained += pts; S.points += pts; S.earned += pts;
  if (R.tries === 0) { R.first++; R.streak++; } else R.streak = 0;
  save(); renderTools();
  track('respuesta', { tema: TOPICS[R.topic].name, hoja: R.idx + 1, op: x.op, dio, correcta: x.op, ok: true, intento: R.tries + 1 });
  sfx('win'); react('happy');
  if (R.streak === 3) { say('racha'); setNote(`¡Tres seguidas a la primera! Estás en racha.`, '¡Racha!'); } else { say('correcto'); setNote(`¡Muy bien! Ganaste <b>+${pts} puntos</b>.`, pick(['¡Miau!', '¡Bravo!', '¡Así se hace!'])); }
  setFeedback(`${icon('check')} ¡Correcto! +${pts} puntos`, 'ok');
  showHint(''); showActions(nextBtn(R.idx === R.items.length - 1 ? 'Terminar' : 'Siguiente')); showTD(x);
  setTimeout(() => $('[data-act="next"]')?.focus({ preventScroll: true }), 50);
}
function wrong(dio, hint) {
  const x = it(); R.tries++; R.streak = 0;
  if (x.kind !== 'choice' && x.kind !== 'num') addMiss(R.topic, x.op);
  track('respuesta', { tema: TOPICS[R.topic].name, hoja: R.idx + 1, op: x.op, dio, correcta: x.op, ok: false, intento: R.tries });
  if (R.tries >= 3) return solution(dio);
  sfx('oops'); react('sad'); say('intenta');
  setFeedback(R.tries === 1 ? '¡Casi! Inténtalo otra vez.' : 'Mira la pista y prueba de nuevo.', 'no');
  setNote('Equivocarse es parte de aprender. ¡Tú puedes!', '¡Casi!');
  showHint(hint);
}
function solution(dio) {
  const x = it(); R.solved = true; R.res[R.idx] = 'no';
  track('solucion', { tema: TOPICS[R.topic].name, hoja: R.idx + 1, op: x.op, dio, correcta: x.op });
  say('solucion'); react('sad');
  setNote(x.solNote || 'Así se escribe. La próxima te sale, ¡seguro!', 'Mira');
  setFeedback(x.solHTML || `Así se escribe: <b>${esc(x.kind === 'oracion' ? x.text : x.word)}</b>`, 'no');
  showHint('');
  showActions(nextBtn(R.idx === R.items.length - 1 ? 'Terminar' : 'Siguiente')); showTD(x);
}
function next() {
  if (R.idx < R.items.length - 1) { R.idx++; renderItem(); return; }
  finish();
}
function finish() {
  const n = R.items.length, ok = R.res.filter(r => r === 'ok' || r === 'meh').length, perfect = R.first === n;
  let bonus = 0, up = false;
  if (perfect) { bonus = 20; S.points += bonus; S.earned += bonus; R.gained += bonus; }
  if (R.first / n >= .8 && S.levels[R.topic] < 3) { S.levels[R.topic]++; up = true; }
  S.rounds++; addRound(R.topic, n, R.first, ok, R.gained); save(); renderTools();
  track('fin', { tema: TOPICS[R.topic].name, aciertos: ok, primera: R.first, ganados: R.gained, total: n });
  sfx('fanfare'); react('happy'); confetti(); try { window.Stella3D?.celebrate(); } catch {}
  say(up ? 'nivel' : perfect ? 'perfecta' : 'ronda');
  setNote(up ? `¡Subiste al <b>${LV_NAME[S.levels[R.topic]]}</b> en ${TOPICS[R.topic].name}!` : perfect ? `¡Todo a la primera! ${esc(G())} está muy orgullosa.` : 'Cada ronda te hace escribir mejor.', '¡Terminaste!');
  main.innerHTML = `<div class="view done">
    <p class="qh" style="justify-content:center">${TOPICS[R.topic].name}</p>
    <h2>${perfect ? '¡Ronda perfecta!' : ok >= n * .7 ? '¡Lo hiciste increíble!' : '¡Bien hecho, Marian!'}</h2>
    <div class="done__pts">+${R.gained}</div>
    <p class="muted">puntos · ${ok} de ${n} resueltos, ${R.first} a la primera${bonus ? ' · +20 de premio' : ''}</p>
    ${up ? `<p class="hand" style="font-size:24px;font-weight:800;color:var(--menta-ink);margin-top:12px">¡Subiste al ${LV_NAME[S.levels[R.topic]]}!</p>` : ''}
    <div class="actions"><button class="btn" data-topic="${R.topic}">${icon('again')} Otra ronda</button><button class="btn ghost" data-act="home">Inicio</button></div>
  </div>`;
}

/* ----- ¿Qué letra falta? ----- */
function renderFalta(x) {
  setNote('Di la palabra en voz alta y piensa qué letra falta.', '¿Qué letra falta?');
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">¿Qué letra falta?</h2>
    <div class="stage"><span class="emoji" aria-hidden="true">${x.e}</span><button class="listen" data-act="hear">${icon('vol')} Escuchar</button></div>
    <div class="word-line" aria-label="Palabra con una letra faltante">${x.units.map((u, i) => i === x.at ? `<span class="gap" id="gap">?</span>` : `<span class="ch">${esc(u)}</span>`).join('')}</div>
    <div class="tiles" role="group" aria-label="Opciones">${x.choices.map(c => `<button class="tile" data-pick="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div><div class="actions" id="acts"></div></div>`;
  setTimeout(() => still(x) && sayWord(x.word), 350);
}
function pickFalta(btn) {
  const x = it(); if (R.solved) return;
  const c = btn.dataset.pick;
  if (c === x.answer) { btn.classList.add('ok'); const g = $('#gap'); g.textContent = c; g.classList.add('ok'); main.querySelectorAll('[data-pick]').forEach(b => b.disabled = true); solvedOk(c); }
  else {
    btn.classList.add('bad'); btn.disabled = true;
    wrong(c, R.tries === 0 ? `Escucha la palabra despacito: <b>${esc(x.word.split('').join(' '))}</b>…` : `Separa en sílabas: <b>${esc((W.find(w => w.w === x.word)?.s || [x.word]).join(' - '))}</b>`);
    if (R.solved) { const g = $('#gap'); g.textContent = x.answer; g.classList.add('ok'); main.querySelectorAll('[data-pick]').forEach(b => b.disabled = true); }
    else sayWord(x.word, true);
  }
}

/* ----- Arma palabras (sílabas) ----- */
let placed = [];
function renderSilabas(x) {
  placed = [];
  setNote('Toca las sílabas en orden. Si te equivocas, toca la casilla para quitarla.', 'Arma la palabra');
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">Arma la palabra</h2>
    <div class="stage"><span class="emoji" aria-hidden="true">${x.e}</span><button class="listen" data-act="hear">${icon('vol')} Escuchar</button></div>
    <div class="slots" id="slots"></div>
    <div class="tiles" id="tiles">${x.tiles.map((t, i) => `<button class="tile" data-syl="${i}">${esc(t)}</button>`).join('')}</div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div><div class="actions" id="acts"></div></div>`;
  paintSlots();
  setTimeout(() => still(x) && sayWord(x.word), 350);
}
function paintSlots(marks) {
  const x = it();
  $('#slots').innerHTML = x.parts.map((_, i) => { const p = placed[i]; return `<button class="slot ${p != null ? 'filled' : ''} ${marks?.[i] || ''}" data-slot="${i}" aria-label="Casilla ${i + 1}${p != null ? ': ' + x.tiles[p] : ''}">${p != null ? esc(x.tiles[p]) : ''}</button>`; }).join('');
  main.querySelectorAll('[data-syl]').forEach(b => b.classList.toggle('used', placed.includes(+b.dataset.syl)));
}
function tapSyl(i) {
  const x = it(); if (R.solved || placed.includes(i)) return;
  const at = x.parts.findIndex((_, k) => placed[k] == null); if (at < 0) return;
  placed[at] = i; sfx('tap'); paintSlots();
  if (placed.filter(p => p != null).length === x.parts.length) checkSilabas();
}
function tapSlot(i) { if (R.solved || placed[i] == null) return; placed[i] = null; sfx('tap'); paintSlots(); }
function checkSilabas() {
  const x = it(); const got = placed.map(p => x.tiles[p]);
  if (got.join('') === x.parts.join('')) { paintSlots(x.parts.map(() => 'ok')); solvedOk(got.join('')); return; }
  const marks = got.map((g, i) => g === x.parts[i] ? 'ok' : 'bad');
  paintSlots(marks);
  wrong(got.join(''), R.tries === 0 ? `Escucha con atención: la palabra empieza con <b>${esc(x.parts[0])}</b>.` : `Es <b>${esc(x.word)}</b>: ${x.parts.map(esc).join(' - ')}`);
  if (R.solved) { placed = x.parts.map(p => x.tiles.indexOf(p)); setTimeout(() => still(x) && paintSlots(x.parts.map(() => 'ok')), 300); return; }
  setTimeout(() => { if (!still(x)) return; placed = placed.map((p, k) => marks[k] === 'ok' ? p : null); if (!R.solved) paintSlots(placed.map(p => p != null ? 'ok' : '')); }, 900);
  sayWord(x.word, true);
}

/* ----- Dictado ----- */
let typed = [], locked = [];
const KB = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ'], ['z', 'x', 'c', 'v', 'b', 'n', 'm']];
function renderDictado(x) {
  const chars = [...x.word];
  typed = chars.map(c => c === ' ' ? ' ' : ''); locked = chars.map(c => c === ' ');
  setNote(`Escucha a ${esc(G())} y escribe la palabra. Puedes escucharla las veces que quieras.`, 'Dictado');
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">Escucha y escribe</h2>
    <div class="stage">${x.e ? `<span class="emoji" aria-hidden="true">${x.e}</span>` : ''}<button class="listen big" data-act="hear">${icon('vol')} Escuchar</button><button class="listen" data-act="slow">Despacito</button></div>
    <div class="boxes" id="boxes" aria-live="polite"></div>
    <div class="kb" id="kb">${KB.map((r, ri) => `<div class="kb__row">${r.map(k => `<button class="key ${VOWELS.includes(k) ? 'v' : ''}" data-key="${k}" aria-label="${k}">${k}</button>`).join('')}${ri === 2 ? `<button class="key w" data-key="back" aria-label="Borrar">${icon('del')}</button>` : ''}</div>`).join('')}
      <div class="kb__row"><button class="key w go" data-key="ok" id="kbOk" disabled>${icon('check')} Revisar</button></div></div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div><div class="actions" id="acts"></div></div>`;
  paintBoxes();
  setTimeout(() => still(x) && sayWord(x.word), 400);
}
function paintBoxes(marks) {
  const x = it(); const cur = typed.findIndex((t, i) => !locked[i] && !t);
  $('#boxes').innerHTML = [...x.word].map((c, i) => c === ' ' ? '<span class="box sp"></span>' : `<span class="box ${marks?.[i] || (locked[i] ? 'ok' : i === cur ? 'cur' : '')}">${esc(typed[i])}</span>`).join('');
  const ok = $('#kbOk'); if (ok) ok.disabled = R.solved || typed.some((t, i) => !t);
}
function key(k) {
  const x = it(); if (R.solved) return;
  if (k === 'ok') return checkDictado();
  if (k === 'back') { for (let i = typed.length - 1; i >= 0; i--) if (!locked[i] && typed[i]) { typed[i] = ''; break; } sfx('tap'); return paintBoxes(); }
  const at = typed.findIndex((t, i) => !locked[i] && !t); if (at < 0) return;
  typed[at] = k; sfx('tap'); paintBoxes();
}
function checkDictado() {
  const x = it(); const chars = [...x.word];
  const marks = chars.map((c, i) => c === ' ' ? '' : plain(typed[i]) === plain(c) ? 'ok' : 'bad');
  const dio = typed.join('');
  if (marks.every(m => m !== 'bad')) { typed = chars.slice(); paintBoxes(chars.map(c => c === ' ' ? '' : 'ok')); solvedOk(dio); return; }
  paintBoxes(marks);
  const syl = x.syl ? x.syl.join(' - ') : x.word.split(' ').join(' / ');
  wrong(dio, R.tries === 0 ? 'Las letras verdes están bien. Escucha otra vez y cambia las rosas.' : `Escúchala por sílabas: <b>${esc(syl)}</b>`);
  if (R.solved) { typed = chars.slice(); paintBoxes(chars.map(c => c === ' ' ? '' : 'ok')); return; }
  setTimeout(() => { if (!still(x)) return; chars.forEach((c, i) => { if (marks[i] === 'ok') locked[i] = true; else if (c !== ' ') typed[i] = ''; }); if (R.tries >= 2) { const f = chars.findIndex((c, i) => !locked[i]); if (f >= 0) { typed[f] = chars[f]; locked[f] = true; } } paintBoxes(); }, 1000);
  setTimeout(() => still(x) && sayWord(x.word, true), 500);
}

/* ----- Oraciones ----- */
let line = [];
function renderOracion(x) {
  line = [];
  setNote('Recuerda: la oración empieza con <b>mayúscula</b> y termina con <b>punto</b>.', 'Ordena la oración');
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">Ordena la oración</h2>
    <div class="stage"><span class="emoji" aria-hidden="true">${x.e}</span><button class="listen" data-act="hear">${icon('vol')} Escuchar</button></div>
    <div class="slots" id="line" aria-label="Tu oración"></div>
    <div class="tiles" id="wtiles">${x.tiles.map((t, k) => `<button class="tile word" data-w="${k}">${esc(t.w)}</button>`).join('')}</div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div><div class="actions" id="acts"></div></div>`;
  paintLine();
}
function paintLine(marks) {
  const x = it();
  $('#line').innerHTML = x.words.map((_, i) => { const k = line[i]; return k != null ? `<button class="slot word filled ${marks?.[i] || ''}" data-lw="${i}">${esc(x.tiles[k].w)}</button>` : `<span class="slot word"></span>`; }).join('');
  main.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('used', line.includes(+b.dataset.w)));
}
function tapWord(k) {
  const x = it(); if (R.solved || line.includes(k)) return;
  line.push(k); sfx('tap'); paintLine();
  if (line.length === x.words.length) checkOracion();
}
function tapLine(i) { if (R.solved) return; line.splice(i, 1); sfx('tap'); paintLine(); }
function checkOracion() {
  const x = it(); const got = line.map(k => x.tiles[k].w);
  if (got.join(' ') === x.text) { paintLine(got.map(() => 'ok')); solvedOk(x.text); return; }
  let pre = 0; while (pre < got.length && got[pre] === x.words[pre]) pre++;
  paintLine(got.map((g, i) => i < pre ? 'ok' : 'bad'));
  wrong(got.join(' '), R.tries === 0 ? `Empieza con la palabra que tiene <b>mayúscula</b>: <b>${esc(x.words[0])}</b>` : `Escucha la oración y termina con la palabra que tiene <b>punto</b>.`);
  if (R.solved) { line = x.words.map((_, i) => x.tiles.findIndex(t => t.i === i)); setTimeout(() => still(x) && paintLine(x.words.map(() => 'ok')), 300); return; }
  setTimeout(() => { if (!still(x)) return; line = line.slice(0, Math.max(pre, R.tries >= 1 ? 1 : 0)); if (R.tries >= 1 && pre === 0) line = [x.tiles.findIndex(t => t.w === x.words[0])]; paintLine(line.map(() => 'ok')); }, 1000);
  setTimeout(() => still(x) && sayWord(x.text, true), 500);
}

/* ----- Trazo ----- */
let T = null;
async function renderTrazo(x) {
  setNote(x.text === 'Marian' ? '¡Ahora tu nombre! Empieza por la <b>M</b> mayúscula.' : 'Pasa tu dedito por encima de la letra punteada, sin salirte de la raya.', 'Traza');
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">${x.text === 'Marian' ? 'Escribe tu nombre' : x.text.length === 1 ? `Traza la letra <span style="font-family:var(--font-write);color:var(--rosa)">${esc(x.text)}</span>` : 'Traza con tu dedito'}</h2>
    <div class="trace" id="trace"><canvas id="guideC" aria-hidden="true"></canvas><canvas class="ink" id="inkC" aria-label="Espacio para trazar ${esc(x.text)}"></canvas></div>
    <div class="stars" id="stars" aria-live="polite"></div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div>
    <div class="actions" id="acts"><button class="btn menta" data-act="traceOk">${icon('check')} ¡Listo!</button><button class="btn ghost sm" data-act="traceClear">${icon('eraser')} Borrar</button></div></div>`;
  try { await document.fonts.load('700 100px Andika'); } catch {}
  setupTrace(x.text);
}
function setupTrace(text) {
  const wrap = $('#trace'); if (!wrap) return;
  const Wd = wrap.clientWidth, H = Math.round(Math.min(text.length <= 2 ? 420 : 340, Math.max(230, Wd * (text.length <= 2 ? .62 : .44))));
  wrap.style.height = H + 'px';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const gC = $('#guideC'), iC = $('#inkC');
  for (const c of [gC, iC]) { c.width = Math.round(Wd * dpr); c.height = Math.round(H * dpr); c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }
  const g = gC.getContext('2d');
  g.font = '700 100px Andika';
  const w100 = g.measureText(text).width, asc100 = g.measureText('lÁM').actualBoundingBoxAscent, xh100 = g.measureText('xz').actualBoundingBoxAscent, desc100 = Math.max(g.measureText('gjpy').actualBoundingBoxDescent, 20);
  const size = Math.min(220, (H * .84) / ((asc100 + desc100) / 100), (Wd * .86) / (w100 / 100));
  const k = size / 100, asc = asc100 * k, xh = xh100 * k, desc = desc100 * k;
  const base = (H - (asc + desc)) / 2 + asc, tx = (Wd - w100 * k) / 2;
  const font = `700 ${size}px Andika`;
  // cuaderno de doble raya
  g.fillStyle = '#fff6fa'; g.fillRect(0, base - xh, Wd, xh);
  const hl = (y, col, dash, lw = 2) => { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash); g.beginPath(); g.moveTo(0, y); g.lineTo(Wd, y); g.stroke(); g.restore(); };
  hl(base - asc, '#d9c6f3', [10, 8]); hl(base - xh, '#f2a9c4', []); hl(base, '#e06b97', [], 2.5); hl(base + desc, '#d9c6f3', [10, 8]);
  g.font = font; g.textBaseline = 'alphabetic';
  g.fillStyle = 'rgba(217,72,122,.12)'; g.fillText(text, tx, base);
  g.save(); g.setLineDash([Math.max(5, size * .045), Math.max(6, size * .05)]); g.lineWidth = 2.6; g.strokeStyle = 'rgba(217,72,122,.62)'; g.strokeText(text, tx, base); g.restore();
  // punto de inicio
  g.fillStyle = '#8a63d2'; g.beginPath(); g.arc(tx + 3, base - xh * .2, 0, 0, 7); g.fill();
  const uw = Math.max(9, size * .09);
  T = { text, Wd, H, size, font, base, tx, uw, tol: size * .075, paths: [], cur: null, best: 0 };
  const ic = iC.getContext('2d'); ic.lineCap = 'round'; ic.lineJoin = 'round'; ic.strokeStyle = '#8a63d2'; ic.lineWidth = uw;
  const pt = e => { const r = iC.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  iC.onpointerdown = e => { if (R.solved) return; e.preventDefault(); iC.setPointerCapture(e.pointerId); const p = pt(e); T.cur = [p]; T.paths.push(T.cur); ic.beginPath(); ic.arc(p[0], p[1], uw / 2, 0, 7); ic.fillStyle = '#8a63d2'; ic.fill(); };
  iC.onpointermove = e => { if (!T.cur) return; const p = pt(e), q = T.cur[T.cur.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5) return; T.cur.push(p); ic.beginPath(); ic.moveTo(q[0], q[1]); ic.lineTo(p[0], p[1]); ic.stroke(); };
  iC.onpointerup = iC.onpointercancel = () => { T.cur = null; };
}
function clearTrace() { if (!T) return; const c = $('#inkC'); const x = c.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.restore(); T.paths = []; sfx('tap'); $('#stars').innerHTML = ''; }
function scoreTrace() {
  const sc = .5, w = Math.max(1, Math.round(T.Wd * sc)), h = Math.max(1, Math.round(T.H * sc));
  const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(sc, sc); x.lineCap = 'round'; x.lineJoin = 'round'; x.fillStyle = '#000'; x.strokeStyle = '#000'; return x; };
  const glyph = (x, extra) => { x.font = T.font; x.textBaseline = 'alphabetic'; x.fillText(T.text, T.tx, T.base); if (extra) { x.lineWidth = extra; x.strokeText(T.text, T.tx, T.base); } };
  const ink = (x, lw) => { x.lineWidth = lw; for (const p of T.paths) { x.beginPath(); if (p.length === 1) { x.arc(p[0][0], p[0][1], lw / 2, 0, 7); x.fill(); continue; } x.moveTo(p[0][0], p[0][1]); for (const q of p.slice(1)) x.lineTo(q[0], q[1]); x.stroke(); } };
  const Gm = mk(); glyph(Gm); const GD = mk(); glyph(GD, T.tol * 2);
  const U = mk(); ink(U, T.uw); const UD = mk(); ink(UD, T.uw + T.tol * 2.2);
  const a = x => x.getImageData(0, 0, w, h).data;
  const g = a(Gm), gd = a(GD), u = a(U), ud = a(UD);
  let gN = 0, gHit = 0, uN = 0, uIn = 0;
  for (let i = 3; i < g.length; i += 4) {
    if (g[i] > 100) { gN++; if (ud[i] > 60) gHit++; }
    if (u[i] > 100) { uN++; if (gd[i] > 60) uIn++; }
  }
  const cov = gN ? gHit / gN : 0, prec = uN ? uIn / uN : 0;
  const stars = cov >= .88 && prec >= .82 ? 3 : cov >= .76 && prec >= .7 ? 2 : cov >= .6 && prec >= .58 ? 1 : 0;
  return { cov, prec, stars };
}
function checkTrace() {
  if (!T || R.solved && T.best === 3) return;
  if (!T.paths.length) { setFeedback('Primero pasa tu dedito por la letra.', 'no'); return; }
  const { cov, prec, stars } = scoreTrace();
  T.last = { cov, prec, stars };
  $('#stars').innerHTML = [1, 2, 3].map(n => icon('star', 'i' + (n <= stars ? ' on' : ''))).join('');
  const x = it();
  if (stars > 0) {
    const ptsFor = s => [0, 4, 7, 10][s];
    const pts = ptsFor(stars) - ptsFor(T.best);
    if (pts > 0) { S.points += pts; S.earned += pts; R.gained += pts; save(); renderTools(); }
    if (!T.counted) { T.counted = true; if (R.tries === 0 && stars >= 2) R.first++; }
    R.solved = true;
    R.res[R.idx] = stars >= 2 ? 'ok' : 'meh';
    track('respuesta', { tema: TOPICS[R.topic].name, hoja: R.idx + 1, op: `Trazo: ${x.text}`, dio: `${stars} estrella${stars > 1 ? 's' : ''}`, correcta: '3 estrellas', ok: true, intento: R.tries + 1 });
    T.best = Math.max(T.best, stars); if (!$('#tdx .td')) showTD(x);
    sfx('win'); react('happy'); say('correcto');
    setFeedback(stars === 3 ? `¡Perfecto! ${pts > 0 ? `+${pts} puntos` : ''}` : stars === 2 ? `¡Muy bien! ${pts > 0 ? `+${pts} puntos` : ''}` : `¡Bien! ${pts > 0 ? `+${pts} puntos` : ''} Puedes intentarlo otra vez para ganar más estrellas.`, 'ok');
    setNote(stars === 3 ? '¡Qué letra tan bonita!' : cov < .85 ? 'Te faltó un pedacito de la letra. ¡Repásala completa!' : 'Trata de no salirte de la raya punteada.', stars === 3 ? '¡Miau!' : '¡Bien!');
    showActions(`${nextBtn(R.idx === R.items.length - 1 ? 'Terminar' : 'Siguiente')}${stars < 3 ? `<button class="btn ghost sm" data-act="traceRetry">${icon('again')} Mejorar</button>` : ''}`);
  } else if (T.best > 0) {
    sfx('oops');
    setFeedback(`Esa no salió. Tu mejor trazo sigue valiendo ${T.best} estrella${T.best > 1 ? 's' : ''}.`, 'no');
    showActions(`${nextBtn(R.idx === R.items.length - 1 ? 'Terminar' : 'Siguiente')}<button class="btn ghost sm" data-act="traceRetry">${icon('again')} Mejorar</button>`);
  } else {
    R.tries++;
    track('respuesta', { tema: TOPICS[R.topic].name, hoja: R.idx + 1, op: `Trazo: ${x.text}`, dio: 'sin estrellas', correcta: '3 estrellas', ok: false, intento: R.tries });
    sfx('oops'); react('sad'); say('intenta');
    setFeedback(cov < .6 ? 'Te faltó pasar por toda la letra. ¡Otra vez!' : 'Te saliste mucho de la letra. Ve despacito.', 'no');
    if (R.tries >= 3) { R.solved = true; R.res[R.idx] = 'no'; showActions(`${nextBtn(R.idx === R.items.length - 1 ? 'Terminar' : 'Siguiente')}<button class="btn ghost sm" data-act="traceRetry">${icon('again')} Intentar otra vez</button>`); }
    else { const x0 = x; setTimeout(() => still(x0) && clearTrace(), 1200); }
  }
}
function retryTrace() {
  clearTrace(); setFeedback(''); R.solved = false;
  if (T.best === 0) R.tries = 0;
  showActions(`<button class="btn menta" data-act="traceOk">${icon('check')} ¡Listo!</button><button class="btn ghost sm" data-act="traceClear">${icon('eraser')} Borrar</button>${R.res[R.idx] ? nextBtn('Siguiente') : ''}`);
}

/* ---------------- Robux ---------------- */
function viewRobux() {
  show('robux');
  syncPagados();
  const { ratePts, rateRobux } = S.settings;
  const can = Math.floor(S.points / ratePts);
  setNote(`Cada <b>${fmt(ratePts)} puntos</b> son <b>${rateRobux} Robux</b>. Cuando canjees, enséñale el vale a tus papás.`, 'Así funciona');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2 class="ask" style="margin-bottom:0">Mis Robux</h2>
    <div class="big-robux"><b>${fmt(can * rateRobux)}</b><span class="hand" style="font-size:24px;font-weight:700">Robux listos para canjear</span></div>
    <p class="muted" style="margin-bottom:22px">${can ? `Tienes ${fmt(S.points)} puntos.` : `Te faltan ${fmt(ratePts - S.points)} puntos para tu siguiente canje.`}</p>
    <button class="btn" data-act="redeem" ${can ? '' : 'disabled'}>${icon('gift')} Canjear ${rateRobux} Robux</button>
    ${S.vales.length ? `<h2 style="font-size:30px;margin-top:36px">Mis vales</h2><ul class="vales">${S.vales.slice().reverse().map(v => `<li class="vale">
      <span class="code">${esc(v.code)}</span><span></span><span class="tag ${v.paid ? 'paid' : ''}">${v.paid ? 'Pagado' : 'Pendiente'}</span>
      <span class="when">${v.robux} Robux · ${new Date(v.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}</span></li>`).join('')}</ul>` : ''}
  </div>`;
}
function redeem() {
  const { ratePts, rateRobux } = S.settings;
  if (S.points < ratePts) return;
  S.points -= ratePts;
  const code = `MIAU-${rnd(1000, 9999)}`;
  S.vales.push({ code, date: Date.now(), pts: ratePts, robux: rateRobux, paid: false });
  save();
  track('canje', { code, robux: rateRobux });
  sfx('coins'); say('canje'); confetti(); react('happy');
  viewRobux();
  setNote(`Tu vale es <b>${code}</b>. Enséñaselo a tus papás para que te den tus ${rateRobux} Robux.`, '¡Canjeado!');
}

/* ---------------- PIN (zona de papás y reto de cuaderno) ---------------- */
function pinPad(id) {
  return `<div class="pindots" id="${id}Dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
    <div class="pinpad" role="group" aria-label="Teclado del PIN">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button type="button" data-pin="${n}" data-pad="${id}" aria-label="${n === '⌫' ? 'Borrar' : n}">${n}</button>`).join('')}</div>
    <p class="err" id="${id}Err" aria-live="polite"></p>`;
}
const pins = {};
function pinKey(pad, n, onOk) {
  let v = pins[pad] || '';
  v = n === '⌫' ? v.slice(0, -1) : (v + n).slice(0, 4);
  pins[pad] = v; sfx('tap');
  document.querySelectorAll(`#${pad}Dots i`).forEach((d, i) => d.classList.toggle('on', i < v.length));
  if (v.length === 4) {
    if (v === String(S.settings.pin || '2626')) { pins[pad] = ''; onOk(); }
    else { pins[pad] = ''; $(`#${pad}Err`).textContent = 'Ese PIN no es. Intenta de nuevo.'; sfx('oops'); setTimeout(() => document.querySelectorAll(`#${pad}Dots i`).forEach(d => d.classList.remove('on')), 300); }
  }
}

/* ---------------- reto de cuaderno ---------------- */
function openModal(html) { closeModal(); const m = document.createElement('div'); m.className = 'modal'; m.id = 'modal'; m.innerHTML = `<div class="modal__box" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m); m.addEventListener('click', e => { if (e.target === m) closeModal(); }); }
function closeModal() { $('#modal')?.remove(); }
function cuadernoStart() {
  openModal(`<h2>¡Enséñaselo a papá o mamá!</h2><p class="muted">Ellos escriben su PIN para darte tus estrellas.</p>${pinPad('cpin')}<button class="btn ghost sm" data-act="closeModal">Todavía no</button>`);
}
function cuadernoStars() {
  const p = S.settings.cuadernoPts;
  $('#modal .modal__box').innerHTML = `<h2>¿Cómo le quedó?</h2><p class="muted">${esc(todayTask())}</p>
    <div class="starpick">${[[3, '¡Excelente letra!'], [2, 'Bien hecho'], [1, 'Le faltó un poquito']].map(([s, l]) => `<button data-cstars="${s}"><span class="s">${icon('star').repeat(s)}</span>${l} · +${Math.round(p * s / 3)} pts</button>`).join('')}</div>
    <div class="actions"><button class="btn ghost sm" data-act="closeModal">Cancelar</button></div>`;
}
function cuadernoDone(stars) {
  const pts = Math.round(S.settings.cuadernoPts * stars / 3), task = todayTask();
  S.points += pts; S.earned += pts; S.cuaderno.hechos.push({ day: dayKey(), task, stars, pts, at: Date.now() }); S.cuaderno.hechos = S.cuaderno.hechos.slice(-200); S.cuaderno.idx++;
  save(); closeModal(); track('cuaderno', { reto: task, estrellas: stars, ganados: pts });
  sfx('fanfare'); say('cuaderno'); confetti(); viewHome(); react('happy');
}

/* ---------------- zona de papás ---------------- */
let unlocked = false;
function viewParent() {
  show('parent');
  setNote('Esta parte es solo para papá y mamá.', 'Zona de papás');
  const bar = `<div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>`;
  if (!unlocked) { main.innerHTML = `<div class="view">${bar}<h2 class="ask">PIN de papás</h2><p class="muted">Para entrar a la configuración.</p>${pinPad('ppin')}</div>`; return; }
  const s = S.settings, pend = S.vales.filter(v => !v.paid);
  main.innerHTML = `<div class="view">${bar}<h2 class="ask">Zona de papás</h2>
  <div class="form">
    <section>
      <h3 class="hand" style="font-size:28px;margin-bottom:6px">Reporte de avance de Marian</h3>
      <p class="muted" style="font-size:15px;margin-bottom:14px">Se calcula con todo lo que Marian ha practicado. También lo ven en el panel en vivo (/papa) desde su celular.</p>
      ${window.MarianReporte ? window.MarianReporte.html(S) : ''}
    </section>
    <section>
      <h3 class="hand" style="font-size:26px;margin-bottom:10px">Vales de Robux</h3>
      ${S.vales.length ? `<ul class="vales">${S.vales.slice().reverse().map(v => `<li class="vale"><span class="code">${esc(v.code)}</span><span></span>${v.paid ? '<span class="tag paid">Pagado</span>' : `<button class="small-btn" data-paylocal="${esc(v.code)}">Marcar pagado</button>`}<span class="when">${v.robux} Robux · ${new Date(v.date).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</span></li>`).join('')}</ul>` : '<p class="muted">Todavía no ha canjeado vales.</p>'}
      ${pend.length ? '<p class="muted" style="margin-top:8px;font-size:15px">Si lo marcas desde el panel en vivo (/papa), aquí se actualiza solo.</p>' : ''}
    </section>
    <section class="psec"><h3>Resumen</h3>
      <p>${fmt(S.points)} puntos ahora · ${fmt(S.earned)} ganados en total · ${S.rounds} rondas · ${S.cuaderno.hechos.length} retos de cuaderno.</p>
      ${S.cuaderno.hechos.length ? `<ul class="muted" style="margin:10px 0 0;padding-left:20px;font-size:16px">${S.cuaderno.hechos.slice(-5).reverse().map(h => `<li>${new Date(h.at).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}: ${esc(h.task)} — ${h.stars}★</li>`).join('')}</ul>` : ''}
      <p style="margin-top:12px"><a href="/papa" target="_blank" rel="noopener" style="color:var(--lila-ink);font-weight:700">Abrir el panel en vivo</a> <span class="muted">(desde tu celular, con el mismo PIN)</span></p>
    </section>
    <form class="psec form" id="setForm" autocomplete="off">
      <h3>Configuración</h3>
      <div class="field"><label for="fG">Nombre de la gatita</label><input id="fG" maxlength="20" value="${esc(s.gatita)}"></div>
      <div class="row2"><div class="field"><label for="fPts">Puntos por canje</label><input id="fPts" type="number" min="10" step="10" value="${s.ratePts}"></div>
        <div class="field"><label for="fRbx">Robux por canje</label><input id="fRbx" type="number" min="1" value="${s.rateRobux}"></div></div>
      <div class="field"><label for="fCua">Puntos máximos por reto de cuaderno</label><input id="fCua" type="number" min="0" step="3" value="${s.cuadernoPts}"><small>3 estrellas dan el total; 2 estrellas, dos tercios; 1 estrella, un tercio.</small></div>
      <div class="field"><span class="lab">Nivel de cada reto</span><div class="lvgrid">${Object.entries(TOPICS).map(([k, t]) => `<label class="field" style="gap:4px"><small>${t.name}</small><select data-lv="${k}">${[1, 2, 3].map(n => `<option value="${n}" ${S.levels[k] === n ? 'selected' : ''}>${LV_NAME[n]}</option>`).join('')}</select></label>`).join('')}</div>
        <small>Escritura · 1: letras y palabras de dos sílabas · 2: tres sílabas · 3: bl, pr, ll, qu, ch, rr, h. Sumas · 1: hasta 20 · 2: dos cifras sin llevar · 3: llevando y pidiendo prestado. Centenas · 1: hasta 99 · 2: hasta 599 · 3: con ceros y el valor de cada cifra. Puntuación · 1: punto y mayúscula · 2: comas y signos · 3: todo. Inglés · 1: colores, números y animales · 3: frases. Sube sola de nivel cuando le va muy bien.</small></div>
        <div class="field"><label for="fLect">Lecturas abiertas hasta el nivel</label><select id="fLect">${[1, 2, 3, 4].map(n => `<option value="${n}" ${lectNivelMax() === n ? 'selected' : ''}>${n}: ${LNIV[n]}</option>`).join('')}</select><small>Se abren solas cuando saca 3 o 4 aciertos en dos lecturas del nivel. Aquí pueden abrirlas o cerrarlas.</small></div>
      <div class="field"><label for="fPal">Palabras de la maestra</label><textarea id="fPal" placeholder="Una por renglón: mamá, escuela, lápiz…">${esc(s.palabras)}</textarea><small>Aparecen en el dictado, en «¿Qué letra falta?», en el trazo (nivel 3) y en el reto de cuaderno.</small></div>
      <label class="toggle"><input type="checkbox" id="fSnd" ${s.sound ? 'checked' : ''}> Sonidos</label>
      <label class="toggle"><input type="checkbox" id="fVoz" ${s.voice ? 'checked' : ''}> Voz de la gatita (felicitaciones)</label>
      <label class="toggle"><input type="checkbox" id="fTts" ${s.tts ? 'checked' : ''}> Usar la voz del navegador si no hay grabación</label>
      <div class="field"><label for="fPin">PIN de papás</label><input id="fPin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" value="${esc(s.pin)}"><small>Este PIN es solo de este dispositivo. El del panel en vivo se cambia en Netlify (variable PAPA_PIN).</small></div>
      <div class="actions"><button class="btn" type="submit">${icon('check')} Guardar</button><span class="feedback ok" id="saved"></span></div>
    </form>
    <section class="psec"><h3>Empezar de cero</h3><p class="muted" style="margin-bottom:12px">Borra puntos, niveles y vales de este dispositivo. La configuración se queda.</p>
      <button class="small-btn" data-act="reset1" id="reset1">Borrar progreso</button></section>
  </div></div>`;
}
function saveSettings(e) {
  e.preventDefault();
  const s = S.settings, num = (id, d) => { const v = parseInt($(id).value, 10); return Number.isFinite(v) && v > 0 ? v : d; };
  s.gatita = $('#fG').value.trim() || 'Stella Panque';
  s.ratePts = num('#fPts', 100); s.rateRobux = num('#fRbx', 80); s.cuadernoPts = Math.max(0, parseInt($('#fCua').value, 10) || 0);
  s.palabras = $('#fPal').value; s.sound = $('#fSnd').checked; s.voice = $('#fVoz').checked; s.tts = $('#fTts').checked;
  if (/^\d{4}$/.test($('#fPin').value)) s.pin = $('#fPin').value;
  document.querySelectorAll('[data-lv]').forEach(sel => S.levels[sel.dataset.lv] = +sel.value);
  if ($('#fLect')) S.levels.lectura = +$('#fLect').value;
  save(); renderTools(); paintKitties();
  $('#saved').textContent = '¡Guardado!'; setTimeout(() => { const el = $('#saved'); if (el) el.textContent = ''; }, 2200);
}

/* ================= RETOS NUEVOS: lectura, puntuación, inglés, matemáticas, clima, notas y GUARDAR ================= */
const MD = window.MD || { lecturas: [], punt: [], vocab: {}, palabrasEn: [] };

/* ---------- estadísticas para el reporte de papás ---------- */
function addMiss(topic, op) {
  const s = (S.stats[topic] ||= { rounds: 0, items: 0, first: 0, solved: 0, last: [], miss: {} });
  s.miss ||= {};
  const k = String(op).slice(0, 80); s.miss[k] = (s.miss[k] || 0) + 1;
  const keys = Object.keys(s.miss); if (keys.length > 60) { keys.sort((a, b) => s.miss[a] - s.miss[b]).slice(0, keys.length - 60).forEach(k2 => delete s.miss[k2]); }
}
function addRound(topic, n, first, ok, pts) {
  const s = (S.stats[topic] ||= { rounds: 0, items: 0, first: 0, solved: 0, last: [], miss: {} });
  s.rounds++; s.items += n; s.first += first; s.solved += ok;
  (s.last ||= []).push(Math.round(first / n * 100)); s.last = s.last.slice(-12);
  S.hist.push({ at: Date.now(), topic, n, first, ok, pts }); S.hist = S.hist.slice(-400);
}
const ptsHoy = () => S.hist.filter(h => dayKey(new Date(h.at)) === dayKey()).reduce((a, h) => a + (h.pts || 0), 0);

/* ---------- generadores nuevos ---------- */
function genPunt(L) {
  const ok = p => L === 1 ? (p.k === 'punto' || (p.k === 'acento' && p.n === 1)) : L === 2 ? p.n <= 2 : true;
  const p = pick(MD.punt.filter(ok));
  return { kind: 'choice', noTD: true, op: p.ok, word: p.ok, ask: '¿Cuál está bien escrita?', big: true,
    choices: shuffle([p.ok, ...p.bad.slice(0, 2)]), answer: p.ok, hint: p.por,
    solNote: p.por, solHTML: `Así va: <b>${esc(p.ok)}</b>` };
}
function genSumas(L) {
  let a, b, op;
  const suma = Math.random() < .55;
  if (L === 1) { if (suma) { a = rnd(1, 10); b = rnd(1, 10); } else { a = rnd(5, 20); b = rnd(1, Math.min(10, a)); } }
  else if (L === 2) {
    if (suma) { do { a = rnd(10, 79); b = rnd(10, 89 - a); } while ((a % 10) + (b % 10) > 9); }
    else { do { a = rnd(25, 99); b = rnd(10, a - 5); } while ((a % 10) < (b % 10)); }
  } else {
    if (suma) { a = rnd(15, 89); b = rnd(12, 99 - a + 40); if (a + b > 199) b = 199 - a; if ((a % 10) + (b % 10) < 10) a = a - (a % 10) + rnd(5, 9), b = b - (b % 10) + rnd(5, 9); }
    else { a = rnd(31, 99); b = rnd(12, a - 6); if ((a % 10) >= (b % 10)) { a = a - (a % 10) + rnd(0, 4); b = b - (b % 10) + rnd(5, 9); if (b >= a) b = a - rnd(3, 9); } }
  }
  op = suma ? '+' : '−';
  const ans = suma ? a + b : a - b;
  const hints = L === 1
    ? [suma ? `Empieza en el <b>${a}</b> y cuenta ${b} más con tus dedos.` : `Empieza en el <b>${a}</b> y cuenta ${b} hacia atrás.`, 'Puedes dibujar palitos en tu cuaderno y contarlos.']
    : L === 2 ? ['Primero las <b>unidades</b> (los de la derecha), luego las <b>decenas</b>.', suma ? `${a % 10} + ${b % 10} = ${a % 10 + b % 10} y ${Math.floor(a / 10)} + ${Math.floor(b / 10)} = ${Math.floor(a / 10) + Math.floor(b / 10)}.` : `${a % 10} − ${b % 10} = ${a % 10 - b % 10} y ${Math.floor(a / 10)} − ${Math.floor(b / 10)} = ${Math.floor(a / 10) - Math.floor(b / 10)}.`]
    : [suma ? 'Si las unidades suman 10 o más, <b>llevas 1</b> a las decenas.' : 'Si arriba hay menos unidades que abajo, <b>pide prestada</b> una decena: el de arriba gana 10 unidades.', suma ? `${a % 10} + ${b % 10} = ${a % 10 + b % 10}: escribe ${(a % 10 + b % 10) % 10} y llevas 1.` : `${a % 10 + 10} − ${b % 10} = ${a % 10 + 10 - b % 10}, y a las decenas de arriba les quitas 1.`];
  return { kind: 'num', noTD: true, op: `${a} ${op} ${b}`, word: String(ans), answer: ans, a, b, sign: op,
    ask: suma ? '¿Cuánto es la suma?' : '¿Cuánto es la resta?', hints,
    solNote: 'Revisa cómo se hace y la que sigue te sale.', solHTML: `${a} ${op} ${b} = <b>${ans}</b>` };
}
function blocksSVG(n) {
  const c = Math.floor(n / 100), d = Math.floor(n / 10) % 10, u = n % 10;
  let x = 6, out = '';
  for (let i = 0; i < c; i++) { out += `<g transform="translate(${x},6)"><rect width="66" height="66" rx="5" fill="#ffc2de" stroke="#d94d93" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${(k + 1) * 6.6} 0V66M0 ${(k + 1) * 6.6}H66" stroke="#d94d93" stroke-opacity=".35"/>`).join('')}</g>`; x += 74; }
  if (c) x += 8;
  for (let i = 0; i < d; i++) { out += `<g transform="translate(${x},6)"><rect width="12" height="66" rx="4" fill="#cfc2ff" stroke="#5a3fd0" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<path d="M0 ${(k + 1) * 6.6}H12" stroke="#5a3fd0" stroke-opacity=".4"/>`).join('')}</g>`; x += 17; }
  if (d) x += 8;
  for (let i = 0; i < u; i++) { const col = i % 5, row = Math.floor(i / 5); out += `<rect x="${x + col * 16}" y="${46 + row * -16 + 4}" width="12" height="12" rx="3" fill="#b6f0e0" stroke="#16705c" stroke-width="2"/>`; }
  if (u) x += Math.min(5, u) * 16;
  const w = Math.max(x + 6, 80);
  return `<svg class="blocks" viewBox="0 0 ${w} 78" width="${Math.min(w * 1.6, 640)}" role="img" aria-label="${c} centenas, ${d} decenas y ${u} unidades">${out}</svg>`;
}
function genValor(L) {
  const n = L === 1 ? rnd(11, 99) : L === 2 ? rnd(101, 599) : pick([rnd(100, 999), rnd(1, 9) * 100 + rnd(0, 9), rnd(1, 9) * 100 + rnd(1, 9) * 10]);
  const c = Math.floor(n / 100), d = Math.floor(n / 10) % 10, u = n % 10;
  const tipo = L === 1 ? pick(['bloques', 'cuantas', 'forma']) : pick(['bloques', 'cuantas', 'vale', 'forma', 'descomp']);
  const H = ['<b>C</b> = centenas (de 100 en 100), <b>D</b> = decenas (de 10 en 10), <b>U</b> = unidades (de 1 en 1).', 'Lee el número de derecha a izquierda: el primero son unidades, luego decenas y luego centenas.'];
  const tabla = `<table class="cdu"><tr>${c || L > 1 ? '<th>C</th>' : ''}<th>D</th><th>U</th></tr><tr>${c || L > 1 ? `<td>${c}</td>` : ''}<td>${d}</td><td>${u}</td></tr></table>`;
  if (tipo === 'bloques') return { kind: 'num', noTD: true, op: `Bloques = ${n}`, word: String(n), answer: n, ask: '¿Qué número forman los bloques?', fig: blocksSVG(n),
    hints: [`Cuadros grandes = centenas (100). Barritas = decenas (10). Cubitos = unidades (1).`, `Hay ${c ? `${c} centena${c > 1 ? 's' : ''}, ` : ''}${d} decena${d !== 1 ? 's' : ''} y ${u} unidad${u !== 1 ? 'es' : ''}.`], solHTML: `Es el <b>${n}</b>`, solNote: 'Cuenta primero lo grande y luego lo chiquito.' };
  if (tipo === 'forma') return { kind: 'num', noTD: true, op: `${c ? c + 'C ' : ''}${d}D ${u}U`, word: String(n), answer: n,
    ask: `¿Qué número tiene ${c ? `<b>${c}</b> centena${c > 1 ? 's' : ''}, ` : ''}<b>${d}</b> decena${d !== 1 ? 's' : ''} y <b>${u}</b> unidad${u !== 1 ? 'es' : ''}?`, hints: H, solHTML: `${tabla} Es el <b>${n}</b>`, solNote: 'Cada cifra va en su lugar: C, D, U.' };
  if (tipo === 'descomp') return { kind: 'num', noTD: true, op: `${c * 100} + ${d * 10} + ${u}`, word: String(n), answer: n,
    ask: `¿Cuánto es <b>${c * 100} + ${d * 10} + ${u}</b>?`, hints: ['Las centenas van primero, luego las decenas y al final las unidades.', `${c * 100} tiene ${c} centenas; ${d * 10} tiene ${d} decenas.`], solHTML: `${c * 100} + ${d * 10} + ${u} = <b>${n}</b>`, solNote: 'Junta las cifras en su lugar.' };
  if (tipo === 'vale') {
    const pos = pick(c ? ['c', 'd', 'u'] : ['d', 'u']); const dig = { c, d, u }[pos]; if (dig === 0) return genValor(L);
    const val = { c: dig * 100, d: dig * 10, u: dig }[pos];
    return { kind: 'choice', noTD: true, op: `Valor del ${dig} en ${n}`, word: String(val), answer: String(val), fig: `<p class="bignum">${String(n).split('').map((ch, i, arr) => `<span class="${arr.length - i - 1 === { c: 2, d: 1, u: 0 }[pos] ? 'hl' : ''}">${ch}</span>`).join('')}</p>`,
      ask: `¿Cuánto <b>vale</b> el ${dig} marcado?`, choices: shuffle([...new Set([String(dig), String(dig * 10), String(dig * 100)])]),
      hint: 'Fíjate en su lugar: si está en las decenas vale 10 veces más; en las centenas, 100 veces más.', solHTML: `${tabla} El ${dig} vale <b>${val}</b>`, solNote: 'El lugar cambia lo que vale la cifra.' };
  }
  const pos = pick(c ? ['centenas', 'decenas', 'unidades'] : ['decenas', 'unidades']);
  const ans = { centenas: c, decenas: d, unidades: u }[pos];
  return { kind: 'num', noTD: true, op: `${pos} de ${n}`, word: String(ans), answer: ans, fig: `<p class="bignum">${n}</p>`,
    ask: `¿Cuántas <b>${pos}</b> tiene el ${n}?`, hints: H, solHTML: `${tabla} El ${n} tiene <b>${ans}</b> ${pos}`, solNote: 'Busca la cifra en su lugar.' };
}
const EN_CATS = { 1: ['Colores', 'Números', 'Animales'], 2: ['Colores', 'Números', 'Animales', 'Familia', 'Cuerpo', 'Comida', 'Escuela'], 3: ['Familia', 'Cuerpo', 'Comida', 'Escuela', 'Días', 'Animales', 'Frases'] };
function genIngles(L) {
  const cat = pick(EN_CATS[L]), list = MD.vocab[cat], w = pick(list);
  const otros = shuffle(list.filter(x => x !== w)).slice(0, 2);
  const inv = L === 3 && Math.random() < .5; // en nivel 3 a veces al revés: del español al inglés
  return { kind: 'choice', noTD: true, en: inv ? null : w[0], op: inv ? `${w[1]} → ${w[0]}` : `${w[0]} = ${w[1]}`, word: inv ? w[0] : w[1], answer: inv ? w[0] : w[1],
    ask: inv ? `¿Cómo se dice <b>«${esc(w[1])}»</b> en inglés?` : `¿Qué significa <b>«${esc(w[0])}»</b>?`, fig: inv ? '' : `<p class="enword">${esc(w[0])} <small>se dice «${esc(w[2])}»</small></p>`,
    choices: shuffle([w, ...otros].map(x => inv ? x[0] : x[1])), hint: `Es ${({ Colores: 'un color', 'Números': 'un número', Animales: 'un animal', Familia: 'alguien de la familia', Cuerpo: 'una parte del cuerpo', Comida: 'algo de comer', Escuela: 'algo de la escuela', 'Días': 'un día de la semana', Frases: 'una frase' })[cat]}. Toca «Escuchar» para oírla.`,
    solHTML: `<b>${esc(w[0])}</b> = ${esc(w[1])}`, solNote: 'Repítela en voz alta tres veces.' };
}

/* ---------- vistas de los retos nuevos (opción múltiple y número) ---------- */
function renderChoice(x) {
  setNote(x.en ? 'Escucha la palabra y elige lo que significa.' : R.topic === 'punt' ? 'Fíjate en las mayúsculas, los puntos, las comas y los acentos.' : 'Piensa bien antes de elegir.', TOPICS[R.topic].name);
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">${x.ask}</h2>
    ${x.fig || ''}${x.en ? `<div class="stage"><button class="listen" data-en="${esc(x.en)}">${icon('vol')} Escuchar</button></div>` : ''}
    <div class="choices ${x.big ? 'big' : ''}" id="choices">${x.choices.map((c, i) => `<button class="choice" data-choice="${i}">${esc(c)}</button>`).join('')}</div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div>
    <div class="actions" id="acts"></div></div>`;
  if (x.en) setTimeout(() => still(x) && speakEn(x.en), 400);
}
function pickChoice(btn) {
  const x = it(); if (!x || R.solved) return;
  const v = x.choices[+btn.dataset.choice];
  if (v === x.answer) { btn.classList.add('ok'); main.querySelectorAll('.choice').forEach(b => b.disabled = true); solvedOk(v); }
  else { btn.classList.add('bad'); btn.disabled = true; addMiss(R.topic, x.op); wrong(v, x.hint);
    if (R.solved) main.querySelectorAll('.choice').forEach(b => { b.disabled = true; if (x.choices[+b.dataset.choice] === x.answer) b.classList.add('ok'); }); }
}
let numV = '';
function renderNum(x) {
  numV = '';
  setNote(R.topic === 'sumas' ? 'Hazla con calma. Si quieres, usa tu cuaderno o tus dedos.' : 'C = centenas · D = decenas · U = unidades.', TOPICS[R.topic].name);
  const vert = x.sign ? `<div class="vop" aria-label="${x.a} ${x.sign === '+' ? 'más' : 'menos'} ${x.b}"><span>${x.a}</span><span><i>${x.sign}</i>${x.b}</span><hr><span class="vans" id="numOut">?</span></div>` : '';
  main.innerHTML = `<div class="view">${header()}
    <h2 class="ask">${x.ask}</h2>
    <div class="numstage">${x.fig || ''}${vert}${x.sign ? '' : '<div class="numbox" id="numOut" aria-live="polite">?</div>'}</div>
    <div class="numpad" role="group" aria-label="Teclado de números">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-num="${n}">${n}</button>`).join('')}
      <button class="key w" data-num="back" aria-label="Borrar">${icon('del')}</button><button class="key" data-num="0">0</button><button class="key go" data-num="ok" id="numOk" disabled>${icon('check')}</button></div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div><div id="tdx"></div>
    <div class="actions" id="acts"></div></div>`;
}
function numKey(k) {
  const x = it(); if (!x || R.solved) return;
  if (k === 'back') numV = numV.slice(0, -1);
  else if (k === 'ok') return checkNum();
  else if (numV.length < 4) numV += k;
  sfx('tap');
  $('#numOut').textContent = numV || '?';
  $('#numOk').disabled = !numV;
}
function checkNum() {
  const x = it(); if (!numV) return;
  const v = +numV;
  if (v === x.answer) { $('#numOut').classList.add('ok'); solvedOk(numV); return; }
  addMiss(R.topic, x.op);
  $('#numOut').classList.add('bad'); setTimeout(() => $('#numOut')?.classList.remove('bad'), 500);
  wrong(numV, x.hints[Math.min(R.tries, x.hints.length - 1)]);
  if (!R.solved) { numV = ''; setTimeout(() => { if (still(x) && !R.solved) { $('#numOut').textContent = '?'; $('#numOk').disabled = true; } }, 900); }
  else $('#numOut').textContent = x.answer;
}

/* ---------- inglés: audio de las palabras ---------- */
const EN_CLIPS = new Set(MD.enClips || []);
let enAudio = null;
function speakEn(text) {
  const slug = String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  try { speechSynthesis?.cancel(); } catch {}
  if (EN_CLIPS.has(slug)) { try { enAudio?.pause(); } catch {} enAudio = new Audio(`assets/en/${slug}.mp3`); enAudio.play().catch(() => ttsEn(text)); return; }
  ttsEn(text);
}
function ttsEn(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .82;
  const v = speechSynthesis.getVoices().find(v => /^en/i.test(v.lang)); if (v) u.voice = v;
  speechSynthesis.speak(u);
}

/* ---------- diccionario de inglés ---------- */
let dCat = 'Todas', dQ = '';
const SWATCH = { red: '#e0312b', blue: '#1d6fe0', green: '#14975a', yellow: '#ffd23f', orange: '#f07a12', pink: '#f28cc0', black: '#1f2b38', white: '#ffffff', brown: '#8a5a2b', gray: '#9aa5b1' };
function dictEntries() {
  const out = [];
  for (const [cat, list] of Object.entries(MD.vocab)) for (const [en, es, pr] of list) out.push({ cat, en, es, pr });
  for (const [en, pr, es, exEn, exEs] of MD.palabrasEn) out.push({ cat: 'Palabras especiales', en, es, pr, exEn, exEs });
  return out;
}
function viewDicc() {
  show('dicc');
  setNote('Toca una palabra para escucharla. Repítela en voz alta. Cuando estés lista, juega para ganar puntos.', 'Diccionario');
  const cats = ['Todas', ...Object.keys(MD.vocab), 'Palabras especiales'];
  const q = plain(dQ.trim());
  const list = dictEntries().filter(e => (dCat === 'Todas' || e.cat === dCat) && (!q || plain(e.en).includes(q) || plain(e.es).includes(q)));
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2 class="ask">Diccionario de inglés</h2>
    <div class="field" style="margin-bottom:12px"><label for="dq">Busca en inglés o en español</label><input id="dq" type="search" value="${esc(dQ)}" placeholder="cat, gato, rojo…" autocomplete="off"></div>
    <div class="dcats" role="tablist">${cats.map(c => `<button role="tab" class="dcat ${c === dCat ? 'on' : ''}" aria-selected="${c === dCat}" data-dcat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <p class="muted" style="margin:10px 0">${list.length} palabra${list.length === 1 ? '' : 's'}</p>
    <ul class="dlist">${list.map(e => `<li><button class="dword" data-en="${esc(e.en)}" aria-label="Escuchar ${esc(e.en)}">
      ${SWATCH[e.en] ? `<i class="sw" style="background:${SWATCH[e.en]}"></i>` : ''}<span class="den">${esc(e.en)}</span>${icon('vol')}</button>
      <span class="des">${esc(e.es)}</span><span class="dpr">se dice «${esc(e.pr)}»</span>
      ${e.exEn ? `<span class="dex"><button class="small-btn" data-en="${esc(e.exEn)}">${icon('vol')} ${esc(e.exEn)}</button><br>${esc(e.exEs)}</span>` : ''}</li>`).join('') || '<li class="muted">No encontré esa palabra.</li>'}</ul>
    <div class="actions"><button class="btn" data-topic="ingles">${icon('star')} Jugar con las palabras</button></div>
  </div>`;
  const inp = $('#dq'); if (inp && dQ) { inp.focus(); inp.setSelectionRange(dQ.length, dQ.length); }
}

/* ---------- signos de puntuación (guía) ---------- */
function viewSignos() {
  show('signos');
  setNote('Lee cada tarjeta y fíjate en los ejemplos. Lo marcado en color es lo importante.', 'Aprende');
  const m = s => esc(s).replace(/\[(.+?)\]/g, '<mark>$1</mark>');
  const card = (img, alt, h, body, ej, truco) => `<article class="gcard">${img ? `<img src="assets/signos/${img}.webp" alt="${alt}" width="120" height="120" loading="lazy">` : '<p class="gsym">´</p>'}<div><h3>${h}</h3>${body}${ej.map(e => `<p class="gej">${m(e)}</p>`).join('')}${truco ? `<p class="gtruco"><b>Truco:</b> ${truco}</p>` : ''}</div></article>`;
  main.innerHTML = `<div class="view guia">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2 class="ask">Los signos de puntuación</h2>
    ${card('punto', 'El punto, con carita feliz', 'El punto', '<p>El punto dice: <b>«aquí se acaba una idea»</b>. Al leer, haces una pausa larga.</p><ul><li>Va al <b>final de cada oración</b>.</li><li>Después del punto, la siguiente palabra empieza con <b>mayúscula</b>.</li><li>Los nombres de personas, mascotas y ciudades también llevan mayúscula.</li></ul>', ['[S]tella tiene hambre[.] [Q]uiere sus croquetas[.]', '[M]arian vive en [T]ijuana[.]'], 'si al leer en voz alta respiras y cambias de tema, ahí va un punto.')}
    ${card('coma', 'La coma, guiñando un ojo', 'La coma', '<p>La coma es una <b>pausa chiquita</b>. Sirve para no mezclar las cosas.</p><ul><li><b>En listas:</b> va entre las cosas, pero <b>no antes de la «y»</b>.</li><li><b>Cuando le hablas a alguien</b> por su nombre.</li></ul>', ['Compré manzanas[,] peras[,] uvas y plátanos.', 'Stella[,] ¡ven acá!'], 'donde haces una pausa cortita al leer, probablemente va una coma.')}
    ${card('', '', 'El acento', '<p>Todas las palabras tienen una sílaba que <b>suena más fuerte</b>. A veces esa sílaba lleva una rayita: el <b>acento</b>.</p><p>Di la palabra aplaudiendo cada sílaba y busca la que suena más fuerte: ca-<b>MIÓN</b>, <b>ÁR</b>-bol, <b>MÚ</b>-si-ca.</p>', ['¿[Qué] quieres? ¿[Dónde] está Stella?'], '«qué», «dónde», «cómo» y «cuántos» llevan acento cuando preguntan.')}
    ${card('interrogacion', 'Los signos de interrogación', 'Signos de interrogación ¿?', '<p>Se usan para <b>preguntar</b>. En español van al principio <b>y</b> al final; el de inicio va al revés.</p>', ['[¿]Vamos al parque[?]', '[¿]Cómo se llama tu gatita[?]'], 'si tu voz sube al final, es pregunta.')}
    ${card('exclamacion', 'Los signos de exclamación', 'Signos de exclamación ¡!', '<p>Se usan cuando algo se dice con <b>emoción</b>: alegría, sorpresa, enojo o susto.</p>', ['[¡]Qué bonito día[!]', '[¡]Miau[!]'], 'si lo dirías gritando o muy emocionada, lleva ¡!.')}
    <h3 class="gmas">Más signos</h3>
    <div class="gmini">${[
      ['suspensivos', 'Puntos suspensivos …', 'Son tres puntos. Dejan la idea en suspenso.', 'Abrí la caja y adentro había[…]'],
      ['dospuntos', 'Dos puntos :', 'Avisan que viene algo: una lista o lo que alguien dijo.', 'Traje tres cosas[:] lápiz, goma y regla.'],
      ['comillas', 'Comillas « »', 'Encierran las palabras exactas que dijo alguien.', 'Stella maulló como diciendo [«]¡quiero jugar![»]'],
      ['parentesis', 'Paréntesis ( )', 'Guardan un dato extra.', 'Mi gatita [(]se llama Stella[)] es muy traviesa.'],
      ['guion', 'Guion -', 'Une dos palabras o corta una palabra al final del renglón.', 'Comimos comida chino[-]mexicana.'],
      ['raya', 'Raya —', 'Marca quién habla en un diálogo.', '[—]Marian, ven a cenar [—]dijo mamá.'],
      ['puntoycoma', 'Punto y coma ;', 'Pausa más larga que la coma, más corta que el punto.', 'Llovió mucho[;] por eso no salimos.'],
      ['corchetes', 'Corchetes [ ]', 'Se parecen al paréntesis; se usan en libros y en matemáticas.', '2 × [3 + 4] = 14'],
    ].map(([n, t, d, e]) => `<article class="gmini__c"><img src="assets/signos/${n}.webp" alt="${t}" width="96" height="96" loading="lazy"><h4>${t}</h4><p>${d}</p><p class="gej">${n === 'corchetes' ? esc(e) : m(e)}</p></article>`).join('')}</div>
    <div class="actions"><button class="btn" data-topic="punt">${icon('pen')} Practicar puntuación</button></div>
  </div>`;
}

/* ---------- lectura de comprensión ---------- */
const LNIV = { 1: 'Fácil', 2: 'Intermedio', 3: 'Difícil', 4: 'Reto' };
const lectNivelMax = () => Math.min(4, Math.max(1, S.levels.lectura || 1));
function checkLectUnlock() {
  const lv = lectNivelMax(); if (lv >= 4) return false;
  const buenas = MD.lecturas.filter(l => l.nivel === lv && (S.lect[l.id]?.best || 0) >= 3).length;
  if (buenas >= 2) { S.levels.lectura = lv + 1; save(); return true; }
  return false;
}
function viewLecturas() {
  show('lecturas');
  const max = lectNivelMax();
  setNote(`Lee con calma. Si quieres, escucha a papá leerla. Después contesta 4 preguntas. Para abrir el siguiente nivel, saca 3 o 4 en dos lecturas.`, 'Lecturas');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="home">${icon('back')} Inicio</button></div>
    <h2 class="ask">Lecturas</h2>
    ${[1, 2, 3, 4].map(n => `<section class="lniv ${n > max ? 'locked' : ''}">
      <h3>${icon(n > max ? 'lock' : 'book')} Nivel ${n}: ${LNIV[n]}</h3>
      ${n > max ? '<p class="muted">Se abre cuando saques 3 o 4 aciertos en dos lecturas del nivel anterior.</p>' : ''}
      <div class="lcards">${MD.lecturas.filter(l => l.nivel === n).map(l => { const r = S.lect[l.id]; return `<button class="lcard" data-lect="${l.id}" ${n > max ? 'disabled' : ''}>
        <b>${esc(l.titulo)}</b><span>${l.texto.split(/\s+/).length} palabras</span>
        <span class="lstars">${r ? `${[1, 2, 3, 4].map(i => icon('star', 'i' + (i <= r.best ? ' on' : ''))).join('')}` : '<em>¡Nueva!</em>'}</span></button>`; }).join('')}</div>
    </section>`).join('')}
  </div>`;
}
let LR = null, lAudio = null;
function viewLectura(id) {
  const l = MD.lecturas.find(x => x.id === id); if (!l) return;
  if (l.nivel > lectNivelMax()) return;
  LR = { l, q: -1, tries: 0, ok: 0, first: 0, pts: 0, t0: Date.now(), res: [] };
  show('play');
  track('ronda', { tema: 'Lectura', nivel: l.nivel, total: 4 });
  setNote('Lee despacio. Si una palabra es difícil, sepárala en sílabas. Puedes escuchar a papá.', LNIV[l.nivel]);
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="lecturas">${icon('back')} Lecturas</button></div>
    <h2 class="ask">${esc(l.titulo)}</h2>
    <div class="stage"><button class="listen" data-act="lectAudio">${icon('vol')} Escuchar a papá</button></div>
    <div class="ltexto">${l.texto.split(/(?<=[.!?»])\s+/).map(s => `<span>${esc(s)}</span>`).join(' ')}</div>
    <div class="actions"><button class="btn lila" data-act="lectGo">${icon('check')} Ya lo leí: preguntas</button></div>
  </div>`;
}
function lectAudio(btn) {
  try { if (lAudio && !lAudio.paused) { lAudio.pause(); btn.classList.remove('playing'); return; } } catch {}
  lAudio = new Audio(`assets/lecturas/${LR.l.id}.mp3`); btn.classList.add('playing');
  LR.oyo = true;
  lAudio.onended = () => btn.classList.remove('playing');
  lAudio.play().catch(() => { btn.classList.remove('playing'); speak(LR.l.texto, { rate: .9, pitch: 1 }); });
}
function lectGo() {
  try { lAudio?.pause(); } catch {}
  const secs = (Date.now() - LR.t0) / 1000, words = LR.l.texto.split(/\s+/).length;
  // velocidad aproximada solo si no escuchó el audio y el tiempo es razonable
  if (!LR.oyo && secs > 10 && secs < 900) LR.ppm = Math.round(words / (secs / 60));
  LR.q = 0; lectQ();
}
function lectQ() {
  const l = LR.l, q = l.preguntas[LR.q]; LR.tries = 0;
  setNote(`Pregunta ${LR.q + 1} de 4 · ${esc(q.t)}. Si no te acuerdas, vuelve a leer arriba.`, 'Comprensión');
  main.innerHTML = `<div class="view">
    <div class="bar"><button class="back" data-act="lecturas">${icon('back')} Lecturas</button>
      <div class="dots">${[0, 1, 2, 3].map(i => `<i class="${LR.res[i] || (i === LR.q ? 'now' : '')}"></i>`).join('')}</div></div>
    <details class="lrel"><summary>Ver la lectura otra vez</summary><div class="ltexto sm">${esc(l.texto)}</div></details>
    <p class="qh">${esc(q.t)} <span>${LR.q + 1} de 4</span></p>
    <h2 class="ask">${esc(q.q)}</h2>
    <div class="choices">${q.ops.map((o, i) => `<button class="choice" data-lq="${i}">${esc(o)}</button>`).join('')}</div>
    <p class="feedback" id="fb" aria-live="polite"></p><div id="hint"></div>
    <div class="actions" id="acts"></div></div>`;
}
function lectAnswer(btn) {
  const l = LR.l, q = l.preguntas[LR.q], i = +btn.dataset.lq; if (LR.done) return;
  const st = (S.lstats[q.t] ||= { n: 0, first: 0 });
  if (i === q.a) {
    const pts = LR.tries === 0 ? 10 : 5;
    if (LR.tries === 0) { st.n++; st.first++; LR.first++; }
    LR.ok++; LR.pts += pts; S.points += pts; S.earned += pts; LR.res[LR.q] = LR.tries === 0 ? 'ok' : 'meh';
    btn.classList.add('ok'); main.querySelectorAll('.choice').forEach(b => b.disabled = true);
    save(); renderTools(); sfx('win'); react('happy'); say('correcto');
    track('respuesta', { tema: 'Lectura', hoja: LR.q + 1, op: `${l.titulo}: ${q.q}`, dio: q.ops[i], correcta: q.ops[q.a], ok: true, intento: LR.tries + 1, tipo: q.t });
    setFeedback(`${icon('check')} ¡Correcto! +${pts} puntos`, 'ok');
    LR.done = true; showActions(`<button class="btn lila" data-act="lectNext">${LR.q === 3 ? 'Terminar' : 'Siguiente'} ${icon('arrow')}</button>`);
  } else {
    if (LR.tries === 0) st.n++;
    LR.tries++; btn.classList.add('bad'); btn.disabled = true; addMiss('lectura', `${l.titulo}: ${q.t}`);
    track('respuesta', { tema: 'Lectura', hoja: LR.q + 1, op: `${l.titulo}: ${q.q}`, dio: q.ops[i], correcta: q.ops[q.a], ok: false, intento: LR.tries, tipo: q.t });
    sfx('oops'); react('sad');
    if (LR.tries >= 2) {
      LR.res[LR.q] = 'no'; LR.done = true; main.querySelectorAll('.choice').forEach(b => { b.disabled = true; if (+b.dataset.lq === q.a) b.classList.add('ok'); });
      setFeedback(`La respuesta era: <b>${esc(q.ops[q.a])}</b>`, 'no'); showHint('Vuelve a leer la lectura y busca dónde lo dice.');
      showActions(`<button class="btn lila" data-act="lectNext">${LR.q === 3 ? 'Terminar' : 'Siguiente'} ${icon('arrow')}</button>`);
    } else { say('intenta'); setFeedback('¡Casi! Vuelve a leer y elige otra.', 'no'); showHint(q.t === 'Idea principal' ? 'La idea principal habla de <b>toda</b> la historia, no solo de una parte.' : q.t === '¿Por qué pasó?' ? 'Busca en la lectura la palabra «porque» o lo que pasó justo antes.' : 'La respuesta está escrita en la lectura. Abre «Ver la lectura otra vez».'); }
    save();
  }
}
function lectNext() {
  LR.done = false;
  if (LR.q < 3) { LR.q++; lectQ(); return; }
  const l = LR.l, prev = S.lect[l.id] || { best: 0, tries: 0, ppm: [] };
  prev.best = Math.max(prev.best, LR.ok); prev.tries++; prev.at = Date.now();
  if (LR.ppm) prev.ppm = [...(prev.ppm || []), LR.ppm].slice(-5);
  S.lect[l.id] = prev;
  S.lectLast = [...(S.lectLast || []), Math.round(LR.first / 4 * 100)].slice(-12);
  S.hist.push({ at: Date.now(), topic: 'lectura', n: 4, first: LR.first, ok: LR.ok, pts: LR.pts }); S.hist = S.hist.slice(-400);
  const up = checkLectUnlock(); save();
  track('fin', { tema: 'Lectura', aciertos: LR.ok, primera: LR.first, ganados: LR.pts, total: 4 });
  sfx('fanfare'); confetti(); react('happy'); say(up ? 'nivel' : LR.first === 4 ? 'perfecta' : 'ronda');
  setNote(up ? `¡Abriste el nivel <b>${LNIV[lectNivelMax()]}</b> de lecturas!` : 'Leer todos los días te hace leer mejor y más rápido.', '¡Terminaste!');
  main.innerHTML = `<div class="view done">
    <p class="qh" style="justify-content:center">${esc(l.titulo)}</p>
    <h2>${LR.ok === 4 ? '¡Entendiste todo!' : LR.ok >= 3 ? '¡Muy bien leído!' : '¡Bien hecho, Marian!'}</h2>
    <div class="done__pts">+${LR.pts}</div>
    <p class="muted">${LR.ok} de 4 correctas · ${LR.first} a la primera</p>
    <div class="field" style="text-align:left;margin-top:22px"><label for="labierta">Pregunta para pensar (+5 puntos): ${esc(l.abierta)}</label>
      <textarea id="labierta" maxlength="500" placeholder="Escribe con tus palabras…"></textarea></div>
    <p class="feedback" id="fb" aria-live="polite"></p>
    <div class="actions"><button class="btn menta" data-act="lectAbierta">${icon('check')} Mandar mi respuesta</button><button class="btn ghost" data-act="lecturas">Otra lectura</button></div>
  </div>`;
}
function lectAbierta() {
  const t = ($('#labierta')?.value || '').trim();
  if (t.split(/\s+/).length < 4) { setFeedback('Escribe por lo menos una oración completa (4 palabras o más).', 'no'); return; }
  const r = S.lect[LR.l.id]; const first = !r.abierta;
  r.abierta = t.slice(0, 500); r.preg = LR.l.abierta;
  if (first) { S.points += 5; S.earned += 5; }
  save(); renderTools(); sfx('coins');
  track('lectura', { titulo: LR.l.titulo, pregunta: LR.l.abierta, abierta: t, ganados: first ? 5 : 0 });
  setFeedback(first ? `${icon('check')} ¡Gracias! +5 puntos. Papá y mamá la van a leer.` : `${icon('check')} ¡Guardada! Papá y mamá la van a leer.`, 'ok');
  const b = main.querySelector('[data-act="lectAbierta"]'); if (b) b.disabled = true;
}

/* ---------- clima de la semana en Tijuana ---------- */
const WX = c => c === 0 ? ['☀️', 'Soleado'] : c <= 2 ? ['🌤️', 'Algo nublado'] : c === 3 ? ['☁️', 'Nublado'] : c <= 48 ? ['🌫️', 'Neblina'] : c <= 57 ? ['🌦️', 'Llovizna'] : c <= 67 ? ['🌧️', 'Lluvia'] : c <= 77 ? ['❄️', 'Nieve'] : c <= 82 ? ['🌦️', 'Chubascos'] : ['⛈️', 'Tormenta'];
let clima = null;
async function loadClima() {
  if (!LIVE) return;
  try { const r = await fetch('/api/clima'); if (r.ok) { clima = await r.json(); paintClima(); } } catch {}
}
function climaHTML() {
  if (!clima?.daily) return '';
  const d = clima.daily, cur = clima.current;
  const consejo = (() => { const p = d.precipitation_probability_max?.[0] ?? 0, t = d.temperature_2m_min?.[0] ?? 15; return p >= 50 ? '¡Lleva paraguas hoy!' : t <= 9 ? 'Hace frío: ponte chamarra.' : (d.temperature_2m_max?.[0] ?? 20) >= 28 ? 'Hace calor: toma mucha agua.' : '¡Buen día para salir a jugar!'; })();
  return `<section class="clima glass" aria-label="Clima de la semana en Tijuana">
    <div class="clima__hoy"><span class="clima__ico">${WX(cur?.weather_code ?? d.weather_code[0])[0]}</span><div><b>${Math.round(cur?.temperature_2m ?? d.temperature_2m_max[0])}°C</b><span>Tijuana ahorita · ${WX(cur?.weather_code ?? d.weather_code[0])[1]}</span><small>${consejo}</small></div></div>
    <ol class="clima__dias">${d.time.map((t, i) => { const dt = new Date(t + 'T12:00'); return `<li${i === 0 ? ' class="hoy"' : ''}><span>${i === 0 ? 'Hoy' : dt.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '')}</span><i aria-hidden="true">${WX(d.weather_code[i])[0]}</i><b>${Math.round(d.temperature_2m_max[i])}°</b><small>${Math.round(d.temperature_2m_min[i])}°</small>${d.precipitation_probability_max?.[i] >= 30 ? `<em>💧${d.precipitation_probability_max[i]}%</em>` : ''}<span class="sr">${WX(d.weather_code[i])[1]}</span></li>`; }).join('')}</ol>
  </section>`;
}
function paintClima() { const b = $('#climaBox'); if (b) b.innerHTML = climaHTML(); }

/* ---------- diccionario del día: una palabra en español y una en inglés (con voz) ---------- */
const diaN = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)); };
function palabrasDelDia() {
  const es = MD.palabrasEs || [], clips = new Set(MD.enClips || []);
  const en = (MD.palabrasEn || []).filter(w => clips.has(w[0]));
  const n = diaN();
  return { es: es.length ? es[n % es.length] : null, en: en.length ? en[(n * 7) % en.length] : null };
}
function diccDiaHTML() {
  const { es, en } = palabrasDelDia(); if (!es && !en) return '';
  return `<section class="dicdia glass" aria-label="Diccionario del día">
    <h2 class="dicdia__h">${icon('book')} Palabras del día <small>${new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}</small></h2>
    <div class="dicdia__grid">
      ${es ? `<article class="dword-d">
        <p class="dword-d__lang">Español</p>
        <h3>${esc(es.p)} <small>${esc(es.cat)}</small></h3>
        <p><b>Significa:</b> ${esc(es.def)}</p>
        <p class="dword-d__ej">«${esc(es.ej)}»</p>
        <button class="small-btn" data-act="palEs">${icon('vol')} Escuchar a papá</button></article>` : ''}
      ${en ? `<article class="dword-d en">
        <p class="dword-d__lang">Inglés</p>
        <h3>${esc(en[0])} <small>se dice «${esc(en[1])}»</small></h3>
        <p><b>Significa:</b> ${esc(en[2])}</p>
        <p class="dword-d__ej">«${esc(en[3])}» <span>${esc(en[4])}</span></p>
        <div class="dword-d__acts"><button class="small-btn" data-en="${esc(en[0])}">${icon('vol')} Palabra</button><button class="small-btn" data-en="${esc(en[3])}">${icon('vol')} Oración</button></div></article>` : ''}
    </div></section>`;
}
let palAudio = null;
function palEs() {
  const { es } = palabrasDelDia(); if (!es) return;
  try { palAudio?.pause(); } catch {}
  palAudio = new Audio(`assets/palabras/${es.audio}`);
  palAudio.play().catch(() => speak(`${es.p}. ${es.def} Por ejemplo: ${es.ej}`, { rate: .9, pitch: 1.1 }));
}

/* ---------- notas curiosas (2.5 puntos por contestar bien) ---------- */
const NOTAS = [
  { id: 'pulpo', img: { src: 'assets/notas/pulpo.webp', w: 500, h: 500, tipo: 'Foto', autor: 'Diego Delso', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Pulpo_com\u00fan_(Octopus_vulgaris),_Parque_natural_de_la_Arr\u00e1bida,_Portugal,_2020-07-21,_DD_33.jpg' }, cat: 'Animales', e: '🐙', t: 'El pulpo tiene tres corazones', x: 'El pulpo tiene tres corazones. Dos de ellos mandan la sangre a sus branquias, que son las partes con las que respira bajo el agua. El tercero manda la sangre a todo su cuerpo. Y algo más: ¡su sangre es azul! Eso pasa porque tiene cobre en lugar de hierro.',
    q: '¿Cuántos corazones tiene el pulpo?', ops: ['Uno', 'Tres', 'Ocho'], a: 1 },
  { id: 'gatos', img: { src: 'assets/notas/gatos.webp', w: 500, h: 500, tipo: 'Foto', autor: 'Umberto Salvagnin', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Sleeping_cat_on_her_back.jpg' }, cat: 'Animales', e: '🐱', t: 'Los gatos duermen muchísimo', x: 'Los gatos duermen entre 12 y 16 horas al día, ¡más de la mitad del día! Duermen tanto para guardar energía, porque son cazadores: necesitan fuerza para correr y saltar rápido. Muchas veces duermen a ratitos, por eso parece que siempre están tomando una siesta.',
    q: '¿Para qué duermen tanto los gatos?', ops: ['Porque están aburridos', 'Para guardar energía', 'Porque no tienen hambre'], a: 1 },
  { id: 'venus', img: { src: 'assets/notas/venus.webp', w: 500, h: 500, tipo: 'Foto', autor: 'NASA/JPL-Caltech', lic: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:PIA23791-Venus-RealAndEnhancedContrastViews-20200608_(cropped).jpg' }, cat: 'Espacio', e: '🪐', t: 'En Venus un día dura más que un año', x: 'Venus gira sobre sí mismo muy, muy despacio: tarda 243 días de la Tierra en dar una vuelta. Pero le da la vuelta completa al Sol en 225 días. Por eso, en Venus, ¡un día dura más que un año! Además es el planeta más caliente del sistema solar.',
    q: '¿Qué dura más en Venus?', ops: ['Un día', 'Un año', 'Una hora'], a: 0 },
  { id: 'luna', img: { src: 'assets/notas/luna.webp', w: 500, h: 475, tipo: 'Foto', autor: 'Gregory H. Revera', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg' }, cat: 'Espacio', e: '🌙', t: 'La Luna no tiene luz propia', x: 'La Luna no hace su propia luz. Brilla porque le llega la luz del Sol y la refleja, como un espejo. Por eso la vemos de diferentes formas: llena, media o casi invisible. Depende de cuánta parte iluminada por el Sol podemos ver desde la Tierra.',
    q: '¿Por qué brilla la Luna?', ops: ['Tiene focos', 'Refleja la luz del Sol', 'Está muy caliente'], a: 1 },
  { id: 'corazon', img: { src: 'assets/notas/corazon.webp', w: 500, h: 714, tipo: 'Ilustración', autor: 'Mikael Häggström', lic: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:Surface_anatomy_of_the_heart.svg' }, cat: 'Cuerpo humano', e: '❤️', t: 'El corazón: una bomba que no descansa', x: 'Tu corazón es un músculo del tamaño de tu puño. Su trabajo es bombear la sangre para que llegue a todo tu cuerpo. La sangre lleva oxígeno y alimento a cada parte. Late unas 100 mil veces al día, ¡incluso cuando duermes! Cuando corres, late más rápido porque tus músculos necesitan más oxígeno.',
    q: '¿Cuál es el trabajo del corazón?', ops: ['Pensar', 'Bombear la sangre', 'Digerir la comida'], a: 1 },
  { id: 'pulmones', img: { src: 'assets/notas/pulmones.webp', w: 500, h: 569, tipo: 'Ilustración', autor: 'Mariana Ruiz (LadyofHats)', lic: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Respiratory_system_complete_gl.svg' }, cat: 'Cuerpo humano', e: '🫁', t: 'Los pulmones: globos que respiran', x: 'Cuando respiras, el aire entra por tu nariz y llega a tus pulmones. Ahí, el oxígeno del aire pasa a tu sangre. Y cuando sacas el aire, sale lo que tu cuerpo ya no necesita. Los pulmones tienen millones de bolsitas chiquititas llamadas alvéolos, que se inflan como globitos.',
    q: '¿Qué pasa a tu sangre en los pulmones?', ops: ['El oxígeno', 'La comida', 'El agua'], a: 0 },
  { id: 'estomago', img: { src: 'assets/notas/estomago.webp', w: 500, h: 707, tipo: 'Ilustración', autor: 'Mariana Ruiz y Jmarchn', lic: 'Dominio público', url: 'https://commons.wikimedia.org/wiki/File:Digestive_system_diagram_en.svg' }, cat: 'Cuerpo humano', e: '🍎', t: '¿Qué hace tu estómago con la comida?', x: 'Cuando comes, la comida baja por un tubo hasta tu estómago. El estómago es como una bolsa que se mueve y mezcla la comida con jugos muy fuertes. Así la deshace hasta dejarla como una papilla. Después pasa a los intestinos, que toman lo bueno para darle energía a tu cuerpo.',
    q: '¿Qué hace el estómago con la comida?', ops: ['La deshace y la mezcla', 'La guarda para siempre', 'La convierte en aire'], a: 0 },
  { id: 'cerebro', img: { src: 'assets/notas/cerebro.webp', w: 500, h: 500, tipo: 'Ilustración', autor: 'Autor desconocido', lic: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Brain-diagram-pink-6289600.svg' }, cat: 'Cuerpo humano', e: '🧠', t: 'El cerebro: el jefe de tu cuerpo', x: 'Tu cerebro está dentro de tu cabeza, protegido por el cráneo. Es el jefe: manda mensajes a todo tu cuerpo por unos cables llamados nervios. Así mueves las manos, ves, oyes y aprendes. Cada vez que practicas algo, como leer o sumar, tu cerebro se hace más fuerte en eso.',
    q: '¿Cómo manda mensajes el cerebro a tu cuerpo?', ops: ['Por los nervios', 'Por la sangre', 'Por el cabello'], a: 0 },
];
function notasSemana() {
  const w = Math.floor((Date.now() / 864e5 + 3) / 7); // cambian cada lunes
  const by = c => NOTAS.filter(n => n.cat === c);
  const an = by('Animales'), es = by('Espacio'), cu = by('Cuerpo humano');
  return [an[w % an.length], es[w % es.length], cu[(2 * w) % cu.length], cu[(2 * w + 1) % cu.length]];
}
function notasHTML() {
  return `<div class="sec-h"><h2>Notas curiosas</h2><p>Lee y contesta: 2.5 puntos cada una</p></div>
  <div class="notas">${notasSemana().map(n => { const d = S.notas[n.id]; return `<button class="nota glass ${d ? 'hecha' : ''}" data-nota="${n.id}">
    <img class="nota__img ${n.img.tipo === 'Foto' ? '' : 'ilus'}" src="${n.img.src}" alt="" width="${n.img.w}" height="${n.img.h}" loading="lazy" decoding="async">
    <span class="nota__cat">${n.e} ${n.cat}</span><b>${esc(n.t)}</b>
    <span class="nota__st">${d ? `${icon('check')} ¡Ganaste 2.5!` : `${icon('book')} Leer`}</span></button>`; }).join('')}</div>`;
}
let notaT = null;
function openNota(id) {
  const n = NOTAS.find(x => x.id === id); if (!n) return;
  const d = S.notas[id];
  openModal(`<div class="notam"><figure class="notam__fig"><img src="${n.img.src}" alt="${esc(n.t)}" width="${n.img.w}" height="${n.img.h}">
    <figcaption>${n.img.tipo}: ${esc(n.img.autor)} · ${esc(n.img.lic)} · <a href="${n.img.url}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>
    <p class="nota__cat">${n.e} ${n.cat}</p><h2>${esc(n.t)}</h2>
    <p class="notam__x">${esc(n.x)}</p>
    <button class="small-btn" data-act="notaLeer" data-id="${n.id}">${icon('vol')} Escuchar</button>
    <h3>${esc(n.q)}</h3>
    <div class="choices sm">${n.ops.map((o, i) => `<button class="choice" data-nq="${i}" data-id="${n.id}" ${d ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
    <p class="feedback ${d ? 'ok' : ''}" id="nfb" aria-live="polite">${d ? `${icon('check')} Ya la contestaste: ${esc(n.ops[n.a])}` : ''}</p>
    <div class="actions"><button class="btn ghost sm" data-act="closeModal">Cerrar</button></div></div>`);
  if (!d) notaT = { id, tries: 0 };
}
function notaAnswer(btn) {
  const n = NOTAS.find(x => x.id === btn.dataset.id); if (!n || S.notas[n.id]) return;
  const i = +btn.dataset.nq, T0 = (notaT && notaT.id === n.id) ? notaT : (notaT = { id: n.id, tries: 0 });
  if (i === n.a) {
    S.notas[n.id] = { at: Date.now(), first: T0.tries === 0 };
    S.points += 2.5; S.earned += 2.5; notaT = null;
    S.hist.push({ at: Date.now(), topic: 'notas', n: 1, first: T0.tries === 0 ? 1 : 0, ok: 1, pts: 2.5 });
    save(); renderTools(); sfx('coins'); react('happy'); say('correcto');
    btn.classList.add('ok'); document.querySelectorAll('[data-nq]').forEach(b => b.disabled = true);
    $('#nfb').className = 'feedback ok'; $('#nfb').innerHTML = `${icon('check')} ¡Correcto! +2.5 puntos`;
    track('noticia', { titulo: n.t, pregunta: n.q, dio: n.ops[i], ok: true, intento: T0.tries + 1, ganados: 2.5 });
    if (document.body.dataset.view === 'home') { const box = $('#notasBox'); if (box) box.innerHTML = notasHTML(); }
  } else {
    T0.tries++; btn.classList.add('bad'); btn.disabled = true; sfx('oops');
    $('#nfb').className = 'feedback no'; $('#nfb').textContent = 'Mmm, no. Vuelve a leer la nota y elige otra.';
    track('noticia', { titulo: n.t, pregunta: n.q, dio: n.ops[i], ok: false, intento: T0.tries });
  }
}

/* ---------- botón GUARDAR: guarda el progreso y su diario ---------- */
function guardarBtn() {
  if ($('#guardarBtn')) return;
  const b = document.createElement('button');
  b.id = 'guardarBtn'; b.className = 'guardar'; b.dataset.act = 'guardar';
  b.innerHTML = `${icon('check')}<span>GUARDAR</span>`;
  b.setAttribute('aria-label', 'Guardar mi progreso y escribir cómo me fue');
  document.body.appendChild(b);
}
function guardarOpen() {
  const hoy = S.diario.filter(d => dayKey(new Date(d.at)) === dayKey()).pop();
  openModal(`<h2>Guardar mi día</h2>
    <p class="muted" style="margin-bottom:14px">Tus puntos se guardan. Cuéntanos cómo te fue:</p>
    <form class="form" id="diaForm" autocomplete="off">
      <div class="field"><label for="dFacil">1. ¿Qué se te hizo más fácil?</label><textarea id="dFacil" maxlength="400" rows="2" required>${esc(hoy?.facil || '')}</textarea></div>
      <div class="field"><label for="dReto">2. ¿Qué se te hizo un reto?</label><textarea id="dReto" maxlength="400" rows="2" required>${esc(hoy?.reto || '')}</textarea></div>
      <div class="field"><label for="dGracias">3. ¿Por qué estás agradecida el día de hoy?</label><textarea id="dGracias" maxlength="400" rows="2" required>${esc(hoy?.gracias || '')}</textarea></div>
      <p class="err" id="dErr" aria-live="polite"></p>
      <div class="actions"><button class="btn menta" type="submit">${icon('check')} GUARDAR</button><button class="btn ghost sm" type="button" data-act="closeModal">Todavía no</button></div>
    </form>`);
  setTimeout(() => $('#dFacil')?.focus(), 80);
}
async function guardarDia(e) {
  e.preventDefault();
  const v = id => ($(id)?.value || '').trim();
  const facil = v('#dFacil'), reto = v('#dReto'), gracias = v('#dGracias');
  if (facil.length < 2 || reto.length < 2 || gracias.length < 2) { $('#dErr').textContent = 'Contesta las tres preguntas, aunque sea con pocas palabras.'; return; }
  const entry = { at: Date.now(), day: dayKey(), facil, reto, gracias, pts: ptsHoy() };
  const i = S.diario.findIndex(d => d.day === entry.day);
  if (i >= 0) S.diario[i] = entry; else S.diario.push(entry);
  S.diario = S.diario.slice(-120);
  save();
  track('reflexion', { facil, reto, gracias });
  const ok = await pushCloud(true);
  closeModal(); sfx('fanfare'); confetti(); react('happy');
  setNote(ok ? '¡Listo! Tu progreso quedó guardado en la nube. Papá y mamá ya pueden ver tu día.' : 'Tu progreso quedó guardado en este dispositivo. Cuando haya internet se sube a la nube.', '¡Guardado!');
  if (document.body.dataset.view === 'home') toast(ok ? '¡Guardado! 💖' : 'Guardado en este dispositivo');
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

/* ---------- progreso en la nube (el mismo en cualquier dispositivo) ---------- */
let pushT = null;
function schedulePush() { if (!LIVE) return; clearTimeout(pushT); pushT = setTimeout(() => pushCloud(false), 4000); }
async function pushCloud(force) {
  if (!LIVE) return false;
  try {
    const body = JSON.stringify({ estado: S });
    const r = await fetch('/api/progreso', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: body.length < 60000 });
    return r.ok;
  } catch { return false; }
}
async function pullCloud() {
  if (!LIVE) return;
  try {
    const r = await fetch('/api/progreso', { cache: 'no-store' }); if (!r.ok) return;
    const { estado } = await r.json();
    if (estado && (estado.savedAt || 0) > (S.savedAt || 0) && estado.resetV === S.resetV) {
      const keepPin = S.settings.pin;
      S = Object.assign(structuredClone(DEFAULT), estado);
      S.settings = Object.assign({}, DEFAULT.settings, estado.settings, { pin: estado.settings?.pin || keepPin });
      S.levels = Object.assign({}, DEFAULT.levels, estado.levels);
      S.cuaderno = Object.assign({}, DEFAULT.cuaderno, estado.cuaderno);
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
      if (document.body.dataset.view === 'home') viewHome(); else renderTools();
    } else if (!estado || (S.savedAt || 0) > (estado.savedAt || 0)) pushCloud(false);
  } catch {}
}

/* ---------------- confetti ---------------- */
function confetti() {
  if (reduced) return;
  const b = $('#burst'), cols = ['var(--rosa)', 'var(--lila)', 'var(--durazno)', 'var(--menta)', 'var(--oro)', 'var(--rosa-medio)'];
  b.innerHTML = Array.from({ length: 70 }, (_, i) => {
    const heart = i % 7 === 0;
    return `<i class="${heart ? 'h' : ''}" style="left:${rnd(0, 100)}%;background:${pick(cols)};--x:${rnd(-140, 140)}px;--r:${rnd(-720, 720)}deg;--t:${(rnd(140, 260) / 100).toFixed(2)}s;animation-delay:${rnd(0, 300)}ms">${heart ? pick(['💖', '💜', '🐾', '⭐']) : ''}</i>`;
  }).join('');
  clearTimeout(b._t); b._t = setTimeout(() => b.innerHTML = '', 3200);
}

/* ---------------- eventos ---------------- */
document.addEventListener('click', e => {
  const td = e.target.closest('.td'); if (td) { runTD(td, true, 700); return; }
  const t = e.target.closest('button, [data-act]'); if (!t) return;
  try { actx().resume?.(); } catch {}
  if (t.dataset.topic) return startRound(t.dataset.topic);
  if (t.dataset.choice != null) return pickChoice(t);
  if (t.dataset.num != null) return numKey(t.dataset.num);
  if (t.dataset.lq != null) return lectAnswer(t);
  if (t.dataset.nq != null) return notaAnswer(t);
  if (t.dataset.lect) return viewLectura(t.dataset.lect);
  if (t.dataset.nota) return openNota(t.dataset.nota);
  if (t.dataset.dcat) { dCat = t.dataset.dcat; return viewDicc(); }
  if (t.dataset.en) { const b = t; b.classList.add('playing'); setTimeout(() => b.classList.remove('playing'), 1200); return speakEn(t.dataset.en); }
  if (t.dataset.pick != null) return pickFalta(t);
  if (t.dataset.syl != null) return tapSyl(+t.dataset.syl);
  if (t.dataset.slot != null) return tapSlot(+t.dataset.slot);
  if (t.dataset.key) return key(t.dataset.key);
  if (t.dataset.w != null) return tapWord(+t.dataset.w);
  if (t.dataset.lw != null) return tapLine(+t.dataset.lw);
  if (t.dataset.pin != null) return pinKey(t.dataset.pad, t.dataset.pin, t.dataset.pad === 'ppin' ? () => { unlocked = true; viewParent(); } : cuadernoStars);
  if (t.dataset.cstars) return cuadernoDone(+t.dataset.cstars);
  if (t.dataset.paylocal) { const v = S.vales.find(v => v.code === t.dataset.paylocal); if (v) { v.paid = true; save(); viewParent(); } return; }
  switch (t.dataset.act) {
    case 'home': try { lAudio?.pause(); } catch {} if (R && document.body.dataset.view === 'play' && R.res.length) track('fin', { tema: TOPICS[R.topic].name, aciertos: R.res.filter(r => r !== 'no').length, primera: R.first, ganados: R.gained, total: R.items.length, salio: true }); R = null; return viewHome();
    case 'robux': return viewRobux();
    case 'lecturas': try { lAudio?.pause(); } catch {} return viewLecturas();
    case 'lectAudio': return lectAudio(t);
    case 'lectGo': return lectGo();
    case 'lectNext': return lectNext();
    case 'lectAbierta': return lectAbierta();
    case 'signos': return viewSignos();
    case 'dicc': return viewDicc();
    case 'palEs': return palEs();
    case 'guardar': return guardarOpen();
    case 'notaLeer': { const n = NOTAS.find(x => x.id === t.dataset.id); if (n) speak(n.t + '. ' + n.x, { rate: .92, pitch: 1.1 }); return; }
    case 'redeem': return redeem();
    case 'parent': return viewParent();
    case 'sound': S.settings.sound = !S.settings.sound; save(); renderTools(); return;
    case 'next': return next();
    case 'hear': { const x = it(); const b = t; b.classList.add('playing'); const u = sayWord(x.kind === 'oracion' ? x.text : x.word); if (u) u.onend = () => b.classList.remove('playing'); setTimeout(() => b.classList.remove('playing'), 3000); return; }
    case 'slow': return sayWord(it().word, true);
    case 'traceOk': return checkTrace();
    case 'traceClear': return clearTrace();
    case 'traceRetry': return retryTrace();
    case 'cuaderno': return cuadernoStart();
    case 'otroReto': S.cuaderno.idx++; save(); sfx('pop'); return viewHome();
    case 'closeModal': return closeModal();
    case 'reset1': if (t.dataset.sure) { const keep = S.settings; S = structuredClone(DEFAULT); S.settings = keep; S.resetV = RESET_VERSION; save(); unlocked = false; return viewHome(); } t.dataset.sure = '1'; t.textContent = 'Toca otra vez para confirmar'; return;
  }
});
document.addEventListener('submit', e => { if (e.target.id === 'setForm') saveSettings(e); if (e.target.id === 'diaForm') guardarDia(e); });
document.addEventListener('input', e => { if (e.target.id === 'dq') { dQ = e.target.value; clearTimeout(window._dqT); window._dqT = setTimeout(viewDicc, 250); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (document.body.dataset.view !== 'play' || !R || e.target.closest('input,textarea,select')) return;
  const x = it(); if (!x) return;
  if (x.kind === 'num') {
    if (/^[0-9]$/.test(e.key)) { e.preventDefault(); numKey(e.key); }
    else if (e.key === 'Backspace') { e.preventDefault(); numKey('back'); }
    else if (e.key === 'Enter') { e.preventDefault(); if (R.solved) next(); else if (!$('#numOk')?.disabled) numKey('ok'); }
    return;
  }
  if (x.kind === 'dictado') {
    if (e.key === 'Backspace') { e.preventDefault(); key('back'); }
    else if (e.key === 'Enter') { e.preventDefault(); if (R.solved) next(); else if (!$('#kbOk')?.disabled) key('ok'); }
    else if (/^[a-zñáéíóúü]$/i.test(e.key)) { e.preventDefault(); key(e.key.toLowerCase()); }
  } else if (e.key === 'Enter' && R.solved && $('[data-act="next"]') && e.target === document.body) { e.preventDefault(); next(); }
});
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (R && it()?.kind === 'trazo' && T && !T.paths.length) setupTrace(T.text); }, 200); });

/* ---------------- arranque ---------------- */
$('#kitty').innerHTML = kittyHTML();
const start3d = () => window.Stella3D?.ready?.then(() => { mount3d(); }).catch(() => {});
if (window.Stella3D) start3d(); else window.addEventListener('stella3d', start3d, { once: true });
viewHome();
guardarBtn();
pullCloud();
track('abrir');
syncPagados();
let welcomed = false;
document.addEventListener('pointerdown', () => { if (welcomed) return; welcomed = true; sfx('meow'); }, { once: true });
setTimeout(() => { if (!welcomed && S.settings.voice) say('bienvenida'); }, 600);
})();
