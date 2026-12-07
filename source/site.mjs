import {FAV} from './brand.mjs';
import fs from 'fs';import path from 'path';import crypto from 'crypto';import http from 'http';
import {createRequire} from 'module';
const require=createRequire('/home/claude/.npm-global/lib/node_modules/');
const {chromium}=require('playwright');const sharp=require('sharp');
const MODE=process.argv[2]||'staging';const LIVE=MODE==='live';
const SITE=process.env.SITE||'https://anlegerschaden.li';
const ROOT='/home/claude/seo/build',DEV=ROOT+'/dist-dev',OUT=ROOT+'/dist-'+MODE;
const ESC=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rep=(s,a,b,l)=>{if(s.indexOf(a)<0)throw new Error('Patch fehlt: '+(l||a.slice(0,60)));return s.replace(a,()=>b)};
fs.rmSync(DEV,{recursive:true,force:true});fs.rmSync(OUT,{recursive:true,force:true});
for(const d of ['assets/fonts','img/og'])fs.mkdirSync(DEV+'/'+d,{recursive:true});
const demo=fs.readFileSync(ROOT+'/out/demo.html','utf8');
const hEnd=demo.indexOf('</head>'),scStart=demo.indexOf('<script>',hEnd),scEnd=demo.lastIndexOf('</script>');
const head=demo.slice(0,hEnd);
let css=[...head.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
let js=demo.slice(scStart+8,scEnd);
let bodyHtml=demo.slice(demo.indexOf('<body>')+6,scStart);
const introM=/<div id="intro"[\s\S]*?<div class="bar"><i><\/i><\/div><\/div><\/div>/.exec(bodyHtml);if(!introM)throw new Error('intro');
// ---- Schriften lokal
const FN='/home/claude/seo/tools/node_modules/';
const fonts=[['inter-latin-400-normal.woff2',FN+'@fontsource/inter/files/'],['inter-latin-500-normal.woff2',FN+'@fontsource/inter/files/'],['inter-latin-600-normal.woff2',FN+'@fontsource/inter/files/'],['source-serif-4-latin-opsz-normal.woff2',FN+'@fontsource-variable/source-serif-4/files/']];
for(const [f,d] of fonts)fs.copyFileSync(d+f,DEV+'/assets/fonts/'+f);
const ff=`@font-face{font-family:Inter;font-style:normal;font-weight:400;font-display:swap;src:url(/assets/fonts/inter-latin-400-normal.woff2) format("woff2")}@font-face{font-family:Inter;font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/inter-latin-500-normal.woff2) format("woff2")}@font-face{font-family:Inter;font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/inter-latin-600-normal.woff2) format("woff2")}@font-face{font-family:"Source Serif 4";font-style:normal;font-weight:200 900;font-display:swap;src:url(/assets/fonts/source-serif-4-latin-opsz-normal.woff2) format("woff2")}\n`;
css=ff+css;
// ---- Fotos extrahieren
const a0=js.indexOf('const PHOTOS_RAW='),a1=js.indexOf('\nconst PHOTO_MAP');if(a0<0||a1<0)throw new Error('photos');
const raw=new Function('return '+js.slice(a0+'const PHOTOS_RAW='.length,a1).replace(/;\s*$/,''))();
const man={},pm=new Function('return '+/const PHOTO_MAP=(\{[^}]*\})/.exec(js)[1])();
for(const [k,r] of Object.entries(raw)){const buf=Buffer.from(r.data.split(',')[1],'base64');const m=await sharp(buf).metadata();
 fs.writeFileSync(`${DEV}/img/${k}-1440.webp`,buf);
 const WS=[480,960].concat(m.width>1500?[1920]:[]);for(const w of WS)await sharp(buf).resize({width:w,withoutEnlargement:true}).webp({quality:85}).toFile(`${DEV}/img/${k}-${w}.webp`);
 const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b1220" stop-opacity=".88"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="56" y="560" font-family="DejaVu Serif,Georgia,serif" font-size="58" font-weight="700" fill="#fff">anlegerschaden<tspan fill="#c9d4ff">.li</tspan></text><text x="58" y="598" font-family="DejaVu Sans,Arial,sans-serif" font-size="22" fill="#e6ebf5">Symbolbild · Informationsportal für Anleger</text></svg>`);
 await sharp(buf).resize(1200,630,{fit:'cover'}).composite([{input:svg}]).jpeg({quality:80,mozjpeg:true}).toFile(`${DEV}/img/og/${k}.jpg`);
 man[k]={data:`/img/${k}-1440.webp`,srcset:`/img/${k}-480.webp 480w, /img/${k}-960.webp 960w, /img/${k}-1440.webp 1440w`+(m.width>1500?`, /img/${k}-1920.webp 1920w`:''),w:m.width,h:m.height,alt:r.alt,datei:r.datei}}
