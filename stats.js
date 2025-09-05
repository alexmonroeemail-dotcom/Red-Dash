export const config = { runtime: 'edge' };
export default async function handler(){
  const stats = { calls: 0, emails: 0, lastRun: null, note: 'For persistence across deploys, switch to Vercel KV.' };
  return new Response(JSON.stringify(stats), {status:200, headers:{'Content-Type':'application/json'}});
}