/* ===== Pfad-Routing, Meta-Daten und Hydration (statische Seiten) ===== */
const SITE="__SITE__";
const PM={},RP={};
{const add=(k,p)=>{PM[k]=p;RP[p]=k};add("home","/");
CASES.forEach(c=>add(c.hash,"/anlegerfaelle/"+c.hash+"/"));
SCH.forEach(s=>add(s.hash,"/schadensarten/"+s.hash+"/"));
ART.forEach(a=>add(a.hash,"/wissen/"+a.hash.replace(/^wissen-/,"")+"/"));
RAT.forEach(a=>add(a.hash,"/ratgeber/"+a.hash.replace(/^ratgeber-/,"")+"/"));
LANDS.forEach(a=>add(a.hash,"/laender/"+a.hash.replace(/^laender-/,"")+"/"));
add("ratgeber-glossar","/ratgeber/glossar/");
Object.keys(V).forEach(k=>{if(!PM[k])add(k,"/"+k+"/")})}
const pathOf=k=>PM[k]||"/";
const curKey=()=>{let p=location.pathname.replace(/index\.html$/,"");if(p.length>1&&!/\/$/.test(p))p+="/";return RP[p]||null};
let PRER=!!document.getElementById("app").dataset.k;
const go=(k,rep)=>{const u=pathOf(k);history[rep?"replaceState":"pushState"]({},"",u);route()};
function fixLinks(){$$('a[href^="#"]').forEach(a=>{const k=a.getAttribute("href").slice(1);if(k&&V[k]){a.setAttribute("href",pathOf(k));a.dataset.r=k}})}
const BR=" | Anlegerschaden";
const cut=(s,n)=>{s=s.replace(/\s+/g," ").trim();return s.length<=n?s:s.slice(0,n-1).replace(/[\s,;:.–-]+\S*$/,"")+"…"};
const OVM={
home:["Anlegerschaden: Fälle, Rechte und erste Schritte","Neutrales Informationsportal für Anleger in Deutschland, Österreich, der Schweiz und Liechtenstein: aktuelle Anlegerfälle mit Quellen, Ratgeber und Orientierung."],
anlegerfaelle:["Aktuelle Anlegerfälle mit Quellen und Stand","Übersicht aktueller Anlegerfälle wie TGI AG, Sun Contracting und Green Finance, mit Behörden-, Gerichts- und Medienquellen, Datum und Link. Keine Rechtsberatung."],
schadensarten:["Schadensarten bei Geldanlagen im Überblick","Kapitalanlageverluste, Insolvenzen, Goldanlagen, Kreditgebühren, Online-Casino, Krypto und mehr: Welche Schadensart passt zu Ihrer Situation?"],
wissen:["Anlegerwissen: Insolvenz, Verjährung, Beratungsfehler","Fachlich vorsichtige Artikel für Betroffene: Insolvenzverfahren, Forderungsanmeldung, Verjährung, Beratungsfehler, Unterlagen und grenzüberschreitende Geschäfte."],
faq:["Häufige Fragen zu Anlegerschäden","Antworten zu Rückforderung, Fristen, Unterlagen, Zulassung prüfen, Recovery Scam, Kosten und Rechtsschutz. Neutral und mit Hinweisen auf Quellen."],
checklisten:["Dokumentenchecklisten für Anleger","Welche Verträge, Belege und Nachweise Anleger bei einem Anlegerschaden sichern sollten. Interaktive Checklisten für typische Fallgruppen."],
"rechtliche-moeglichkeiten":["Rechtliche Möglichkeiten für Anleger","Anwaltliche Prüfung, Forderungsanmeldung, außergerichtliche Klärung, Verfahren und Rechtsschutz: ein neutraler Überblick über mögliche Wege."],
ratgeber:["Ratgeber für Anleger: Geld verloren, was nun?","Neutrale, quellenbasierte Anleitungen: erste Schritte, Anlagebetrug erkennen, Recovery Scam, Kosten und Rechtsschutz, Anwalt finden und Glossar."],
laender:["Anlegerschaden in DE, AT, CH und LI: Länderüberblick","Aufsicht, Warnlisten, Verjährungsfristen und Schlichtungsstellen in Deutschland, Österreich, der Schweiz und Liechtenstein im neutralen Überblick."],
"ratgeber-glossar":["Glossar für Anleger: Begriffe einfach erklärt","Nachrangdarlehen, Quote, Prospekthaftung, Forderungsanmeldung, Warnliste, Ombudsstelle und mehr: wichtige Begriffe rund um Anlegerschäden verständlich erklärt."],
"ueber-uns":["Über Anlegerschaden: unabhängiges Informationsportal","Was Anlegerschaden ist und was nicht: ein eigenständiges Informationsportal, keine Kanzlei und keine Behörde. Redaktion, Quellen und Grundsätze."],
service:["Unser Service: Fallfinder und Orientierung für Betroffene","Was Anlegerschaden für Betroffene tut und was nicht: Fallfinder, Einordnung, Unterlagenliste und optionale Kontaktvermittlung zu Kanzleien."],
redaktion:["Redaktionelle Grundsätze und Quellenstandards","Wie Anlegerschaden recherchiert: Quellenprüfung, Trennung von Tatsache und Behauptung, Stand-Datum, Korrekturen und rechtliche Freigabe."],
kontaktvermittlung:["Hinweise zur Kontaktvermittlung an Kanzleien","Wie und wann Kontakt zu Rechtsanwälten vermittelt werden kann: nur auf Wunsch, mit getrennter Einwilligung und ohne Garantie auf Mandatsübernahme."],
kontakt:["Kontakt: Frage oder Anlagefall melden","Ihr Fall ist nicht aufgeführt oder Sie haben eine Frage? Schreiben Sie uns vertraulich. Keine Rechtsberatung, keine Erfolgsgarantie."],
"fall-radar":["Fall-Radar: aktuelle Anlegerfälle im Überblick","Alle dokumentierten Anlegerfälle nach Stand der Aktualisierung, mit dem jüngsten belegten Ereignis, Quelle und Datum. Für DE, AT, CH und LI."],
newsletter:["Newsletter für Anleger: Fälle, Urteile, Fristen","Der Fall-Radar per E-Mail: neue Anlegerfälle, Entscheidungen und Fristen mit Quelle und Datum. Ohne Werbung, ohne Erfolgsversprechen, jederzeit abbestellbar."],
vertrauen:["So arbeiten wir: Vertrauen und Transparenz","Unabhängig, quellenbasiert, ohne Erfolgsversprechen: Grundsätze, Finanzierung und Prüfmöglichkeiten von Anlegerschaden im Überblick."],
"laender-oesterreich":["Anlegerschaden Österreich: Rechte, Fristen, Hilfe","FMA-Warnungen, Verjährung nach § 1489 ABGB, Beschwerde und Schlichtung, AeW-Entschädigung, Verbandsklage und Anwalt: Überblick für Anleger in Österreich."],
"haftungsausschluss":["Haftungsausschluss und Hinweise zu den Inhalten","Keine Rechtsberatung, keine Garantie, Herkunft der Informationen, Verdacht ist kein Urteil: Haftungsausschluss und Hinweise von Anlegerschaden."],nutzungsbedingungen:["Nutzungsbedingungen","Regeln für Nutzung, Fallformular und kostenlose Kontaktvermittlung bei Anlegerschaden: Leistung, Kosten, Einwilligungen, Urheberrecht und Datenbanknutzung."],betroffenenrechte:["Auskunft, Widerruf und Löschung","Einwilligung widerrufen, Daten löschen oder Auskunft verlangen: Ihre Datenschutzrechte bei Anlegerschaden und wie Sie sie ausüben."],"hinweise-unternehmen":["Hinweise für genannte Unternehmen und Personen","Falsche oder überholte Angabe gefunden? So melden Unternehmen und Personen eine Richtigstellung oder Stellungnahme bei Anlegerschaden."],bildnachweise:["Bildnachweise und Lizenzen","Urheber und Lizenz der Symbolbilder auf Anlegerschaden, darunter Fotos von Pexels."],impressum:["Impressum","Impressum und Anbieterkennzeichnung von Anlegerschaden, dem unabhängigen Informationsportal für Anleger. Angaben zum Betreiber und zur Haftung."],datenschutz:["Datenschutzerklärung","Datenschutzerklärung von Anlegerschaden: Welche Daten verarbeitet werden, zu welchem Zweck, auf welcher Grundlage und welche Rechte Sie als Nutzer haben."],
"ratgeber-recovery-scam":["Recovery Scam: Geld zurück gegen Vorschuss?","Wer verlorenes Geld gegen Vorschuss zurückholen will, ist oft selbst Betrüger. So erkennen Sie Recovery-Scam-Angebote und was Betroffene stattdessen tun können."],
"ratgeber-verjaehrung-anlegerschaden":["Verjährung bei Anlegerschäden: DE, AT, CH, LI","Wie lange haben Anleger Zeit? Die Verjährungsfristen in Deutschland, Österreich, der Schweiz und Liechtenstein im Überblick, mit Fristbeginn und Quellen."],
"ratgeber-verbandsklage-sammelverfahren":["Verbandsklage und Sammelverfahren für Anleger","Wege für viele Geschädigte: Verbandsklage auf Abhilfe nach dem österreichischen QEG und Musterverfahren nach dem deutschen KapMuG, neutral erklärt."],
"ratgeber-anlegerentschaedigung-oesterreich":["Anlegerentschädigung Österreich: Was die AeW abdeckt","Wann greift die Anlegerentschädigung bei Ausfall einer Wertpapierfirma in Österreich, was ersetzt sie nicht und wie melden Anleger Ansprüche an?"],
"ratgeber-beschwerde-schlichtung-oesterreich":["Beschwerde und Schlichtung in Österreich","So gehen Anleger in Österreich vor: Beschwerde beim Unternehmen, Ombuds- und Schlichtungsstellen, Rolle der FMA und Vermittlerabfrage, Schritt für Schritt."],
"ratgeber-liechtenstein-gesellschaften-oesterreich":["Liechtenstein-Fälle für Anleger in Österreich","Dokumentierte Fälle mit Sitz oder Verfahren in Liechtenstein: TGI AG, Sun Contracting, Green Finance. Aufsicht, Insolvenz, Strafverfahren, mit Quellen und Stand."],
"ratgeber-urteile-oesterreich":["Aktuelle Urteile und Verfahren für Anleger (AT)","OGH-Entscheidungen, Strafverfahren, Aufsichtsbescheide und Sammelaktionen 2025/2026 für Anleger in Österreich im Überblick, mit Quellen und Hinweis auf das RIS."],
"ratgeber-warnungen-liechtenstein-bezug":["Warnungen mit Liechtenstein-Bezug: Klonfirmen","Die FMA Liechtenstein warnt vor Websites mit angeblichem Sitz in Vaduz und vor Klonfirmen. So erkennen Anleger falsche Adressen und prüfen Gesellschaften."],
"ratgeber-kosten-rechtsschutz":["Kosten und Rechtsschutz bei Anlegerschäden","Was die Durchsetzung von Ansprüchen kosten kann: Anwaltsgebühren, Gerichtskosten, Rechtsschutzversicherung und Finanzierung im neutralen Überblick."],
"fall-melden":["Fall melden: Anlagefall vertraulich schildern","Schildern Sie Ihren Anlagefall vertraulich in wenigen Schritten. Ihre Meldung wird nicht veröffentlicht. Keine Rechtsberatung, keine Erfolgsgarantie.",1],
suche:["Suche","Suche nach Unternehmen, Anlageprodukten und Schadensarten auf Anlegerschaden: Fälle, Ratgeber und Länderseiten durchsuchen.",1],admin:["Redaktion intern","Interner Redaktionsbereich von Anlegerschaden, nicht öffentlich und nicht für die Suche bestimmt.",1]};
const NOINDEX=new Set(["suche","admin","fall-melden"]);
function metaFor(h){let t,d,ni=NOINDEX.has(h);const o=OVM[h];
 if(o){t=o[0];d=o[1]}
 else{const c=CASES.find(x=>x.hash===h),s=SCH.find(x=>x.hash===h),a=ART.find(x=>x.hash===h),r=RAT_ALL.find(x=>x.hash===h);
  if(c){t=c.name+": Infos für Anleger, Quellen und Stand";d=c.name+": "+c.teaser}
  else if(s){t=s.name+": Ursachen, Rechte, erste Schritte";d=s.teaser+" "+s.txt[0].split(/(?<=\.)\s/)[0]}
  else if(a){t=a.title;d=a.lead+" "+plain(a.secs[0][1][0])}
  else if(r){t=r.title;d=r.lead}
  else{t=h;d=""}}
 const full=t.length+BR.length<=68?t+BR:t;
 return{t:full,h1:t,d:cut(d,155),ni}}
