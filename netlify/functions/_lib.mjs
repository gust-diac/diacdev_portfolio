export const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
// Only POST, JSON, same-origin (or ALLOWED_ORIGINS) requests get through.
export function guard(req){
  if(req.method!=='POST')return json({e:'method'},405);
  const o=req.headers.get('origin')||'',self=new URL(req.url).origin,ok=(process.env.ALLOWED_ORIGINS||'').split(',').map(x=>x.trim()).filter(Boolean);
  if(!o||(o!==self&&!ok.includes(o)))return json({e:'origin'},403);
  if(!(req.headers.get('content-type')||'').includes('application/json'))return json({e:'type'},415);
  return null}
export async function body(req,max=2000){const t=await req.text();if(t.length>max)return null;try{const j=JSON.parse(t);return j&&typeof j==='object'&&!Array.isArray(j)?j:null}catch{return null}}
// strips control/invisible/bidi chars, angle brackets and backticks; collapses whitespace; hard length cap
export const clean=(s,n)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e<>`]/g,' ').replace(/\s+/g,' ').trim().slice(0,n):'';
export const maskIp=ip=>!ip?'?':ip.includes(':')?ip.split(':').slice(0,3).join(':')+':xxxx':ip.split('.').slice(0,3).join('.')+'.xxx';
export function ua(u=''){const b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'?',o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':'?';return b+'/'+o+(/Mobi/.test(u)?' (mobile)':'')}
export async function notify(text){text=text.slice(0,1800);const e=process.env;let ok=false;
  if(e.TELEGRAM_BOT_TOKEN&&e.TELEGRAM_CHAT_ID){const r=await fetch('https://api.telegram.org/bot'+e.TELEGRAM_BOT_TOKEN+'/sendMessage',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:e.TELEGRAM_CHAT_ID,text,disable_web_page_preview:true}),signal:AbortSignal.timeout(6000)}).catch(()=>null);ok=ok||!!(r&&r.ok)}
  if(e.DISCORD_WEBHOOK_URL){const r=await fetch(e.DISCORD_WEBHOOK_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({content:text,allowed_mentions:{parse:[]}}),signal:AbortSignal.timeout(6000)}).catch(()=>null);ok=ok||!!(r&&r.ok)}
  return ok}
