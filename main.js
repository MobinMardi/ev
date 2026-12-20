(()=>{
const $=id=>document.getElementById(id),root=document.documentElement;
const lite=matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
const fine=matchMedia("(pointer:fine)").matches&&!lite;
if(lite)root.classList.add("lite");
$("yr").textContent=new Date().getFullYear();
const A=(...x)=>x;
const P=[
["mDev","Mobin Mardi","IGL",A("Jett")],
["SiLenT","Amin Mardi","Player",A("Reyna","Astra")],
["Kagami","Hossein Messgar","Player",A("Hush","Clove","Deadlock")],
["Mehdi","Mehdi Messgar","Player",A("Reyna","Sage")],
["Mjolnir","Matin Zare","Player",A("Sova"),"Mj\u00f6lnir"],
["HAddieS","Hadis Jabbarzadeh","Substitute",A("Raze","Killjoy")],
["Lavender","Amirali Jafari","Substitute",A("Neon","Cypher")],
["Ranger","Matin Ranjbar","Substitute",A("Neon","Breach")],
["Default","Mohammad Messgar","Substitute",A("Gekko"),"Peely"]
];
const tabs=[],stage=document.querySelector(".stage");let cur=-1,want=0;
const pics=P.map(p=>{const m=new Image(),nm=p[4]||p[0];m.width=m.height=1254;m.sizes="(max-width:760px) 88vw,440px";m.dataset.s=`img/players/${p[0]}-700.webp 700w,img/players/${p[0]}.webp 1254w`;m.dataset.u=`img/players/${p[0]}.webp`;m.alt=nm+", Exo Vanguard "+(p[2]==="IGL"?"IGL":p[2].toLowerCase());m.draggable=false;document.querySelector(".portrait").append(m);return m});
const ld=m=>{if(m.dataset.s){m.srcset=m.dataset.s;m.src=m.dataset.u;delete m.dataset.s}},ldAll=()=>pics.forEach(ld);ld(pics[0]);
if("IntersectionObserver"in window)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){ldAll();o.disconnect()}},{rootMargin:"1400px 0px"}).observe($("roster"));else ldAll();
addEventListener("load",()=>setTimeout(ldAll,4000));
function fit(){const s=$("bgname");s.style.fontSize="";const b=parseFloat(getComputedStyle(s).fontSize),w=s.offsetWidth;if(w)s.style.fontSize=Math.min(b*root.clientWidth*.92/w,root.clientWidth>900?320:170)+"px"}
let lw=root.clientWidth,rf=0;addEventListener("resize",()=>{if(root.clientWidth===lw)return;lw=root.clientWidth;cancelAnimationFrame(rf);rf=requestAnimationFrame(fit)});
document.fonts&&document.fonts.load("500 100px Tektur").then(fit);
$("rowMain").classList.add("main-r");
P.forEach((p,i)=>{const b=document.createElement("button"),nm=p[4]||p[0];b.className="tab";b.innerHTML=`<i>${String(i+1).padStart(2,"0")}</i>${nm}`;b.setAttribute("role","tab");b.setAttribute("aria-label",nm);b.onclick=()=>show(i);(p[2]==="Substitute"?$("rowSub"):$("rowMain")).append(b);tabs.push(b)});
function apply(i){const p=P[i],nm=p[4]||p[0];cur=i;
pics.forEach((m,j)=>m.classList.toggle("on",j===i));
$("pname").textContent=nm;$("bgname").textContent=nm;fit();$("preal").textContent=p[1];$("prole").textContent=p[2];
$("count").textContent=String(i+1).padStart(2,"0")+" / "+String(P.length).padStart(2,"0");
$("badge").src="img/logo.webp";
$("chips").innerHTML=p[3].map((a,k)=>`<span style="--i:${k}"><img src="img/agents/${a}_icon.webp" alt="" width="40" height="40">${a}</span>`).join("");
tabs.forEach((b,j)=>b.setAttribute("aria-selected",j===i))}
function show(i){i=(i+P.length)%P.length;if(i===want)return;want=i;
ld(pics[i]);pics[i].decode().catch(()=>{}).then(()=>{if(want!==i||cur===i)return;const d=i>cur?1:-1;apply(i);
if(!lite)[$("card"),$("pinfo")].forEach(el=>el.animate([{opacity:0,translate:d*24+"px 0"},{opacity:1,translate:"0 0"}],{duration:450,easing:"cubic-bezier(.2,.8,.2,1)"}))})}
$("prev").onclick=()=>show(want-1);$("next").onclick=()=>show(want+1);
document.addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("#roster")){if(e.key==="ArrowRight")show(want+1);if(e.key==="ArrowLeft")show(want-1)}});
let sx=null;const card=$("card");card.addEventListener("pointerdown",e=>{sx=e.clientX});card.addEventListener("pointerup",e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)show(want+(e.clientX<sx?1:-1));sx=null});
apply(0);
document.querySelectorAll("[data-r]").forEach(el=>{const sib=[...el.parentNode.children].filter(c=>c.hasAttribute("data-r"));el.style.setProperty("--i",Math.min(sib.indexOf(el),5))});
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("[data-r]").forEach(el=>io.observe(el))}else document.querySelectorAll("[data-r]").forEach(el=>el.classList.add("in"));
const nav=$("nav"),prog=$("prog"),mn=$("mani");mn.innerHTML=mn.textContent.split(" ").map(w=>`<span>${w}</span>`).join(" ");const ws=[...mn.children];let lastN=-1,t=0;
function updMani(){const r=mn.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3))),n=lite?ws.length:Math.round(p*ws.length);if(n!==lastN){lastN=n;ws.forEach((w,i)=>w.classList.toggle("on",i<n))}}
let maniOn=!("IntersectionObserver"in window);
function onScroll(){t=0;const y=scrollY,h=root.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?y/h:0})`;nav.classList.toggle("sc",y>40);if(maniOn)updMani()}
if(!maniOn)new IntersectionObserver(es=>{maniOn=es[es.length-1].isIntersecting;updMani()},{rootMargin:"120px 0px"}).observe(mn);
addEventListener("scroll",()=>{if(!t)t=requestAnimationFrame(onScroll)},{passive:true});onScroll();
const items=["Exo Vanguard","VALORANT","Dominate","Persia"];$("marq").innerHTML="<div>"+items.map(x=>`<span>${x}</span>`).join("").repeat(4)+"</div>";
const bg=$("burger"),mu=$("menu");function tog(o){mu.classList.toggle("on",o);bg.setAttribute("aria-expanded",o)}bg.onclick=()=>tog(bg.getAttribute("aria-expanded")!=="true");mu.querySelectorAll("a").forEach(a=>a.onclick=()=>tog(false));
const L=$("loader"),pct=$("pct"),bar=$("bar");let loaded=document.readyState==="complete";addEventListener("load",()=>loaded=true);setTimeout(()=>loaded=true,5000);const t0=performance.now(),dur=lite?300:2200;
(function tick(){const k=Math.min((performance.now()-t0)/dur,1),v=Math.round((loaded?k:Math.min(k,.9))*100);pct.textContent=String(v).padStart(3,"0");bar.style.transform=`scaleX(${v/100})`;if(v<100)return requestAnimationFrame(tick);L.classList.add("out");setTimeout(()=>root.classList.add("ready"),lite?0:600);setTimeout(()=>L.remove(),2200)})();
})();
