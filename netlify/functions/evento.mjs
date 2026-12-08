// Recibe lo que hace Marian en la página y lo guarda (Netlify Blobs) para el panel de papás.
import { getStore } from '@netlify/blobs';

const MAX = 8000;
const TIPOS = new Set(['abrir', 'pulso', 'ronda', 'respuesta', 'pista', 'solucion', 'fin', 'canje', 'salir', 'cuaderno', 'lectura', 'noticia', 'reflexion']);
const LARGOS = new Set(['abierta', 'facil', 'reto', 'gracias', 'pregunta']);

export default async (req) => {
  if (req.method !== 'POST') return new Response('Solo POST', { status: 405 });
  let e;
  try { e = await req.json(); } catch { return new Response('JSON inválido', { status: 400 }); }
  if (!e || !TIPOS.has(e.t)) return new Response('Evento desconocido', { status: 400 });
  const store = getStore({ name: 'marian', consistency: 'strong' });
  const now = Date.now();
  const ev = { ...clean(e), at: now };

  const estado = (await store.get('estado', { type: 'json' })) || {};
  Object.assign(estado, { visto: now, vista: ev.vista ?? estado.vista, puntos: ev.puntos ?? estado.puntos });
  if (ev.t === 'ronda') Object.assign(estado, { tema: ev.tema, nivel: ev.nivel, total: ev.total, hoja: 1, rondaDesde: now, aciertos: 0 });
  if (ev.t === 'respuesta') { estado.hoja = ev.hoja; if (ev.ok) estado.aciertos = (estado.aciertos || 0) + 1; }
  if (ev.t === 'fin' || ev.t === 'salir') Object.assign(estado, { tema: null, hoja: null });
  if (ev.t === 'canje') { const v = (await store.get('vales', { type: 'json' })) || []; v.push({ code: ev.code, robux: ev.robux, at: now, paid: false }); await store.setJSON('vales', v); }
  await store.setJSON('estado', estado);

  if (ev.t !== 'pulso') {
    const list = (await store.get('eventos', { type: 'json' })) || [];
    list.push(ev);
    await store.setJSON('eventos', list.slice(-MAX));
  }
  return Response.json({ ok: true });
};

function clean(e) {
  const out = {};
  for (const [k, v] of Object.entries(e)) {
    if (typeof v === 'string') out[k] = v.slice(0, LARGOS.has(k) ? 600 : 200);
    else if (typeof v === 'number' || typeof v === 'boolean' || v === null) out[k] = v;
  }
  return out;
}

export const config = { path: '/api/evento' };
