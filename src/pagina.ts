export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1901 — Seasonal Produce Calendar</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#38bdf833,transparent),radial-gradient(820px 520px at 112% 112%,#a3e6352b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#38bdf8,#a3e635);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:780px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0;margin-top:20px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:30px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #38bdf8}
.row.warn{border-left-color:#f87171}.row.best{border-left-color:#a3e635;background:rgba(255,255,255,.1)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#38bdf8,#a3e635);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.bar{height:12px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden;flex:1 1 140px;min-width:110px}
.bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#38bdf8,#a3e635)}
.chip{display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);font-size:13px;margin:2px}

.wheelwrap{display:flex;flex-wrap:wrap;gap:22px;align-items:center}
.wheel{flex:0 1 340px;min-width:240px}
.crates{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;flex:1 1 320px;min-width:0}
.crate{background:linear-gradient(180deg,rgba(56,189,248,.14),rgba(255,255,255,.05));border:2px solid rgba(56,189,248,.4);border-radius:16px;padding:14px;min-width:0}
.crate.peak{border-color:#a3e635;background:linear-gradient(180deg,rgba(163,230,53,.18),rgba(255,255,255,.05))}
.crate b{font-size:19px;display:block;overflow-wrap:anywhere}.crate span{color:#a9bccd;font-size:13px}
.badge{display:inline-block;margin-top:8px;padding:3px 10px;border-radius:999px;background:#a3e635;color:#0a1405;font-weight:800;font-size:12px}

</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1901</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><h2 data-i18n="hero"></h2><div class="wheelwrap"><div class="wheel" id="wheel"></div><div style="flex:1 1 320px;min-width:0"><h3 data-i18n="crates" style="margin-top:0"></h3><div class="crates" id="crates"></div></div></div></section>
<div class="kpis"><div class="kpi"><span data-i18n="inseason"></span><b id="k-in">–</b></div><div class="kpi"><span data-i18n="peakcount"></span><b id="k-peak">–</b></div><div class="kpi"><span data-i18n="coming"></span><b id="k-coming">–</b></div><div class="kpi"><span data-i18n="ending"></span><b id="k-ending">–</b></div></div>
<section class="card"><h2 data-i18n="tryit"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en":{"title":"Seasonal Produce Calendar","subtitle":"In season, at peak, coming next and ending — by month and region, private and offline.","hero":"Season wheel","crates":"Crates in season","peak":"peak","fruit":"fruit","vegetable":"vegetable","herb":"herb","inseason":"In season","peakcount":"At peak","coming":"Coming next month","ending":"Ending this month","month":"Month","region":"Region","none":"—","tryit":"Check a month and region","tryhint":"Paste JSON like the example (month 1-12, region: southeast, south, northeast, north, central-west).","run":"Show calendar","ok":"Calendar updated.","err":"Invalid JSON, month or region.","limits":"Honest limits: a rough built-in guide with simplified regional offsets. Real harvests move with weather and cultivar; not an official agricultural calendar."},"pt":{"title":"Calendário de Safras","subtitle":"Na safra, no pico, chegando e acabando — por mês e região, privado e offline.","hero":"Roda das estações","crates":"Caixas na safra","peak":"pico","fruit":"fruta","vegetable":"legume","herb":"erva","inseason":"Na safra","peakcount":"No pico","coming":"Chega no mês seguinte","ending":"Acaba neste mês","month":"Mês","region":"Região","none":"—","tryit":"Confira um mês e região","tryhint":"Cole JSON como o exemplo (month 1-12, region: southeast, south, northeast, north, central-west).","run":"Mostrar calendário","ok":"Calendário atualizado.","err":"JSON, mês ou região inválidos.","limits":"Limites honestos: guia aproximado embutido com deslocamentos regionais simplificados. Colheitas reais mudam com clima e cultivar; não é calendário agrícola oficial."},"es":{"title":"Calendario de Temporada","subtitle":"En temporada, en su máximo, llegando y terminando — por mes y región, privado y sin conexión.","hero":"Rueda de las estaciones","crates":"Cajas en temporada","peak":"máximo","fruit":"fruta","vegetable":"verdura","herb":"hierba","inseason":"En temporada","peakcount":"En su máximo","coming":"Llega el mes siguiente","ending":"Termina este mes","month":"Mes","region":"Región","none":"—","tryit":"Consulta un mes y región","tryhint":"Pega JSON como el ejemplo (month 1-12, region: southeast, south, northeast, north, central-west).","run":"Mostrar calendario","ok":"Calendario actualizado.","err":"JSON, mes o región no válidos.","limits":"Límites honestos: guía aproximada integrada con desplazamientos regionales simplificados. Las cosechas reales cambian con el clima y el cultivar; no es un calendario agrícola oficial."}};
let lang=localStorage.getItem("ara1901-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}

function render(){const d=data,t=I18N[lang];
 el("k-in").textContent=d.in_season.length; el("k-peak").textContent=d.peak_count;
 el("k-coming").textContent=d.coming_next.length; el("k-ending").textContent=d.ending.length;
 const max=Math.max.apply(null,d.by_month.map(m=>m.count));
 let seg="";
 d.by_month.forEach((m,i)=>{
  const a0=(i*30-90)*Math.PI/180, a1=((i+1)*30-93)*Math.PI/180;
  const r=118, cx=140, cy=140;
  const x0=cx+r*Math.cos(a0), y0=cy+r*Math.sin(a0), x1=cx+r*Math.cos(a1), y1=cy+r*Math.sin(a1);
  const col=m.month===d.month?"#a3e635":"rgba(56,189,248,"+(0.25+0.65*m.count/max)+")";
  seg+='<path d="M'+cx+" "+cy+" L"+x0.toFixed(1)+" "+y0.toFixed(1)+" A"+r+" "+r+" 0 0 1 "+x1.toFixed(1)+" "+y1.toFixed(1)+' Z" fill="'+col+'"/>';
  const am=(i*30-75)*Math.PI/180;
  seg+='<text x="'+(cx+96*Math.cos(am)).toFixed(1)+'" y="'+(cy+96*Math.sin(am)+4).toFixed(1)+'" fill="#06121f" font-size="13" font-weight="bold" text-anchor="middle">'+m.count+"</text>";});
 el("wheel").innerHTML='<svg viewBox="0 0 280 280" width="100%">'+seg
  +'<circle cx="140" cy="140" r="52" fill="#0b1220"/><text x="140" y="136" fill="#38bdf8" font-size="30" font-weight="bold" text-anchor="middle">'+d.month+'</text>'
  +'<text x="140" y="160" fill="#c8d6e4" font-size="13" text-anchor="middle">'+esc(d.region)+"</text></svg>";
 el("crates").innerHTML=d.in_season.map(p=>'<article class="crate'+(p.peak?" peak":"")+'"><b>'+esc(p.name[lang])+"</b><span>"
  +t[p.kind]+" · "+p.months.join("/")+"</span>"+(p.peak?'<br><span class="badge">'+t.peak+"</span>":"")+"</article>").join("")
  +'<article class="crate"><b>'+t.coming+"</b><span>"+(d.coming_next.join(", ")||t.none)+"</span></article>"
  +'<article class="crate"><b>'+t.ending+"</b><span>"+(d.ending.join(", ")||t.none)+"</span></article>";}

document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1901-lang",lang);apply();});
el("run").onclick=async()=>{try{const r=await fetch("/api/calendar",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
el("input").value=JSON.stringify({"month": 12, "region": "southeast"},null,2);
apply();
</script></body></html>
`;
