// pads de démonstration (visuel uniquement, aucun son)
const pads = [["🔔","Ding","#3be6f5"],["📯","Klaxon","#ff4f9e"],["🥁","Ba dum tss","#9b6bff"],["🎺","Trombone","#f3b94c"],["🪙","Pièce","#f3b94c"],["⚡","Laser","#3be6f5"],["🦘","Boing","#4fc274"],["❌","Buzzer","#ef5a5a"],["🏆","Victoire","#9b6bff"]];
const host = document.getElementById("pads");
pads.forEach(([e, t, c]) => { const d = document.createElement("div"); d.className = "pad"; d.style.setProperty("--c", c); d.innerHTML = `<i>${e}</i>${t}`; host.appendChild(d); });
const els = [...host.children];
let last = -1;
function pulse(){
  els.forEach(x => x.classList.remove("on"));
  let i; do { i = Math.floor(Math.random() * els.length); } while (i === last);
  last = i; void els[i].offsetWidth; els[i].classList.add("on");
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches){ pulse(); setInterval(pulse, 1800); }

// vidéo YouTube : chargée seulement au clic (youtube-nocookie)
const yt = document.getElementById("yt");
if (yt) yt.addEventListener("click", e => {
  e.preventDefault();
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt.dataset.id)}?autoplay=1&rel=0`;
  f.title = "Tuto Soundboard Discord";
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  const box = document.createElement("div"); box.className = "yt on"; box.appendChild(f);
  yt.replaceWith(box);
});

// hexagones flottants
const cv = document.getElementById("hex"), ctx = cv.getContext("2d");
let W, H, hx = [];
function size(){ W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio; }
size(); addEventListener("resize", size);
for (let i = 0; i < 22; i++) hx.push({ x: Math.random(), y: Math.random(), r: 4 + Math.random() * 10, v: .00015 + Math.random() * .0004, h: Math.random() < .5 ? "59,230,245" : (Math.random() < .5 ? "155,107,255" : "255,79,158"), a: .08 + Math.random() * .18 });
function draw(){
  ctx.clearRect(0, 0, W, H);
  for (const p of hx){
    p.y -= p.v; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
    const x = p.x * W, y = p.y * H, r = p.r * devicePixelRatio;
    ctx.beginPath();
    for (let k = 0; k < 6; k++){ const a = Math.PI / 3 * k - Math.PI / 2; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); }
    ctx.closePath(); ctx.strokeStyle = `rgba(${p.h},${p.a})`; ctx.lineWidth = devicePixelRatio; ctx.stroke();
  }
  requestAnimationFrame(draw);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
