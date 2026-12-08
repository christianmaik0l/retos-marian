// Progreso de Marian en la nube: el mismo en cualquier dispositivo.
// Se queda la copia más reciente (la página la manda al tocar GUARDAR y unos segundos después de cada cambio).
import { getStore } from '@netlify/blobs';

const LIMITE = 400_000; // bytes

export default async (req) => {
  const store = getStore({ name: 'marian', consistency: 'strong' });
  if (req.method === 'POST') {
    const txt = await req.text();
    if (txt.length > LIMITE) return Response.json({ error: 'Demasiado grande' }, { status: 413 });
    let body; try { body = JSON.parse(txt); } catch { return Response.json({ error: 'JSON inválido' }, { status: 400 }); }
    const e = body && body.estado;
    if (!e || typeof e !== 'object' || typeof e.points !== 'number' || !isFinite(e.points)) return Response.json({ error: 'Sin progreso' }, { status: 400 });
    const prev = await store.get('progreso', { type: 'json' });
    if (prev && (prev.savedAt || 0) > (e.savedAt || 0)) return Response.json({ ok: true, viejo: true });
    // el PIN de la página no se guarda en la nube
    const limpio = { ...e, settings: { ...(e.settings || {}), pin: undefined } };
    await store.setJSON('progreso', limpio);
    return Response.json({ ok: true });
  }
  const estado = await store.get('progreso', { type: 'json' });
  return Response.json({ estado: estado || null }, { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/progreso' };
