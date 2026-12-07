import fs from 'fs';
let s=fs.readFileSync('/home/claude/seo/src/index.html','utf8');
const d10=fs.readFileSync('/home/claude/seo/build/d10.js','utf8');
const css=`<style>
dl.gl{display:grid;margin:0 0 24px}dl.gl>div{padding:16px 0;border-top:1px solid var(--line)}dl.gl dt{font-weight:600;font-size:18px;margin:0 0 6px}dl.gl dd{margin:0;color:var(--mute);max-width:68ch;font-size:16px}
.srcl{padding-left:20px;font-size:14px;max-width:70ch}.srcl li{margin:8px 0}.srcl a{word-break:break-word}
.body ol{padding-left:22px;max-width:66ch;margin-bottom:16px}.body li{margin:6px 0;font-size:17px}
.rel .card strong{display:block}
</style>`;
const d11=fs.readFileSync('/home/claude/seo/build/d11.js','utf8')+'\n'+fs.readFileSync('/home/claude/seo/build/d12.js','utf8')+'\n'+fs.readFileSync('/home/claude/seo/build/d13.js','utf8')+'\n'+fs.readFileSync('/home/claude/seo/build/d14.js','utf8')+'\n'+fs.readFileSync('/home/claude/seo/build/d15.js','utf8')+'\n'+fs.readFileSync('/home/claude/seo/build/d16.js','utf8');
import {LOGO} from './brand.mjs';
const v2=fs.readFileSync('/home/claude/seo/build/v2.css','utf8')+fs.readFileSync('/home/claude/seo/build/v3.css','utf8');
const MARK='// ===== Shell & Router =====';
if(s.indexOf(MARK)<0)throw new Error('marker');
s=s.replace(MARK,()=>d10+'\n'+d11+'\n'+MARK);
// NAVD
const a=s.indexOf('["wissen","Anlegerwissen",[["rechtliche-moeglichkeiten","Anlegerrechte"]');
const b=s.indexOf('["ueber-uns","Über uns"');
if(a<0||b<0)throw new Error('navd');
const nav='["ratgeber","Ratgeber & Wissen",[["ratgeber-anlegerschaden-was-tun","Geld verloren: Was tun?"],["ratgeber-was-ist-ein-anlegerschaden","Was ist ein Anlegerschaden?"],["ratgeber-anbieter-pruefen","Anbieter prüfen"],["ratgeber-anlagebetrug-erkennen","Anlagebetrug erkennen"],["ratgeber-recovery-scam","Recovery Scam"],["ratgeber-verjaehrung-anlegerschaden","Verjährung und Fristen"],["ratgeber-verbandsklage-sammelverfahren","Verbandsklage und Sammelverfahren"],["ratgeber-kosten-rechtsschutz","Kosten & Rechtsschutz"],["ratgeber-anwalt-finden","Anwalt finden"],["wissen","Anlegerwissen (Artikel)"],["rechtliche-moeglichkeiten","Rechtliche Möglichkeiten"],["checklisten","Dokumentenchecklisten"],["faq","Häufige Fragen"],["ratgeber-glossar","Glossar"]]],["laender-oesterreich","Österreich",[["ratgeber-beschwerde-schlichtung-oesterreich","Beschwerde und Schlichtung"],["ratgeber-anlegerentschaedigung-oesterreich","Anlegerentschädigung (AeW)"],["ratgeber-verbandsklage-sammelverfahren","Verbandsklage (QEG)"],["ratgeber-anwalt-oesterreich","Rechtsanwalt, Honorar, Verfahrenshilfe"],["fall-radar","Fall-Radar"],["newsletter","Newsletter"],["ratgeber-urteile-oesterreich","Aktuelle Urteile und Verfahren"],["ratgeber-liechtenstein-gesellschaften-oesterreich","Liechtenstein-Fälle"],["wienwert","Wienwert"],["bestandsprovisionen-vki","VKI-Sammelaktionen"],["ratgeber-verjaehrung-anlegerschaden","Verjährung nach § 1489 ABGB"]]],["laender","Länder",[["laender-deutschland","Deutschland"],["laender-oesterreich","Österreich"],["laender-schweiz","Schweiz"],["laender-liechtenstein","Liechtenstein"]]],';
s=s.slice(0,a)+nav+s.slice(b);
// Footer
s=s.replace('<a href="#faq">Häufige Fragen</a><a href="#schadensarten">Schadensarten</a>','<a href="#faq">Häufige Fragen</a><a href="#ratgeber">Ratgeber</a><a href="#laender">Länder</a><a href="#ratgeber-glossar">Glossar</a><a href="#schadensarten">Schadensarten</a>');
const IDX0='...ART.map(a=>({h:a.hash,t:a.title,s:a.lead,k:"Anlegerwissen",x:a.cat}))';
if(s.indexOf(IDX0)<0)throw new Error('idx');
s=s.replace(IDX0,IDX0+',...(typeof RAT_ALL!=="undefined"?RAT_ALL.map(a=>({h:a.hash,t:a.title,s:a.lead,k:a.cc?"Länderüberblick":"Ratgeber",x:a.cat})):[])');
s=s.replace('["service","Unser Service"],','["vertrauen","So arbeiten wir (Vertrauen)"],["service","Unser Service"],');
s=s.replace('"Aktuelle Anlegerfälle"','"Anlegerfälle"');
s=s.replace('<a href="#redaktion">Redaktionelle Grundsätze</a>','<a href="#fall-radar">Fall-Radar</a><a href="#newsletter">Newsletter</a><a href="#vertrauen">Vertrauen und Transparenz</a><a href="#redaktion">Redaktionelle Grundsätze</a>');
s=s.replace('<a href="#laender">Länder</a>','<a href="#laender">Länder</a><a href="#laender-oesterreich">Österreich</a>');
s=s.replace('</head>',css+'<style>'+v2+'</style></head>');

