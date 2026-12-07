// ===== Version 3.1: wechselnde Fälle auf der Titelseite =====
{const PHR=["fall","recht","kap","beratung","hero","vaduz","kredit","casino","gold","sun","gf"];RAT.forEach((a,i)=>{a.img=PHR[i%PHR.length]})}
const LVN=6;
const lvList=()=>radarSorted().slice(0,LVN);
const lvSlide=c=>{const evs=c.events.filter(e=>e[1]!=="edit").slice(-3).reverse();return `<div class="lv-top"><span class="tag">${esc(c.country)}</span><span class="tag t2">${esc(c.cat)}</span><span class="lv-st">Stand ${esc(c.ver)}</span></div><h3>${esc(c.name)}</h3><p class="lv-tz">${esc(c.teaser)}</p><ul class="lv-ev">${evs.map(e=>`<li><b>${esc(e[0])}</b><span>${esc(e[2].length>170?e[2].slice(0,167).replace(/\s+\S*$/,"")+" …":e[2])}</span></li>`).join("")}</ul><a class="btn" href="#${c.hash}">Fall ansehen</a>`};
const lvH=()=>{const ls=lvList();return `<section class="wrap live" aria-label="Aktuelle Fälle im Wechsel" data-i="0"><div class="lv-h"><span class="lv-dot" aria-hidden="true"></span><b>Aktuell im Fall-Radar</b><span class="lv-t">Die Fälle wechseln automatisch. Zuletzt geprüft: ${esc(ls[0].ver)}</span><span class="lv-c"><button type="button" class="lv-pp" aria-label="Wechsel anhalten">Pause</button></span></div><div class="lv-b"><article class="lv-main" aria-live="off">${lvSlide(ls[0])}</article><ol class="lv-l">${ls.map((c,i)=>`<li><button type="button" class="lv-i${i?"":" on"}" data-k="${i}"><span class="lv-n">${esc(c.name)}</span><span class="lv-m">${esc(c.country)} · ${esc(c.cat)}</span></button></li>`).join("")}</ol></div><div class="lv-p" aria-hidden="true"><i></i></div></section>`};
{const _h=V.home,_a=V.home.after;V.home=()=>insAfterHero(_h(),lvH());if(_a)V.home.after=_a}
(()=>{if(navigator.webdriver===true)return;const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;const D=7000;let t=0,paused=false,user=false;
const root=()=>document.querySelector("#app .live");
const show=(r,i)=>{const ls=lvList();i=(i+ls.length)%ls.length;r.dataset.i=i;const m=r.querySelector(".lv-main");m.classList.add("sw");setTimeout(()=>{m.innerHTML=lvSlide(ls[i]);m.classList.remove("sw")},rm?0:220);r.querySelectorAll(".lv-i").forEach((b,k)=>b.classList.toggle("on",k===i));t=0};
const tick=()=>{const r=root();if(!r||document.hidden)return;const pb=r.querySelector(".lv-p i");if(paused||rm){if(pb)pb.style.width="0";return}if(r.matches(":hover")||r.contains(document.activeElement)&&!user){return}t+=100;if(pb)pb.style.width=Math.min(100,t/D*100)+"%";if(t>=D)show(r,(+r.dataset.i)+1)};
setInterval(tick,100);
document.addEventListener("click",e=>{const r=e.target.closest&&e.target.closest(".live");if(!r)return;const b=e.target.closest(".lv-i");if(b){show(r,+b.dataset.k);return}const p=e.target.closest(".lv-pp");if(p){paused=!paused;p.textContent=paused?"Fortsetzen":"Pause";p.setAttribute("aria-label",paused?"Wechsel fortsetzen":"Wechsel anhalten");t=0}});
const dt=()=>{const n=new Date(),s=n.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});const m=document.querySelector(".mast .wrap span");if(m)m.textContent=s};dt();setInterval(dt,60000);
const ap=document.getElementById("app");if(ap)new MutationObserver(dt).observe(ap,{childList:true});
})();
