const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5518997575875";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,a.dataset.wa||"Olá! Vi o site da Academia Bolt e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.62);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// horário de Birigui (UTC-3 o ano todo): os campos UTC desta data são a hora local
const S=[[5,22]],H={0:[],1:S,2:S,3:S,4:S,5:S,6:[[8,12],[15,17]]},SEM=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],grande=s=>s[0].toUpperCase()+s.slice(1);
const agora=()=>{const n=new Date(Date.now()-108e5),d=n.getUTCDay(),t=n.getUTCHours()+n.getUTCMinutes()/60,on=H[d].find(j=>t>=j[0]&&t<j[1]),vem=H[d].find(j=>t<j[0]);let s;if(on)s=`até as ${on[1]}h de hoje`;else if(vem)s=`${H[d].indexOf(vem)?"reabre":"abre"} hoje às ${vem[0]}h`;else{let i=1;while(!H[(d+i)%7].length)i++;s=`abre ${i==1?"amanhã":SEM[(d+i)%7]} às ${H[(d+i)%7][0][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=grande(s);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",!!on));
$$(".dias li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hj",h);$$(".faixa i",l).forEach(f=>{const a=+f.dataset.a,z=+f.dataset.z,g=h&&l.classList.contains("vi")?Math.min(1,Math.max(0,(t-a)/(z-a))):0;$("em",f).style.clipPath=`inset(0 0 0 ${(g*100).toFixed(1)}%)`})})};agora();setInterval(agora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("vi");io.unobserve(e.target);if(e.target.matches(".dias li"))agora()}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));
