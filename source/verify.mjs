import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const require=createRequire('/home/claude/.npm-global/lib/node_modules/');const {chromium}=require('playwright');
const D=process.argv[2];
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml','.xml':'text/xml','.txt':'text/plain'};
const srv=http.createServer((q,res)=>{let u=q.url.split('?')[0];let f=D+u;if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f+='/index.html';if(fs.existsSync(f)){res.writeHead(200,{'content-type':MIME[path.extname(f)]||'x'});return res.end(fs.readFileSync(f))}res.writeHead(404,{'content-type':'text/html'});res.end(fs.readFileSync(D+'/404.html'))});
await new Promise(r=>srv.listen(0,r));const B='http://127.0.0.1:'+srv.address().port;
const b=await chromium.launch();const probs=[];
const sm=fs.readFileSync(D+'/sitemap.xml','utf8');const urls=[...sm.matchAll(/<loc>https:\/\/anlegerschaden\.li(\/[^<]*)<\/loc>/g)].map(m=>m[1]);
for(const mob of [false,true]){
 const ctx=await b.newContext({viewport:mob?{width:390,height:800}:{width:1280,height:900}});
 for(const u of urls){const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('requestfailed',r=>er.push('RF '+r.url()));p.on('response',r=>{if(r.status()>=400)er.push(r.status()+' '+r.url())});
  await p.goto(B+u);await p.waitForTimeout(u==='/'?300:120);
  const r=await p.evaluate(()=>({h1:document.querySelectorAll('h1').length,ow:document.documentElement.scrollWidth>innerWidth+1,ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>{try{JSON.parse(s.textContent);return 1}catch(e){return 0}}),bad:[...document.querySelectorAll("#app img")].filter(i=>i.complete&&!i.naturalWidth).length,txt:document.querySelector('#app').innerText.length}));
  if(r.h1!==1||r.ow||r.ld.includes(0)||r.bad||r.txt<300||er.length)probs.push({mob,u,r,er});await p.close()}
 await ctx.close()}
// SPA-Navigation
const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(B+'/ratgeber/');await p.click('#app a[data-r="ratgeber-recovery-scam"]');await p.waitForTimeout(300);
const nav={path:await p.evaluate(()=>location.pathname),title:await p.title(),h1:await p.evaluate(()=>document.querySelector('h1').textContent),canon:await p.evaluate(()=>document.querySelector('link[rel=canonical]').href),ld:await p.evaluate(()=>document.querySelectorAll('script[type="application/ld+json"]').length)};
await p.goBack();await p.waitForTimeout(300);nav.back=await p.evaluate(()=>location.pathname+' '+document.querySelector('h1').textContent.slice(0,30));
await p.goto(B+'/#anlegerfaelle');await p.waitForTimeout(400);nav.legacy=await p.evaluate(()=>location.pathname);
await p.goto(B+'/gibt-es-nicht/');nav.s404=await p.evaluate(()=>document.querySelector('h1')?.textContent);
console.log(JSON.stringify({urls:urls.length,probs:probs.slice(0,8),nprobs:probs.length,nav,er},null,1));
await b.close();srv.close();
