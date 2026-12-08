/* Reporte de avance de Marian para papá y mamá.
   Se usa en la Zona de papás (dentro de la página) y en el panel en vivo (/papa).
   Recibe el progreso de Marian (lo que guarda la página) y explica, en palabras sencillas,
   en qué va bien, en qué necesita ayuda y cómo apoyarla en casa. */
(() => {
'use strict';

const AREAS = {
  trazo:     { name: 'Trazo de letras', grp: 'Escritura', que: 'Seguir la forma de las letras sin salirse.',
               tip: 'Practiquen 5 minutos de trazo en cuaderno de doble raya: que empiece en el punto de inicio y no levante el lápiz a media letra.' },
  silabas:   { name: 'Armar palabras', grp: 'Escritura', que: 'Unir sílabas para formar palabras.',
               tip: 'Jueguen a aplaudir las sílabas de palabras de la casa (ga-to, pe-lo-ta) y a inventar palabras nuevas cambiando una sílaba.' },
  falta:     { name: '¿Qué letra falta?', grp: 'Escritura', que: 'Reconocer cada sonido de una palabra y su letra.',
               tip: 'Que diga en voz alta cada sonido antes de escribir. Fíjense en las letras que más confunde (b/d, p/q, m/n, ll/y).' },
  dictado:   { name: 'Dictado', grp: 'Escritura', que: 'Escribir lo que escucha, letra por letra.',
               tip: 'Dicten 5 palabras al día, despacio y por sílabas. Después, que ella compare su palabra con la correcta y encierre la diferencia.' },
  oraciones: { name: 'Ordenar oraciones', grp: 'Escritura', que: 'Ordenar palabras para que la oración tenga sentido.',
               tip: 'Armen oraciones cortas con tarjetas (3 a 5 palabras): mayúscula al inicio y punto al final.' },
  punt:      { name: 'Puntuación y acentos', grp: 'Lectura y escritura', que: 'Usar punto, coma, mayúsculas, acentos y los signos ¿? ¡!.',
               tip: 'Repasen juntos la sección «Signos». Al leer en voz alta, que haga una pausa larga en cada punto y una cortita en cada coma.' },
  sumas:     { name: 'Sumas y restas', grp: 'Matemáticas', que: 'Sumar y restar, primero sin llevar y luego llevando.',
               tip: 'Practiquen con objetos (fichas, sopa de letras, popotes) antes del papel. En las restas, que cuente hacia atrás desde el número grande.' },
  valor:     { name: 'Centenas, decenas y unidades', grp: 'Matemáticas', que: 'Saber cuánto vale cada cifra según su lugar.',
               tip: 'Usen monedas o palitos: 1 = unidad, 10 = decena, 100 = centena. Que forme un número y diga cuántas centenas, decenas y unidades tiene.' },
  ingles:    { name: 'Inglés', grp: 'Inglés', que: 'Reconocer palabras en inglés y su significado.',
               tip: 'Abran el diccionario 5 minutos: escuchen la palabra, la repite en voz alta y la usa en una frase. Peguen etiquetas en inglés en cosas de la casa.' },
};
const LTIPOS = {
  'Detalle':        { name: 'Encontrar datos', que: 'Encontrar algo que el texto dice tal cual (quién, qué, cuántos, de qué color).',
                      tip: 'Si falla aquí, puede estar leyendo rápido. Que vuelva al texto y señale con el dedo dónde está la respuesta.' },
  '¿Qué pasó?':     { name: 'Qué pasó', que: 'Entender los hechos y el orden de la historia.',
                      tip: 'Después de leer, que cuente la historia con «primero…, después…, al final…».' },
  '¿Por qué pasó?': { name: 'Por qué pasó', que: 'Relacionar causa y efecto.',
                      tip: 'Pregunten seguido «¿por qué crees que pasó eso?» y que lo busque en el texto.' },
  'Idea principal': { name: 'Idea principal', que: 'Decir de qué trata todo el texto, no solo una parte.',
                      tip: 'Pídanle que diga en una sola oración de qué se trató la lectura, como si fuera el título.' },
};
const LNIV = { 1: 'Fácil', 2: 'Intermedio', 3: 'Difícil', 4: 'Reto' };

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (a, b) => b ? Math.round(a / b * 100) : null;
const dk = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const fecha = t => new Date(t).toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
const num = n => (Math.round(n * 10) / 10).toLocaleString('es-MX');

function semaforo(p, n) {
  if (p === null || n < 6) return { cls: 'gris', label: 'Pocos datos', txt: 'Todavía no hay suficientes ejercicios para saber.' };
  if (p >= 80) return { cls: 'verde', label: 'Fortaleza', txt: 'Lo hace bien casi siempre a la primera.' };
  if (p >= 60) return { cls: 'amarillo', label: 'En camino', txt: 'Lo va logrando, pero a veces necesita pistas.' };
  return { cls: 'rojo', label: 'Necesita apoyo', txt: 'Se equivoca seguido a la primera: aquí conviene practicar con ella.' };
}
function tendencia(arr) {
  if (!arr || arr.length < 4) return { s: '', t: '' };
  const k = Math.min(3, Math.floor(arr.length / 2));
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const a = avg(arr.slice(-k)), b = avg(arr.slice(-2 * k, -k)), d = a - b;
  if (d >= 8) return { s: '↗', t: 'mejorando' };
  if (d <= -8) return { s: '↘', t: 'bajó en las últimas rondas' };
  return { s: '→', t: 'estable' };
}

function html(S) {
  S = S || {};
  const stats = S.stats || {}, lstats = S.lstats || {}, lect = S.lect || {}, levels = S.levels || {};
  const hist = S.hist || [], diario = S.diario || [], notas = S.notas || {};
  const now = Date.now();

  // ---- por área
  const rows = Object.entries(AREAS).map(([k, a]) => {
    const s = stats[k] || {};
    const p = pct(s.first || 0, s.items || 0);
    return { k, a, s, p, sem: semaforo(p, s.items || 0), tr: tendencia(s.last), lv: levels[k] || 1 };
  });
  // lectura como área
  const lt = Object.values(lstats).reduce((o, v) => ({ n: o.n + (v.n || 0), first: o.first + (v.first || 0) }), { n: 0, first: 0 });
  const lp = pct(lt.first, lt.n);
  const lectRow = { k: 'lectura', a: { name: 'Comprensión lectora', grp: 'Lectura' }, s: { items: lt.n }, p: lp, sem: semaforo(lp, lt.n), tr: tendencia(S.lectLast), lv: levels.lectura || 1 };
  const all = [lectRow, ...rows];
  const conDatos = all.filter(r => r.sem.cls !== 'gris');
  const apoyo = conDatos.filter(r => r.sem.cls !== 'verde').sort((x, y) => x.p - y.p);
  const fuertes = conDatos.filter(r => r.sem.cls === 'verde').sort((x, y) => y.p - x.p);
  const sinPractica = all.filter(r => !(r.s.items));

  // ---- constancia (últimos 14 días)
  const dias = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(now - i * 864e5); dias.push({ k: dk(d), d }); }
  const porDia = {};
  for (const h of hist) { const k = dk(h.at); (porDia[k] ||= { n: 0, pts: 0 }); porDia[k].n += h.n || 0; porDia[k].pts += h.pts || 0; }
  for (const r of diario) { const k = dk(r.at); (porDia[k] ||= { n: 0, pts: 0 }).dia = true; }
  const activos7 = dias.slice(-7).filter(x => porDia[x.k]).length;
  const pts7 = dias.slice(-7).reduce((a, x) => a + (porDia[x.k]?.pts || 0), 0);

  // ---- lo que más le cuesta
  const miss = [];
  for (const [k, s] of Object.entries(stats)) for (const [op, n] of Object.entries(s.miss || {})) miss.push({ k, op, n });
  miss.sort((a, b) => b.n - a.n);

  // ---- lectura
  const lecturas = (window.MD?.lecturas || []);
  const ppms = Object.values(lect).flatMap(l => l.ppm || []).slice(-8);
  const ppm = ppms.length ? Math.round(ppms.reduce((a, b) => a + b, 0) / ppms.length) : null;
  const abiertas = Object.entries(lect).filter(([, l]) => l.abierta).map(([id, l]) => ({ id, ...l })).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 4);

  const area = r => `<div class="rep-area ${r.sem.cls}">
      <div class="rep-area__h"><b>${esc(r.a.name)}</b><span class="rep-tag ${r.sem.cls}">${r.sem.label}</span></div>
      <div class="rep-meter" role="img" aria-label="${r.p ?? 0}% a la primera"><span style="width:${r.p ?? 0}%"></span></div>
      <p class="rep-small">${r.p === null ? 'Sin ejercicios todavía' : `<b>${r.p}%</b> a la primera · ${r.s.items} ejercicios`}${r.tr.t ? ` · <span title="Tendencia">${r.tr.s} ${r.tr.t}</span>` : ''} · ${r.k === 'lectura' ? `nivel ${LNIV[r.lv] || r.lv}` : `nivel ${r.lv}`}</p>
    </div>`;

  return `<div class="rep">
  <section class="rep-sec">
    <h3>Resumen de la semana</h3>
    <div class="rep-kpis">
      <div><b>${activos7}/7</b><span>días que practicó</span></div>
      <div><b>${num(pts7)}</b><span>puntos ganados</span></div>
      <div><b>${diario.filter(d => now - d.at < 7 * 864e5).length}</b><span>veces que guardó su día</span></div>
      <div><b>${Object.keys(lect).length}/${lecturas.length || 12}</b><span>lecturas hechas</span></div>
    </div>
    <div class="rep-cal" aria-label="Últimos 14 días">${dias.map(x => { const v = porDia[x.k]; return `<span class="${v ? (v.n >= 15 ? 'hi' : 'on') : ''}" title="${fecha(x.d)}: ${v ? `${v.n} ejercicios, ${num(v.pts)} puntos` : 'no practicó'}">${x.d.getDate()}</span>`; }).join('')}</div>
    <p class="rep-small">Cada cuadrito es un día (los últimos 14). Más oscuro = practicó más. Lo ideal son 15 a 20 minutos casi todos los días.</p>
  </section>

  <section class="rep-sec">
    <h3>Cómo va en cada tema</h3>
    <p class="rep-small" style="margin-bottom:12px">El porcentaje es cuántos ejercicios resolvió <b>a la primera</b>, sin pistas. Es la mejor señal de lo que ya domina.
      <span class="rep-tag verde">Fortaleza</span> 80% o más · <span class="rep-tag amarillo">En camino</span> 60–79% · <span class="rep-tag rojo">Necesita apoyo</span> menos de 60%.</p>
    <div class="rep-grid">${all.map(area).join('')}</div>
  </section>

  <section class="rep-sec">
    <h3>Áreas de oportunidad</h3>
    ${apoyo.length ? `<ol class="rep-list">${apoyo.map(r => `<li><b>${esc(r.a.name)}</b> — ${r.p}% a la primera.
        ${r.k === 'lectura' ? 'Revisen abajo en qué tipo de pregunta se equivoca más.' : `<br><span class="rep-small">Qué mide: ${esc(r.a.que)}</span><br><span class="rep-tip">Cómo ayudarla: ${esc(r.a.tip)}</span>`}</li>`).join('')}</ol>`
      : conDatos.length ? '<p>¡Va muy bien en todo lo que ha practicado! Cuando un tema esté en verde, sube de nivel sola.</p>' : '<p>Todavía no hay suficientes ejercicios. Cuando haga algunas rondas aquí aparecerá dónde necesita apoyo.</p>'}
    ${fuertes.length ? `<p style="margin-top:12px"><b>Fortalezas:</b> ${fuertes.map(r => `${esc(r.a.name)} (${r.p}%)`).join(', ')}. Díganle lo bien que va: el reconocimiento la motiva.</p>` : ''}
    ${sinPractica.length ? `<p class="rep-small" style="margin-top:8px">Todavía no practica: ${sinPractica.map(r => esc(r.a.name)).join(', ')}.</p>` : ''}
  </section>

  <section class="rep-sec">
    <h3>Comprensión lectora</h3>
    <p class="rep-small" style="margin-bottom:12px">Cada lectura tiene 4 preguntas. Cada una mide una habilidad distinta.</p>
    <div class="rep-grid">${Object.entries(LTIPOS).map(([t, d]) => { const v = lstats[t] || {}; const p = pct(v.first || 0, v.n || 0); const sm = semaforo(p, (v.n || 0) * 2); return `<div class="rep-area ${sm.cls}">
      <div class="rep-area__h"><b>${d.name}</b><span class="rep-tag ${sm.cls}">${p === null ? 'Sin datos' : sm.label}</span></div>
      <div class="rep-meter"><span style="width:${p ?? 0}%"></span></div>
      <p class="rep-small">${p === null ? '' : `<b>${p}%</b> a la primera (${v.n} preguntas). `}${esc(d.que)}</p>
      ${p !== null && p < 75 ? `<p class="rep-tip">${esc(d.tip)}</p>` : ''}</div>`; }).join('')}</div>
    <p style="margin-top:12px">${ppm ? `Velocidad aproximada: <b>${ppm} palabras por minuto</b> (promedio de sus últimas lecturas; mide el tiempo que tuvo el texto en pantalla, así que es solo una guía). Si sube con las semanas, está leyendo con más fluidez.` : 'Todavía no hay lecturas para calcular su velocidad.'}</p>
    ${lecturas.length ? `<table class="rep-table"><thead><tr><th>Lectura</th><th>Nivel</th><th>Mejor resultado</th><th>Veces</th></tr></thead><tbody>${lecturas.map(l => { const r = lect[l.id]; return `<tr><td>${esc(l.titulo)}</td><td>${LNIV[l.nivel]}</td><td>${r ? `${r.best}/4` : '—'}</td><td>${r ? r.tries : 0}</td></tr>`; }).join('')}</tbody></table>` : ''}
    ${abiertas.length ? `<h4>Lo que escribió con sus palabras</h4><ul class="rep-quotes">${abiertas.map(a => `<li><span class="rep-small">${esc(a.preg || '')}</span><q>${esc(a.abierta)}</q></li>`).join('')}</ul>` : ''}
  </section>

  <section class="rep-sec">
    <h3>Lo que más se le dificulta</h3>
    ${miss.length ? `<p class="rep-small" style="margin-bottom:8px">Ejercicios donde se equivocó más veces. Son buenos para repasar en papel.</p>
      <table class="rep-table"><thead><tr><th>Ejercicio</th><th>Tema</th><th>Errores</th></tr></thead><tbody>${miss.slice(0, 10).map(m => `<tr><td>${esc(m.op)}</td><td>${esc(AREAS[m.k]?.name || (m.k === 'lectura' ? 'Comprensión lectora' : m.k))}</td><td>${m.n}</td></tr>`).join('')}</tbody></table>`
      : '<p>Todavía no hay errores repetidos.</p>'}
  </section>

  <section class="rep-sec">
    <h3>Su diario (botón GUARDAR)</h3>
    ${diario.length ? `<ul class="rep-diario">${diario.slice(-8).reverse().map(d => `<li><span class="rep-small">${fecha(d.at)}${d.pts ? ` · ${num(d.pts)} puntos ese día` : ''}</span>
        <p><b>Más fácil:</b> ${esc(d.facil)}</p><p><b>Un reto:</b> ${esc(d.reto)}</p><p><b>Agradecida por:</b> ${esc(d.gracias)}</p></li>`).join('')}</ul>
      <p class="rep-small" style="margin-top:8px">Lo que ella dice que fue «un reto» es muy valioso: compárenlo con las áreas de oportunidad de arriba y platíquenlo con ella.</p>`
      : '<p>Todavía no ha guardado su día. Al tocar GUARDAR escribe qué se le hizo fácil, qué fue un reto y por qué está agradecida.</p>'}
  </section>

  <section class="rep-sec">
    <h3>Notas curiosas</h3>
    ${Object.keys(notas).length ? `<p>Ha leído y contestado <b>${Object.keys(notas).length}</b> notas curiosas; ${Object.values(notas).filter(n => n.first).length} a la primera.</p>` : '<p>Todavía no contesta notas curiosas (están hasta abajo de la página y valen 2.5 puntos).</p>'}
  </section>
  </div>`;
}