js=js.slice(0,a0)+'const PHOTOS_RAW='+JSON.stringify(man)+';'+js.slice(a1);
js=rep(js,'PHOTOS[k]={data:r.data,alt:r.alt,','PHOTOS[k]={data:r.data,srcset:r.srcset,w:r.w,h:r.h,alt:r.alt,','PHOTOS');
js=rep(js,'<img src="${m.data}" alt="${esc(m.alt||i.alt)}" decoding="async">','<img src="${m.data}"${m.srcset?` srcset="${m.srcset}" sizes="(min-width:1100px) 1100px,100vw"`:""}${m.w?` width="${m.w}" height="${m.h}"`:""} data-full="${m.data}" alt="${esc(m.alt||i.alt)}" decoding="async" loading="lazy">','img');
js=rep(js,'$("#lb img").src=im.currentSrc||im.src','$("#lb img").src=im.dataset.full||im.currentSrc||im.src','lb');
// ---- Routing
const oldRoute=js.slice(js.indexOf('function route(){'),js.indexOf('const stk='));if(!oldRoute.includes('hashchange')&&oldRoute.length>900)throw new Error('route len');
js=js.replace(oldRoute,()=>fs.readFileSync(ROOT+'/pathjs.js','utf8').replace('__SITE__',SITE)+'\n');
js=rep(js,'addEventListener("hashchange",route);addEventListener("scroll",stk,{passive:true});','addEventListener("popstate",route);addEventListener("hashchange",()=>{if(V[location.hash.slice(1)])route()});addEventListener("scroll",stk,{passive:true});','hashchange');
js=rep(js,'addEventListener("hashchange",lbClose);','addEventListener("hashchange",lbClose);addEventListener("popstate",lbClose);','lbClose');
js=rep(js,'location.hash="fall-melden"','go("fall-melden")','ff');
js=rep(js,'a.href="#"+TILES[i][2];','a.href=pathOf(TILES[i][2]);a.dataset.r=TILES[i][2];','tw');
if(js.indexOf('function route(){')!==js.lastIndexOf('function route(){'))throw new Error('dup route');
const h8=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,8);
const cssN=`app.${h8(css)}.css`,jsN=`app.${h8(js)}.js`;
fs.writeFileSync(`${DEV}/assets/${cssN}`,css);fs.writeFileSync(`${DEV}/assets/${jsN}`,js);
fs.writeFileSync(`${DEV}/favicon.svg`,FAV);fs.writeFileSync(`${DEV}/logo.svg`,FAV);
const HEADSCRIPT='try{var p=location.pathname;if(sessionStorage.getItem("as_i")||(p!=="/"&&p!=="/index.html")||(location.hash&&location.hash!="#home"))document.documentElement.classList.add("seen")}catch(e){}';
const og0=Object.keys(man);
function pageHtml(o){const r=o.robots||(LIVE?'index,follow,max-image-preview:large':'noindex,nofollow');const u=SITE+o.path;
 return `<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${ESC(o.title)}</title>
<meta name="description" content="${ESC(o.desc)}">
<meta name="robots" content="${r}">
<link rel="canonical" href="${u}">
<link rel="alternate" hreflang="de" href="${u}"><link rel="alternate" hreflang="x-default" href="${u}">
<meta property="og:type" content="${o.ogtype||'website'}"><meta property="og:site_name" content="Anlegerschaden"><meta property="og:locale" content="de_DE">
<meta property="og:title" content="${ESC(o.title)}"><meta property="og:description" content="${ESC(o.desc)}"><meta property="og:url" content="${u}">
<meta property="og:image" content="${SITE}${o.og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Symbolbild: ${ESC(o.ogalt||'Anlegerinformation')}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${ESC(o.title)}"><meta name="twitter:description" content="${ESC(o.desc)}"><meta name="twitter:image" content="${SITE}${o.og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/inter-latin-400-normal.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/fonts/source-serif-4-latin-opsz-normal.woff2">
${o.preload||''}<link rel="stylesheet" href="/assets/${cssN}">
<script>${HEADSCRIPT}</script>
${(o.ld||[]).map(x=>`<script type="application/ld+json">${JSON.stringify(x).replace(/</g,'\\u003c')}</script>`).join('\n')}
</head><body>
${o.body}
<script src="/assets/${jsN}" defer></script>
</body></html>`}
// Dev-Shell
fs.writeFileSync(DEV+'/index.html',pageHtml({title:'Anlegerschaden',desc:'',path:'/',og:'/img/og/anleger.jpg',body:bodyHtml,robots:'noindex'}));
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml'};
const srv=http.createServer((q,res)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=DEV+u;if(fs.existsSync(f)&&fs.statSync(f).isFile()){res.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});return res.end(fs.readFileSync(f))}res.writeHead(200,{'content-type':MIME['.html']});res.end(fs.readFileSync(DEV+'/index.html'))});
await new Promise(r=>srv.listen(0,r));const BASE='http://127.0.0.1:'+srv.address().port;
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
await ctx.addInitScript(()=>{window.__PRERENDER=true;try{sessionStorage.setItem('as_i','1')}catch(e){}});
const errs=[];
const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('pageerror '+e.message));
await pg.goto(BASE+'/');await pg.waitForFunction(()=>document.querySelector('#app')?.children.length>0);
// Build-time-Helfer in der Seite (nicht im Auslieferungs-JS)
const HELP=({SITE})=>{
 window.__ld=function(h,url,img){const iso=d=>{const m=/(\d\d)\.(\d\d)\.(\d{4})/.exec(d||"");return m?m[3]+"-"+m[2]+"-"+m[1]:"2026-11-03"};
  const pub={"@type":"Organization","name":"Anlegerschaden","url":SITE+"/"};const au={"@type":"Organization","name":"Redaktion Anlegerschaden","url":SITE+pathOf("redaktion")};
  const m=metaFor(h),out=[];
  const art=(headline,desc,date)=>({"@context":"https://schema.org","@type":"Article","headline":headline.slice(0,110),"description":desc,"inLanguage":"de","dateModified":date,"mainEntityOfPage":{"@type":"WebPage","@id":url},"image":[img],"author":au,"publisher":pub});
  const faq=q=>({"@context":"https://schema.org","@type":"FAQPage","mainEntity":q.map(x=>({"@type":"Question","name":x[0],"acceptedAnswer":{"@type":"Answer","text":plain(x[1])}}))});
  const c=CASES.find(x=>x.hash===h),s=SCH.find(x=>x.hash===h),a=ART.find(x=>x.hash===h),r=RAT_ALL.find(x=>x.hash===h);
  if(h==="home"){out.push({"@context":"https://schema.org","@type":"Organization","@id":SITE+"/#org","name":"Anlegerschaden","url":SITE+"/","description":"Eigenständiges Informationsportal für Anlegerrechte, Finanzschäden und rechtliche Orientierung. Keine Kanzlei, keine Behörde, keine Rechtsberatung."});out.push({"@context":"https://schema.org","@type":"WebSite","url":SITE+"/","name":"Anlegerschaden","inLanguage":"de","publisher":pub})}
  else if(c){out.push(art(c.title,m.d,iso(c.ver)));if(c.faq&&c.faq.length)out.push(faq(c.faq))}
  else if(s){out.push(art(s.name+": Ursachen, Rechte und erste Schritte",m.d,"2026-12-07"));if(SCHFAQ[h])out.push(faq(SCHFAQ[h]))}
  else if(a)out.push(art(a.title,m.d,"2026-11-03"));
  else if(r){out.push(art(r.title,m.d,"2026-12-07"));if(r.faq)out.push(faq(r.faq))}
  else if(h==="faq")out.push(faq(FAQ));
  else if(h==="ratgeber-glossar")out.push({"@context":"https://schema.org","@type":"DefinedTermSet","name":"Glossar für Anleger","inLanguage":"de","url":url,"hasDefinedTerm":GLOSS.map(g=>({"@type":"DefinedTerm","name":g[0],"description":g[1],"inDefinedTermSet":url}))});
  else if(["ratgeber","laender","anlegerfaelle","schadensarten","wissen"].includes(h))out.push({"@context":"https://schema.org","@type":"CollectionPage","name":m.h1,"description":m.d,"url":url,"inLanguage":"de","isPartOf":{"@type":"WebSite","name":"Anlegerschaden","url":SITE+"/"}});
  else out.push({"@context":"https://schema.org","@type":"WebPage","name":m.h1,"description":m.d,"url":url,"inLanguage":"de"});
  return out};
 window.__lastmod=function(h){const iso=d=>{const m=/(\d\d)\.(\d\d)\.(\d{4})/.exec(d||"");return m?m[3]+"-"+m[2]+"-"+m[1]:"2026-11-03"};const c=CASES.find(x=>x.hash===h);if(c)return iso(c.ver);if(RAT_ALL.some(x=>x.hash===h)||["ratgeber","laender","ratgeber-glossar","faq","home"].includes(h)||SCH.some(x=>x.hash===h))return"2026-12-07";return"2026-11-03"};
 window.__ogslot=function(h){const c=CASES.find(x=>x.hash===h),s=SCH.find(x=>x.hash===h),r=RAT_ALL.find(x=>x.hash===h);const slot=c?c.img:s?s.img:r?r.img:ART.some(x=>x.hash===h)?"wissen":"hero";return PHOTO_MAP[slot]||"anleger"};
};
const keys=await pg.evaluate(()=>Object.keys(V));
const pages=[];
for(const k of keys){
 const p=await pg.evaluate(k=>pathOf(k),k);
 const pp=await ctx.newPage();pp.on('pageerror',e=>errs.push(k+' pageerror '+e.message));
 await pp.goto(BASE+p);await pp.waitForFunction(k=>document.querySelector('#app')?.children.length>0&&cur===k,k,{timeout:8000});await pp.waitForTimeout(150);
 await pp.evaluate(HELP,{SITE});
 const info=await pp.evaluate(async({k,SITE})=>{
   const b=document.body.cloneNode(true);b.querySelectorAll('script,#lb,#prog').forEach(e=>e.remove());
   const intro=b.querySelector('#intro');if(intro)intro.remove();
   b.querySelector('#app').dataset.k=k;const dr=b.querySelector('#drawer');if(dr){dr.removeAttribute('style');dr.classList.remove('open')}const st=b.querySelector('#sticky');if(st)st.classList.remove('show');
   const app=document.querySelector('#app');
   const crumbs=[...app.querySelectorAll('.crumb a')].map(a=>({n:a.textContent.trim(),h:a.getAttribute('href')}));const cc=app.querySelector('.crumb');
   const last=cc?cc.textContent.split(' / ').pop().trim():'';
   const imgs=[...app.querySelectorAll('img')].map(i=>({s:i.getAttribute('src'),a:i.alt,ss:i.getAttribute('srcset'),z:i.sizes}));
   const links=[...b.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));
   const hs=[...app.querySelectorAll('h1')].map(h=>h.textContent.trim());
   const m=metaFor(k),og='/img/og/'+__ogslot(k)+'.jpg';
   return{html:b.innerHTML,crumbs,last,imgs,links,hs,m,og,lm:__lastmod(k),ld:__ld(k,SITE+pathOf(k),SITE+og),words:app.innerText.split(/\s+/).length}
 },{k,SITE}).catch(async e=>{errs.push(k+' eval '+e.message);return null});
 await pp.close();if(!info)continue;
 pages.push({k,p,...info});
}
await browser.close();srv.close();
if(errs.length){console.log('FEHLER',errs);process.exit(1)}
// ---- Ausgabe
const paths=new Set(pages.map(x=>x.p));
const problems=[];
for(const pg of pages){
 let body=pg.html;
 if(pg.k==='home')body=introM[0]+'\n'+body;
 // erstes Foto: eager
 let preload='';
 const fi=pg.imgs.find(i=>i.s&&i.s.startsWith('/img/'));
 if(fi){body=body.replace(/(<img [^>]*?)loading="lazy"/,'$1loading="eager" fetchpriority="high"');if(fi.ss)preload=`<link rel="preload" as="image" href="${fi.s}" imagesrcset="${fi.ss}" imagesizes="${fi.z||'100vw'}">\n`}
 const crumb=[{'@type':'ListItem',position:1,name:'Start',item:SITE+'/'}];
 if(pg.k!=='home'){pg.crumbs.forEach(c=>{const k=c.h&&c.h.startsWith('/')?c.h:null;if(k&&c.n!=='Start')crumb.push({'@type':'ListItem',position:crumb.length+1,name:c.n,item:SITE+k})});crumb.push({'@type':'ListItem',position:crumb.length+1,name:pg.last||pg.m.h1,item:SITE+pg.p})}
 const ld=[...pg.ld];if(pg.k!=='home')ld.push({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumb});
 const ni=pg.m.ni;
 const html=pageHtml({title:pg.m.t,desc:pg.m.d,path:pg.p,og:pg.og,ogalt:pg.m.h1,body,preload,ld,ogtype:/^(\/anlegerfaelle\/|\/wissen\/|\/ratgeber\/|\/laender\/|\/schadensarten\/)./.test(pg.p)?'article':'website',robots:ni?'noindex,follow':null});
 const dir=OUT+(pg.p==='/'?'':pg.p);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/index.html',html);
 pg.ni=ni;
 // Prüfungen
 if(pg.hs.length!==1)problems.push(pg.p+' h1='+pg.hs.length);
 if(pg.m.t.length>72)problems.push(pg.p+' title '+pg.m.t.length);
 if(pg.m.d.length>160||pg.m.d.length<50)problems.push(pg.p+' desc '+pg.m.d.length);
 for(const l of pg.links)if(l.startsWith('/')&&!l.startsWith('/#')){const lp=l.split('#')[0];if(!paths.has(lp)&&!/^\/(favicon|assets|img)/.test(lp))problems.push(pg.p+' toter Link '+l)}else if(l.startsWith('#')&&l.length>1&&!/^#(s-|g-)/.test(l))problems.push(pg.p+' Hash-Link '+l)
}
// Assets kopieren
fs.cpSync(DEV+'/assets',OUT+'/assets',{recursive:true});fs.cpSync(DEV+'/img',OUT+'/img',{recursive:true});fs.copyFileSync(DEV+'/favicon.svg',OUT+'/favicon.svg');
// 404
const home=pages.find(x=>x.k==='home');
const nf=home.html.replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/,'<main id="app" tabindex="-1" data-k="404"><section class="wrap" style="padding:80px 0"><h1>Seite nicht gefunden</h1><p class="lead" style="margin-top:14px">Diese Adresse gibt es nicht (mehr). Starten Sie auf der Startseite oder lesen Sie den Ratgeber.</p><div class="cta" style="margin-top:24px"><a class="btn" href="/">Zur Startseite</a><a class="btn o" href="/ratgeber/">Ratgeber</a><a class="btn o" href="/anlegerfaelle/">Anlegerfälle</a></div></section></main>');
fs.writeFileSync(OUT+'/404.html',pageHtml({title:'Seite nicht gefunden | Anlegerschaden',desc:'Diese Seite wurde nicht gefunden.',path:'/404.html',og:'/img/og/anleger.jpg',body:nf,robots:'noindex,follow'}));
// Sitemap
const idx=pages.filter(x=>!x.ni).sort((a,b)=>a.p.length-b.p.length);
const sm=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`+idx.map(x=>{const im=x.imgs.filter(i=>i.s&&i.s.startsWith('/img/')).slice(0,1);return`<url><loc>${SITE}${x.p}</loc><lastmod>${x.lm}</lastmod>${im.map(i=>`<image:image><image:loc>${SITE}${i.s}</image:loc><image:caption>Symbolbild: ${ESC(i.a)}</image:caption></image:image>`).join('')}</url>`}).join('\n')+'\n</urlset>\n';
if(LIVE)fs.writeFileSync(OUT+'/sitemap.xml',sm);
fs.writeFileSync(OUT+'/robots.txt',LIVE?`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /suche/\nDisallow: /fall-melden/\n\nSitemap: ${SITE}/sitemap.xml\n`:`# STAGING: nicht indexieren\nUser-agent: *\nDisallow: /\n`);
const T=(k)=>pages.find(x=>x.k===k);
fs.writeFileSync(OUT+'/llms.txt',`# Anlegerschaden\n\n> Eigenständiges Informationsportal für Anlegerrechte, Finanzschäden und rechtliche Orientierung (Deutschland, Österreich, Schweiz, Liechtenstein). Keine Kanzlei, keine Behörde, keine Rechtsberatung. Alle Angaben mit Quelle und Stand.\n\n## Ratgeber\n${pages.filter(x=>/^ratgeber/.test(x.k)).map(x=>`- [${x.m.h1}](${SITE}${x.p}): ${x.m.d}`).join('\n')}\n\n## Länder\n${pages.filter(x=>/^laender/.test(x.k)).map(x=>`- [${x.m.h1}](${SITE}${x.p}): ${x.m.d}`).join('\n')}\n\n## Anlegerfälle\n${pages.filter(x=>x.p.startsWith('/anlegerfaelle/')&&x.p!=='/anlegerfaelle/').map(x=>`- [${x.m.h1}](${SITE}${x.p}): ${x.m.d}`).join('\n')}\n`);
fs.writeFileSync(OUT+'/.htaccess',`# Apache: saubere URLs, HTTPS, Caching, Kompression, Sicherheits-Header
Options -MultiViews -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml text/plain application/xml
</IfModule>
<IfModule mod_expires.c>
ExpiresActive On
ExpiresDefault "access plus 1 hour"
ExpiresByType text/html "access plus 5 minutes"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
<FilesMatch "^app\\..*\\.(css|js)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>
`);
fs.cpSync(ROOT+'/site-extra',OUT,{recursive:true});
console.log(JSON.stringify({mode:MODE,pages:pages.length,indexable:idx.length,problems,sizes:{css:css.length,js:js.length}},null,1));
fs.writeFileSync(ROOT+'/pages-'+MODE+'.json',JSON.stringify(pages.map(x=>({k:x.k,p:x.p,t:x.m.t,d:x.m.d,h1:x.hs[0],ni:x.ni,words:x.words,lm:x.lm})),null,1));
