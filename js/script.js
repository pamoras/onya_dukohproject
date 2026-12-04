const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Data (ganti dengan data & koordinat asli desa Anda)
const D=[
{n:"Air Terjun Tirta Asri",c:"alam",e:"💧",g:"linear-gradient(135deg,#2f7d9b,#7fd1c1)",d:"Air terjun setinggi 30 meter di tengah hutan pinus, cocok untuk trekking ringan.",k:"2,5 km dari balai desa",la:-7.79,lo:110.42},
{n:"Bukit Senja Giri",c:"alam",e:"🌄",g:"linear-gradient(135deg,#d98a2b,#f2c46d)",d:"Spot sunrise dan sunset dengan hamparan kabut dan sawah berundak.",k:"3 km dari balai desa",la:-7.81,lo:110.39},
{n:"Rumah Adat Joglo Pusaka",c:"budaya",e:"🛖",g:"linear-gradient(135deg,#8a5a3c,#c99a6b)",d:"Rumah adat berusia lebih dari 150 tahun, tempat upacara dan pertunjukan seni.",k:"Pusat desa",la:-7.8,lo:110.4},
{n:"Sanggar Tari & Gamelan",c:"budaya",e:"🎭",g:"linear-gradient(135deg,#7b4f9d,#c08bd9)",d:"Belajar menari dan memainkan gamelan langsung bersama seniman desa.",k:"500 m dari balai desa",la:-7.798,lo:110.405},
{n:"Kampung Kerajinan Bambu",c:"budaya",e:"🎋",g:"linear-gradient(135deg,#4f9d5b,#a6d98b)",d:"Lihat proses menganyam bambu dan bawa pulang suvenir karya pengrajin.",k:"1 km dari balai desa",la:-7.803,lo:110.398},
{n:"Warung Pawon Sawah",c:"kuliner",e:"🍲",g:"linear-gradient(135deg,#c2452f,#f09a6b)",d:"Masakan tradisional dengan bahan segar langsung dari kebun dan sawah warga.",k:"800 m dari balai desa",la:-7.801,lo:110.403}];
const B=[
{t:"Ritual Syukur Tanam",i:"🌾",p:"Upacara doa bersama para petani untuk memohon berkah sebelum musim tanam. Warga membawa sesaji hasil bumi dan makan bersama di pematang sawah."},
{t:"Tari Tradisional",i:"💃",p:"Tarian sakral dan hiburan yang diwariskan lintas generasi, diiringi gamelan. Pengunjung boleh ikut belajar gerakan dasarnya di sanggar."},
{t:"Kirab Busana Adat",i:"👘",p:"Arak-arakan warga berbusana adat lengkap keliling desa. Setiap motif kain menyimpan makna tentang kesuburan, kesabaran, dan kebersamaan."},
{t:"Gotong Royong",i:"🤝",p:"Nilai kebersamaan yang dijaga lewat kerja bakti membangun rumah, memperbaiki jalan, dan menyiapkan hajatan secara swadaya."}];
// Destinasi
const gd=$("#gd");
gd.innerHTML=D.map((x,i)=>`<article class="card rv" data-c="${x.c}"><div class="th" style="background:${x.g}">${x.e}<img src="assets/images/destinasi-${i+1}.jpg" alt="${x.n}" loading="lazy" onerror="this.remove()"></div><div class="cb"><span class="km">${x.k}</span><h3>${x.n}</h3><p>${x.d}</p><a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${x.la},${x.lo}">Buka di Google Maps <span>→</span></a></div></article>`).join("");
$("#ft").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$("#ft .chip").forEach(c=>c.classList.toggle("on",c===b));$$("#gd .card").forEach(c=>c.classList.toggle("h",b.dataset.f!=="all"&&c.dataset.c!==b.dataset.f))};
// Budaya tabs
$("#tb").innerHTML=B.map((x,i)=>`<button class="chip${i?"":" on"}" data-i="${i}">${x.t}</button>`).join("");
$("#pns").innerHTML=B.map((x,i)=>`<div class="pn${i?"":" on"}"><div class="ic">${x.i}</div><div><h3>${x.t}</h3><p>${x.p}</p></div></div>`).join("");
$("#tb").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$("#tb .chip").forEach(c=>c.classList.toggle("on",c===b));$$(".pn").forEach((p,i)=>p.classList.toggle("on",i==b.dataset.i))};
// Tema
const R=document.documentElement,T=$("#th");
const dk=()=>R.dataset.theme?R.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
try{const s=localStorage.getItem("tema");if(s)R.dataset.theme=s}catch(e){}
const ic=()=>T.textContent=dk()?"☀️":"🌙";ic();
T.onclick=()=>{const v=dk()?"light":"dark";R.dataset.theme=v;try{localStorage.setItem("tema",v)}catch(e){}ic()};
// Menu mobile
$("#menu").onclick=()=>$("#lk").classList.toggle("o");
$$("#lk a").forEach(a=>a.onclick=()=>$("#lk").classList.remove("o"));
// Typing
const W=["alam yang asri","budaya yang lestari","adat yang bermakna","keramahan warga desa"];let wi=0,ci=0,del=false;
(function tp(){const w=W[wi];$("#ty").textContent=w.slice(0,ci);
if(!del&&ci++==w.length){del=true;return setTimeout(tp,1500)}
if(del&&--ci<0){del=false;ci=0;wi=(wi+1)%W.length}
setTimeout(tp,del?40:80)})();
// Scroll: header, progress, parallax, to-top
addEventListener("scroll",()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
$("#hd").classList.toggle("s",y>40);$("#pg").style.width=(y/h*100)+"%";$("#up").classList.toggle("v",y>600);
if(y<innerHeight){$("#m1").style.transform=`translateY(${y*.08}px)`;$(".sun").style.marginTop=y*.25+"px"}},{passive:true});
$("#up").onclick=()=>scrollTo({top:0});
// Reveal + counter
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*.1+"s";io.observe(el)});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n,t=performance.now();
(function s(now){const p=Math.min((now-t)/1600,1);el.textContent=Math.floor(n*(1-Math.pow(1-p,3))).toLocaleString("id-ID")+(p==1?"+":"");if(p<1)requestAnimationFrame(s)})(t);co.unobserve(el)}),{threshold:.6});
$$("[data-n]").forEach(el=>co.observe(el));
// Galeri: foto dibaca dari folder assets/images/galeri-N.jpg; jika belum ada, tampil gradasi + ikon
const G=[["Air Terjun Tirta Asri","💧","#0e7490,#67e8f9"],["Kirab Busana Adat","👘","#be185d,#fda4af"],["Sawah Berundak","🌾","#15803d,#bef264"],["Tari Tradisional","💃","#7c3aed,#c4b5fd"],["Bukit Senja","🌄","#ea580c,#fdba74"],["Kerajinan Bambu","🎋","#047857,#6ee7b7"],["Rumah Joglo","🛖","#92400e,#fbbf24"],["Kuliner Desa","🍲","#b91c1c,#fca5a5"]];
$("#gal").innerHTML=G.map((g,i)=>`<figure class="gi" style="background:linear-gradient(135deg,${g[2]})"><span>${g[1]}</span><img src="assets/images/galeri-${i+1}.jpg" alt="${g[0]}" loading="lazy" onerror="this.remove()"><figcaption>${g[0]}</figcaption></figure>`).join("");
const lb=$("#lb"),pk=document.createElement("input");pk.type="file";pk.accept="image/*";let tg;
pk.onchange=()=>{const f=pk.files[0];if(!f||!tg)return;const im=new Image();im.src=URL.createObjectURL(f);im.alt=tg.textContent;tg.insertBefore(im,tg.querySelector("figcaption"))};
$("#gal").onclick=e=>{const f=e.target.closest(".gi");if(!f)return;const im=f.querySelector("img");
if(im){lb.querySelector("img").src=im.src;lb.querySelector("p").textContent=im.alt;lb.classList.add("o")}else{tg=f;pk.click()}};
lb.onclick=()=>lb.classList.remove("o");addEventListener("keydown",e=>e.key==="Escape"&&lb.classList.remove("o"));
$("#yr").textContent=new Date().getFullYear();
