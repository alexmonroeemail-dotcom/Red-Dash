export const config = { runtime: 'edge' };
export default async function handler(req){
  if(req.method!=='POST') return new Response(JSON.stringify({error:'Use POST'}),{status:405});
  const { guidelines, prompt } = await req.json();
  const messages = [
    {role:'system', content: guidelines || 'You are ChatGPT-5 helping promote the novel Red Scarf using Gmail, MailSuite, KDP.'},
    {role:'user', content: prompt || 'Draft a sample outreach email.'}
  ];
  try{
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+(process.env.OPENAI_API_KEY||'') },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-5', messages })
    });
    const j = await r.json();
    const output = j.choices?.[0]?.message?.content || '(no output)';
    const plan = '— Merge outputs into next-step plan (cloud) —';
    return new Response(JSON.stringify({ output, plan }), {status:200, headers:{'Content-Type':'application/json'}});
  }catch(e){
    return new Response(JSON.stringify({error:String(e)}),{status:500, headers:{'Content-Type':'application/json'}});
  }
}