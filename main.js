(()=>{
const $=id=>document.getElementById(id),root=document.documentElement;
const lite=matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
const fine=matchMedia("(pointer:fine)").matches&&!lite;
if(lite)root.classList.add("lite");
$("yr").textContent=new Date().getFullYear();
const A=(...x)=>x;
const P=[
["mDev","Mobin Mardi","IGL",A("Jett","Omen")],
["SiLenT","Amin Mardi","Player",A("Skye","Astra")],
["Kagami","Hossein Messgar","Player",A("Reyna","Deadlock")],
["Mehdi","Mehdi Messgar","Player",A("Reyna","Sage")],
["Mjolnir","Matin Zareh","Player",A("Reyna","Sova"),"Mj\u00f6lnir"],
["HAddieS","Hadis Jabbarzadeh","Substitute",A("Raze","Killjoy")],
["Lavender","Amirali Jafari","Substitute",A("Neon","Cypher")],
["Default","Mohammad Messgar","Substitute",A("Gekko"),"Peely"]
];
const img=$("pimg"),tabs=[],stage=document.querySelector(".stage");let cur=-1;
function fit(){const s=$("bgname");s.style.fontSize="";const b=parseFloat(getComputedStyle(s).fontSize),w=s.offsetWidth;if(w)s.style.fontSize=Math.min(b*root.clientWidth*.92/w,root.clientWidth>900?320:170)+"px"}
addEventListener("resize",()=>fit());document.fonts&&document.fonts.ready.then(fit);
P.forEach((p,i)=>{const b=document.createElement("button"),t=document.createElement("img"),l=document.createElement("span"),nm=p[4]||p[0];
t.src="img/players/Default-t.webp";t.alt="";t.width=t.height=116;t.loading="lazy";t.decoding="async";l.textContent=nm;
b.className="tab";b.append(t,l);b.setAttribute("role","tab");b.setAttribute("aria-label",nm);b.onclick=()=>show(i);
(p[2]==="Substitute"?$("rowSub"):$("rowMain")).append(b);tabs.push(b)});
function apply(i){const p=P[i],nm=p[4]||p[0];cur=i;
img.srcset=`img/players/${p[0]}-700.webp 700w,img/players/${p[0]}.webp 1200w`;img.src=`img/players/${p[0]}.webp`;img.alt=nm+", Exo Vanguard "+p[2].toLowerCase();
$("pname").textContent=nm;$("bgname").textContent=nm;fit();$("preal").textContent=p[1];$("prole").textContent=p[2]==="IGL"?"In-game leader":p[2];
$("count").textContent=String(i+1).padStart(2,"0")+" / "+String(P.length).padStart(2,"0");
$("badge").src=p[2]==="Substitute"?"img/logo-sub.webp":"img/logo-main.webp";
$("chips").innerHTML=p[3].map((a,k)=>`<span style="--i:${k}"><img src="img/agents/${a}_icon.webp" alt="" width="40" height="40">${a}</span>`).join("");
tabs.forEach((b,j)=>b.setAttribute("aria-selected",j===i))}
function show(i){i=(i+P.length)%P.length;if(i===cur)return;root.style.setProperty("--dir",i>cur?1:-1);document.startViewTransition&&!lite?document.startViewTransition(()=>apply(i)):apply(i)}
$("prev").onclick=()=>show(cur-1);$("next").onclick=()=>show(cur+1);
document.addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("#roster")){if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)}});
let sx=null;const card=$("card");card.addEventListener("pointerdown",e=>{sx=e.clientX});card.addEventListener("pointerup",e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)show(cur+(e.clientX<sx?1:-1));sx=null});
apply(0);
P.slice(0,5).forEach((p,i)=>{const b=document.createElement("button"),nm=p[4]||p[0];b.className="slat";b.style.setProperty("--i",i);
b.innerHTML=`<img src="img/players/${p[0]}-700.webp" alt="" width="700" height="700"><span><b>${nm}</b>${p[2]==="IGL"?"<small>In-game leader</small>":""}</span>`;
b.onclick=()=>{show(i);$("roster").scrollIntoView()};$("lineup").append(b)});
document.querySelectorAll("[data-r]").forEach(el=>{const sib=[...el.parentNode.children].filter(c=>c.hasAttribute("data-r"));el.style.setProperty("--i",Math.min(sib.indexOf(el),5))});
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("[data-r]").forEach(el=>io.observe(el))}else document.querySelectorAll("[data-r]").forEach(el=>el.classList.add("in"));
const nav=$("nav"),prog=$("prog");let t=0,ly=0;
addEventListener("scroll",()=>{if(!t)t=requestAnimationFrame(()=>{t=0;const y=scrollY,h=root.scrollHeight-innerHeight;
prog.style.transform=`scaleX(${h>0?y/h:0})`;nav.classList.toggle("hide",y>ly&&y>240);ly=y;})},{passive:true});
if(fine){document.querySelectorAll(".lcard").forEach(a=>a.addEventListener("pointermove",e=>{const r=a.getBoundingClientRect();a.style.setProperty("--x",e.clientX-r.left+"px");a.style.setProperty("--y",e.clientY-r.top+"px")}));const hero=$("hero");hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(3));hero.style.setProperty("--my",((e.clientY-r.top)/r.height-.5).toFixed(3))},{passive:true})}
setTimeout(()=>{const c=$("curtain");c&&c.remove()},2500);
})();
