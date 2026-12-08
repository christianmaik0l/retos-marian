// La página de Marian pregunta qué vales ya pagaron papá o mamá (solo los códigos).
import { getStore } from '@netlify/blobs';

export default async () => {
  const v = (await getStore({ name: 'marian', consistency: 'strong' }).get('vales', { type: 'json' })) || [];
  return Response.json(v.filter(x => x.paid).map(x => x.code), { headers: { 'cache-control': 'no-store' } });
};

export const config = { path: '/api/pagados' };
