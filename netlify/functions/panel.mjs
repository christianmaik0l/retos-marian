// Panel de papás: estado en vivo, historial, vales y reporte de avance. Protegido con PIN (variable PAPA_PIN).
import { getStore } from '@netlify/blobs';

export default async (req) => {
  const pin = process.env.PAPA_PIN || '2626';
  if (req.headers.get('x-pin') !== pin) return Response.json({ error: 'PIN incorrecto' }, { status: 401 });
  const store = getStore({ name: 'marian', consistency: 'strong' });

  if (req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    if (body.accion === 'pagar' && body.code) {
      const v = (await store.get('vales', { type: 'json' })) || [];
      const x = v.find(x => x.code === body.code); if (x) { x.paid = true; x.paidAt = Date.now(); }
      await store.setJSON('vales', v);
      return Response.json({ ok: true });
    }
    return Response.json({ error: 'Acción desconocida' }, { status: 400 });
  }

  const [estado, eventos, vales, progreso] = await Promise.all([
    store.get('estado', { type: 'json' }), store.get('eventos', { type: 'json' }),
    store.get('vales', { type: 'json' }), store.get('progreso', { type: 'json' }),
  ]);
  return Response.json({ ahora: Date.now(), estado: estado || {}, eventos: eventos || [], vales: vales || [], progreso: progreso || null },
    { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/panel' };
