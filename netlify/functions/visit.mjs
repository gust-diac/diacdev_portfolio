import {json,guard,body,clean,maskIp,ua,notify} from './_lib.mjs';
export const config={path:'/api/visit',rateLimit:{windowLimit:8,windowSize:60,aggregateBy:['ip','domain']}};
export default async(req,ctx)=>{
  const g=guard(req);if(g)return g;
  const b=await body(req);if(!b||b.consent!==true)return json({e:'bad'},400);
  const geo=ctx.geo||{},where=[geo.city,geo.subdivision&&geo.subdivision.code,geo.country&&geo.country.name].filter(Boolean).join(', ')||'?';
  const meta=where+' | IP '+maskIp(ctx.ip)+' | '+ua(req.headers.get('user-agent')||'')+' | '+clean(b.lang,10)+' | '+clean(b.tz,40)+' | '+clean(b.scr,12);
  const when=new Date().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'});let text;
  if(b.t==='hello'){
    if(b.website)return json({ok:true}); // honeypot: bots fill hidden fields
    const n=clean(b.name,60);if(!n)return json({e:'name'},400);
    text='👋 Novo contato no site ('+when+')\nNome: '+n+'\nContato: '+(clean(b.contact,100)||'-')+'\nRecado: '+(clean(b.msg,400)||'-')+'\n'+meta;
  }else if(b.t==='visit'){text='👀 Visita no site ('+when+')\n'+meta+'\nOrigem: '+(clean(b.ref,80)||'direto')}
  else return json({e:'bad'},400);
  const ok=await notify(text);return json({ok},ok?200:502)}