s=s.replace('const STAND="03.11.2026"','const STAND="07.12.2026"');
s=s.replace('"krypto": "spiel"','"krypto": "fall"').replace('"sonst": "fall"','"sonst": "pvdach"').replace('"verm": "kanzlei"','"verm": "anleger"').replace('"leben": "kredit"}','"leben": "vaduz", "cs": "kanzlei", "geschaedigte": "geschaedigte", "kanzlei": "kanzlei"}');
/*ANL-BRAND*/s=s.replace(/(?<![\/@\w.])anlegerschaden\.li\b/g,'Anlegerschaden');
/*LEGAL*/{
s=s.replace('<a href="#impressum">Impressum</a><a href="#datenschutz">Datenschutz</a>','<a href="#impressum">Impressum</a><a href="#datenschutz">Datenschutz</a><a href="#betroffenenrechte">Auskunft und Löschung</a><a href="#haftungsausschluss">Haftungsausschluss</a><a href="#nutzungsbedingungen">Nutzungsbedingungen</a><a href="#hinweise-unternehmen">Für genannte Unternehmen</a><a href="#bildnachweise">Bildnachweise</a>');
s=s.replace(/<p>Fotos sind Symbolbilder und zeigen keine betroffenen[^<]*<\/p><\/div><\/footer>/,()=>'<p>Anlegerschaden ist ein privates Informations- und Marketingangebot des Betreibers. Keine Rechts-, Anlage- oder Steuerberatung, keine Erfolgs- und keine Mandatsgarantie. Die Nutzung und die Weiterleitung einer Anfrage mit Ihrer Einwilligung sind für Anfragende kostenlos; Honorare einer beauftragten Kanzlei sind davon nicht umfasst. Angaben stammen aus den genannten Quellen und können sich geändert haben; ein Verdacht ist kein Urteil. Fotos sind Symbolbilder. Betreiber und Anschrift: <a href="#impressum">Impressum</a>. <a href="#haftungsausschluss">Haftungsausschluss</a> · <a href="#datenschutz">Datenschutz</a></p></div></footer>');
s=s.replace('Ich willige ein, dass meine Angaben zur redaktionellen Einordnung meines Falls verarbeitet werden. <small class="mute">Demo: keine Übermittlung.</small>','Ich willige ein, dass meine Angaben zur Bearbeitung und Einordnung meiner Anfrage durch den Betreiber verarbeitet werden. Ich habe die <a href="#datenschutz" target="_blank">Datenschutzerklärung</a> gelesen und kann diese Einwilligung jederzeit widerrufen. <small class="mute">Demo: keine Übermittlung.</small>');
s=s.replace('Ich habe verstanden, dass keine Rechtsberatung erfolgt und weder ein Anspruch noch ein Erfolg garantiert wird.','Ich habe verstanden, dass keine Rechts- oder Anlageberatung erfolgt und weder ein Anspruch noch ein Erfolg noch die Übernahme durch eine Kanzlei garantiert wird. Die Nutzung ist für mich kostenlos; Honorare einer beauftragten Kanzlei fallen nicht darunter. <a href="#haftungsausschluss" target="_blank">Haftungsausschluss</a>');
s=s.replace('<strong>Optional, getrennt:</strong> Ich willige ein, dass meine Angaben an geeignete Rechtsanwälte zur Kontaktaufnahme weitergeleitet werden. Eine Mandatsübernahme ist nicht garantiert. <a href="#kontaktvermittlung" target="_blank">Hinweise</a>','<strong>Optional, getrennt:</strong> Ich willige ein, dass meine Angaben (Name, Kontaktdaten, Schilderung) an ausgewählte Rechtsanwälte weitergeleitet werden, die mich zu meinem Anliegen kontaktieren dürfen. Die Weiterleitung ist für mich kostenlos. Ich kann die Einwilligung jederzeit widerrufen. <a href="#kontaktvermittlung" target="_blank">Hinweise zur Kontaktvermittlung</a>');
s=s.replace('<p class="err" id="ke"></p>','<p class="mute" style="font-size:14px;margin:0">Wir verwenden Ihre Angaben nur zur Beantwortung. Mehr in der <a href="#datenschutz">Datenschutzerklärung</a>.</p><p class="err" id="ke"></p>');
s=s.replace('Wir sind keine Kanzlei, keine Behörde und keine gemeinnützige Organisation.','Wir sind keine Kanzlei, keine Behörde und keine gemeinnützige Organisation. Das Portal ist ein privates Informations- und Marketingangebot des Betreibers und für Besucher kostenlos.');
s=s.replace('</head>','<style>.ph{background:#fff6d6;color:#5a4500;padding:0 4px;border:1px dashed #c9a400;border-radius:2px;font-weight:500}.lg-nav{display:flex;flex-wrap:wrap;gap:6px 16px;margin:22px 0 0;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:14px}.lg-nav a{text-decoration:none}.lg-nav a[aria-current]{font-weight:700;text-decoration:underline}.legal h2{font-size:22px;margin:30px 0 8px}.legal .tw{overflow-x:auto;margin:8px 0 16px}.legal table{border-collapse:collapse;font-size:15px;min-width:560px}.legal th,.legal td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}.legal th{background:var(--info)}</style></head>');
}
/*BERATUNG*/{const NEWPH=[["beratung","Person in dunklem Mantel prüft Schriftstücke an einem Schreibtisch, daneben Kaffee, Tablet und Mappen","beratung-dokumente-schreibtisch.webp","Sora Shimazaki, Pexels"],["titel","Frau mit Brille prüft Unterlagen am Schreibtisch, daneben Laptop","titel-unterlagen-pruefen.webp","Shvets Production, Pexels"],["solar","Luftaufnahme einer Photovoltaik-Freiflächenanlage auf einer Wiese","solar-freiflaechenanlage.webp","Kelly, Pexels"],["goldbarren","Gestapelte Feingoldbarren in Schrägansicht","goldbarren-feingold.webp","Robert Grant, Pexels"],["recht","Aufgeschlagenes Rechtsbuch auf einem Aktenordner, daneben Justitia-Figur auf einem Schreibtisch","recht-gesetzbuch-akten.webp","Karola G, Pexels"]];
let add='';for(const [k,alt,datei] of NEWPH){add+='"'+k+'":{"data":"data:image/webp;base64,'+fs.readFileSync('/home/claude/seo/build/photos/'+k+'.webp').toString('base64')+'","alt":"'+alt+'","datei":"'+datei+'"},'}
s=s.replace('const PHOTOS_RAW={','const PHOTOS_RAW={'+add);
s=s.replace('"anwalt": "kanzlei"','"anwalt": "beratung", "recht": "recht", "beratung": "beratung", "gold": "goldbarren", "sun": "solar", "hero": "titel"').replace('"insolvenz": "kanzlei"','"insolvenz": "recht"');
const cr=NEWPH.map(p=>'if(PHOTO_MAP[k]==="'+p[0]+'"){PHOTOS[k].urheber="'+p[3]+'";PHOTOS[k].lizenz="Pexels-Lizenz"}').join(';');
s=s.replace('lizenz:"Lizenznachweis ausstehend"}}','lizenz:"Lizenznachweis ausstehend"};'+cr+'}');}
// ---- Marke, nur helle Darstellung
let li=0;
s=s.replace(/<a class="logo"[^>]*>(?:(?!<\/a>).)*<\/a>/g,(x)=>{li++;return LOGO(li,li==1)});
s=s.replace('<button class="ibtn" id="theme" aria-label="Darstellung wechseln">◐</button>','');
s=s.replace(/\$\("#theme"\)\.onclick=\(\)=>\{[^}]*\};?/,'');
const strip=t=>t.replace(/@media \(prefers-color-scheme:dark\)\{:root:not\(\[data-theme="light"\]\)\{[^}]*\}\}/g,'').replace(/:root\[data-theme="dark"\]\{[^}]*\}/g,'');
s=s.replace('<head>','<head><meta name="color-scheme" content="light">');
s=strip(s);
if(/prefers-color-scheme:dark/.test(s.replace(/<style>[^<]*<\/style>/g,x=>strip(x))))console.warn('dark rest');
s=s.replace(/<style>([^<]*)<\/style><\/head>/,(x)=>x);
/*PROD*/{
const R=(a,b,all)=>{if(typeof a==='string'){if(s.indexOf(a)<0)throw new Error('PROD fehlt: '+a.slice(0,70));s=all?s.split(a).join(b):s.replace(a,()=>b)}else{if(!a.test(s))throw new Error('PROD fehlt rx: '+a);s=s.replace(a,()=>b)}};
// Admin entfernen
{const i=s.indexOf('V.admin=()=>'),j=s.indexOf('// ===== SEO-Ausbau');if(i<0||j<i)throw new Error('admin');s=s.slice(0,i)+'\n'+s.slice(j);R('// ===== Admin-Demo =====','// ===== Redaktionsstatus =====')}
R('<a href="#admin">Admin-Demo</a>','');
R('Eigenständiges Informationsportal · Demo-Version · Symbolbilder','Eigenständiges Informationsportal · Kostenlos für Betroffene');
R(' und rechtliche Orientierung (Demo).">',' und rechtliche Orientierung.">');
// Alte (überschriebene) Kontakt-Version entfernen
{const i=s.indexOf('V.kontakt=()=>crumb([0,"Kontakt"])+`<section class="wrap" style="padding:36px 0 56px;max-width:680px">'),j=s.indexOf('V.redaktion=()=>');if(i<0||j<i)throw new Error('kontakt alt');s=s.slice(0,i)+s.slice(j)}
// neue Kontakt-Version
R('<small class="mute">Demo: keine Übermittlung.</small></span></label><label class="opt"><input type="checkbox" name="c3">','</span></label><label class="opt"><input type="checkbox" name="c3">');
R('Ich willige ein, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden. <a href="#datenschutz">Datenschutz</a>.','Ich willige ein, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden. Ich kann die Einwilligung jederzeit widerrufen. <a href="#datenschutz">Datenschutzerklärung</a>.');
R('Ich willige ein, dass meine Angaben zur Prüfung an geeignete Rechtsanwälte weitergegeben werden dürfen. Eine Übernahme wird nicht garantiert. <a href="#kontaktvermittlung">Mehr dazu</a>','Ich willige ein, dass meine Angaben an ausgewählte Rechtsanwälte weitergeleitet werden, die mich kontaktieren dürfen. Die Weiterleitung ist für mich kostenlos; eine Mandatsübernahme ist nicht garantiert. Ich bestätige dies per Link in einer E-Mail und kann jederzeit widerrufen. <a href="#kontaktvermittlung">Mehr dazu</a>');
R('<p class="err" id="ke" role="alert"></p><button class="btn" style="justify-self:start">Anfrage senden (Demo)</button><p class="mute" style="font-size:13px;margin:0">Keine Rechtsberatung und keine Erfolgsgarantie. Ihre Anfrage wird nicht veröffentlicht.</p>','<input type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><p class="err" id="ke" role="alert"></p><button class="btn" style="justify-self:start">Anfrage senden</button><p class="mute" style="font-size:13px;margin:0">Keine Rechtsberatung und keine Erfolgsgarantie. Ihre Anfrage wird nicht veröffentlicht. Wir verwenden Ihre Angaben nur zur Beantwortung, siehe <a href="#datenschutz">Datenschutzerklärung</a>.</p>');
{const i=s.indexOf('V.kontakt.after=()=>{$("#kf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),er=[]'),j=s.indexOf('// Scroll-Animationen');if(i<0||j<i)throw new Error('kontakt after');s=s.slice(0,i)+fs.readFileSync('/home/claude/seo/build/prod/kontakt.js','utf8')+s.slice(j)}
// Fallformular
R('Ihre Meldung wird nicht automatisch veröffentlicht. Demo: Nichts wird übertragen.','Ihre Meldung wird nicht automatisch veröffentlicht und nur zur Bearbeitung verwendet. Die Nutzung ist für Sie kostenlos.');
R(/<label class="f">Dateien <small>[\s\S]*?<\/p><\/div>`,\n\(\)=>`<h2>Wie können wir Sie erreichen/,'<div class="note l">Bitte laden Sie hier keine Unterlagen hoch. Halten Sie Verträge, Kontoauszüge und Schriftverkehr bereit; eine Kanzlei fragt sie bei Bedarf an. Eine <a href="#checklisten" target="_blank">Checkliste</a> hilft beim Sammeln.</p></div>`,\n()=>`<h2>Wie können wir Sie erreichen');
R('<h2>Datenschutz und Einwilligungen</h2><div class="stack" style="margin-top:18px">','<h2>Datenschutz und Einwilligungen</h2><div class="stack" style="margin-top:18px"><input type="text" data-k="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">');
R(' <small class="mute">Demo: keine Übermittlung.</small></span></label><label class="opt"><input type="checkbox" data-c="c2"','</span></label><label class="opt"><input type="checkbox" data-c="c2"');
R('Ich bestätige dies','Ich bestätige dies',false);
{const i=s.indexOf('const done=()=>{const d=st.d,ref=mkRef()'),j=s.indexOf('draw()};\n// ===== Redaktionsstatus');if(i<0||j<i)throw new Error('done');s=s.slice(0,i)+fs.readFileSync('/home/claude/seo/build/prod/done.js','utf8')+s.slice(j)}
R('Weiterleitung an Rechtsanwälte erfolgt nur nach Ihrer gesonderten Einwilligung im Formular.','Weiterleitung an Rechtsanwälte erfolgt nur nach Ihrer gesonderten Einwilligung im Formular.',false);
R(' Die Angaben bleiben in dieser Demo in Ihrem Browser.','');
// Texte
R('["Entstehen mir Kosten durch die Fallmeldung?","In dieser Demo nicht. Bei einer echten Vermittlung würden Konditionen vor jeder Weitergabe transparent genannt."]','["Entstehen mir Kosten durch die Fallmeldung?","Nein. Die Nutzung von Anlegerschaden und die Weiterleitung Ihrer Anfrage an Rechtsanwälte sind für Sie kostenlos. Das Honorar einer Kanzlei fällt nur an, wenn Sie diese beauftragen, und wird mit Ihnen vor Beauftragung vereinbart."]');
R('["Was passiert mit meinen Daten in dieser Demo?","Sie bleiben im Browser (lokaler Speicher) und werden nicht übertragen."]','["Was passiert mit meinen Daten?","Ihre Angaben gehen als E-Mail an unser Postfach und werden nur zur Bearbeitung Ihrer Anfrage verwendet. Eine Weitergabe an Rechtsanwälte erfolgt nur mit Ihrer gesonderten Einwilligung. Sie können jederzeit widerrufen und Löschung verlangen, siehe Datenschutz."]');
R('Die Information auf Anlegerschaden ist kostenfrei. In dieser Demo entstehen durch die Fallmeldung keine Kosten. Bei einer echten Kontaktvermittlung würden Konditionen vor jeder Weitergabe transparent genannt.','Die Information auf Anlegerschaden ist kostenfrei. Auch die Fallmeldung und die Weiterleitung an Rechtsanwälte kosten Sie nichts. Ein Honorar fällt erst an, wenn Sie eine Kanzlei beauftragen, und wird vorher mit Ihnen vereinbart.');
R('<h2>Betreiber</h2><p>Betreiberangaben: Platzhalter (Demo).</p>','<h2>Betreiber</h2><p>Esche Consulting GmbH, Städtle 35, 9490 Vaduz, Liechtenstein. Siehe <a href="#impressum">Impressum</a>.</p>');
R('Die Vergütungsmodelle müssen berufs- und datenschutzrechtlich zulässig sein und sind vor einem Livegang rechtlich zu prüfen.','');
R('Wir bezeichnen uns bewusst als eigenständig und nicht als unabhängig, solange die Finanzierungsstruktur nicht abschließend dargestellt ist.','Wir bezeichnen uns bewusst als eigenständig und nicht als unabhängig, weil das Portal wirtschaftliche Interessen des Betreibers verfolgt.');
R('In dieser Demo ist noch keine Seite juristisch freigegeben.','Fallseiten sind redaktionell recherchiert und nicht anwaltlich geprüft.');
R('Vermittlung nur mit getrennter Einwilligung. Rechtliche Zulässigkeit der Vermittlung wird vor Livegang geklärt.','Vermittlung nur mit getrennter Einwilligung und kostenlos für Sie.');
R('Das Portal kann wirtschaftlich durch die Vermittlung von Kontakten zu Rechtsanwälten finanziert werden. Das legen wir offen. Eine Vermittlung erfolgt nur auf Ihren Wunsch und mit getrennter Einwilligung. Die Vergütungsmodelle müssen berufs- und datenschutzrechtlich zulässig sein und werden vor einem Livegang rechtlich geprüft.','Das Portal ist ein Informations- und Marketingangebot des Betreibers und für Sie kostenlos. Der Betreiber kann von Kanzleien eine Vergütung für vermittelte Kontakte erhalten. Das legen wir offen. Eine Vermittlung erfolgt nur auf Ihren Wunsch und mit getrennter Einwilligung.');
R('Das Portal kann wirtschaftlich durch die Vermittlung von Kontakten zu Rechtsanwälten finanziert werden. Das legen wir offen.','Der Betreiber kann von Kanzleien eine Vergütung für vermittelte Kontakte erhalten. Das legen wir offen. Für Besucher und Anfragende ist alles kostenlos.');
R(/<div class="note">Hinweis zum Entwicklungsstand:[\s\S]*?<\/div>/,'');
{const i=s.indexOf('V.kontaktvermittlung=()=>stat("Hinweise zur Kontaktvermittlung","Transparenz","Was bei einer Weitergabe Ihrer Daten gilt."');const k=s.indexOf('V.datenschutz=()=>stat("Datenschutz (Demo)"');if(i<0||k<i)throw new Error('alt legal');const j=s.indexOf('\n',k);s=s.slice(0,i)+s.slice(j+1)}
R('// ===== Bildverwaltung: Fotos mit Quelle/Lizenz (lokal im Browser, IndexedDB) =====','// ===== Bildquellen =====');

}
fs.writeFileSync('/home/claude/seo/build/out/demo.html',s);
console.log('ok',s.length);