function setMeta(h){const m=metaFor(h),q=(s,a,v)=>{const e=document.head.querySelector(s);if(e)e.setAttribute(a,v)};document.title=m.t;q('meta[name="description"]',"content",m.d);q('link[rel="canonical"]',"href",SITE+pathOf(h));q('link[hreflang]',"href",SITE+pathOf(h));q('meta[property="og:title"]',"content",m.t);q('meta[property="og:description"]',"content",m.d);q('meta[property="og:url"]',"content",SITE+pathOf(h));document.head.querySelectorAll('script[type="application/ld+json"]').forEach(e=>e.remove())}
function route(){let h=curKey();const hh=location.hash.slice(1);
 if(hh&&V[hh]&&(!h||h==="home")){h=hh;history.replaceState({},"",pathOf(h))}
 const app=$("#app"),first=PRER;
 if(first&&app.dataset.k==="404"){PRER=false;fixLinks();return}
 if(!h||!V[h])h="home";
 cur=h;$("#drawer").classList.remove("open");
 if(!(first&&app.dataset.k===h))app.innerHTML=V[h]();
 if(V[h].after)V[h].after();
 fixLinks();
 $$("nav.m a").forEach(a=>a.classList.toggle("on",a.dataset.r===h));
 if(!["fall-melden"].includes(h)&&!$$("[data-case]").length)mem.pre="";
 if(!first){scrollTo(0,0);if(!window.__PRERENDER){autoRv();rvObs()}setMeta(h)}
 PRER=false;stk()}
document.addEventListener("click",e=>{const a=e.target.closest("a[data-r]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;e.preventDefault();go(a.dataset.r)});
