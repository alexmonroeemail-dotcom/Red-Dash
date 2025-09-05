export const config = { runtime: 'edge' };
export default async function handler(req){
  const url = new URL(req.url);
  const base = url.origin;
  try{
    const r = await fetch(base + '/api/run', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        guidelines: process.env.CRON_GUIDELINES || 'Promote Red Scarf via Gmail, MailSuite, and KDP analytics.',
        prompt: process.env.CRON_PROMPT || 'Generate the next step in the campaign.'
      })
    });
    const j = await r.json();
    return new Response(JSON.stringify({status:'cron executed', result:j}), {status:200, headers:{'Content-Type':'application/json'}});
  }catch(e){
    return new Response(JSON.stringify({error:String(e)}), {status:500, headers:{'Content-Type':'application/json'}});
  }
}