const CSS = `.rep{display:grid;gap:22px;color:var(--ink,#2c1838)}
.rep h3{font-size:24px;margin:0 0 10px}.rep h4{font-size:18px;margin:16px 0 8px}
.rep-sec{padding-top:18px;border-top:2px dashed var(--grid,#f2d7e3)}
.rep-sec:first-child{padding-top:0;border-top:0}
.rep-small{font-size:15px;color:var(--ink-soft,#74587e)}
.rep-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:12px}
.rep-kpis div{background:var(--rosa-claro,#ffe3f0);border-radius:16px;padding:12px 14px;display:grid}
.rep-kpis b{font-size:26px;font-family:var(--font-hand,inherit)}.rep-kpis span{font-size:14px;color:var(--ink-soft,#74587e)}
.rep-cal{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-bottom:6px}
.rep-cal span{aspect-ratio:1;border-radius:8px;background:#f3e8ef;display:grid;place-items:center;font-size:12px;color:#9b8aa3}
.rep-cal span.on{background:#f5a8cb;color:#fff}.rep-cal span.hi{background:#d9487a;color:#fff}
.rep-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.rep-area{border:2px solid #eee;border-radius:16px;padding:12px 14px;background:#fff;display:grid;gap:6px;align-content:start}
.rep-area.verde{border-color:#bfe8dc}.rep-area.amarillo{border-color:#f7dc9a}.rep-area.rojo{border-color:#f4b1c4}
.rep-area__h{display:flex;justify-content:space-between;gap:8px;align-items:center}
.rep-tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;background:#eee;color:#555;white-space:nowrap}
.rep-tag.verde{background:#dcf5ee;color:#16705c}.rep-tag.amarillo{background:#fff1cc;color:#8a5a00}.rep-tag.rojo{background:#ffe0e8;color:#a8245a}
.rep-meter{height:10px;border-radius:999px;background:#f3e8ef;overflow:hidden}
.rep-meter span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#b39bff,#e64d92)}
.rep-area.verde .rep-meter span{background:#2fa38a}.rep-area.amarillo .rep-meter span{background:#e7a92b}.rep-area.rojo .rep-meter span{background:#e64d92}
.rep-tip{font-size:15px;background:#efe9ff;color:#3d2a7a;border-radius:12px;padding:8px 12px;display:inline-block;margin-top:4px}
.rep-list{margin:0;padding-left:22px;display:grid;gap:12px}
.rep-table{width:100%;border-collapse:collapse;font-size:15px;margin-top:10px}
.rep-table th,.rep-table td{text-align:left;padding:7px 8px;border-bottom:1px solid #f0e3ea}
.rep-table th{font-size:13px;color:var(--ink-soft,#74587e)}
.rep-quotes,.rep-diario{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.rep-quotes li,.rep-diario li{background:#fff7fb;border:1px solid #f2d7e3;border-radius:14px;padding:10px 14px;display:grid;gap:4px}
.rep-quotes q{font-family:var(--font-write,inherit);font-size:17px}`;
function css() { if (document.getElementById('rep-css')) return; const s = document.createElement('style'); s.id = 'rep-css'; s.textContent = CSS; document.head.appendChild(s); }

window.MarianReporte = { html: S => { css(); return html(S); }, AREAS, LTIPOS };
})();
