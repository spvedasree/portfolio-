const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText('spvedasree@gmail.com');b.textContent='Copied'}catch{b.textContent='Select the address below'}};
addEventListener('scroll',()=>$('#prog').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`,{passive:true});
$$('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
if(!calm){
 const io=new IntersectionObserver(es=>es.forEach(({isIntersecting,target})=>{if(!isIntersecting)return;io.unobserve(target);target.classList.add('on');
  target.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n;let t0;const step=t=>{t0??=t;const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-(1-p)**3));p<1&&requestAnimationFrame(step)};requestAnimationFrame(step)})}),{threshold:.15});
 $$('.rv').forEach(el=>io.observe(el));
 const f=$('#frame'),h=$('header');
 h.onpointermove=e=>f.style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*5}deg) rotateX(${(.5-e.clientY/innerHeight)*3}deg)`;
 h.onpointerleave=()=>f.style.transform='';
}
const c=$('#net'),x=c.getContext('2d');let pts=[],W,H;
function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;pts=Array.from({length:Math.min(55,W*H/22000|0)},()=>({x:Math.random()*W,y:Math.random()*H,u:(Math.random()-.5)*.35,v:(Math.random()-.5)*.35}))}
function draw(){x.clearRect(0,0,W,H);pts.forEach((p,i)=>{p.x=(p.x+p.u+W)%W;p.y=(p.y+p.v+H)%H;x.fillStyle='#e3b566aa';x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill();
 for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle=`rgba(154,180,220,${(1-d/120)*.25})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
 calm||requestAnimationFrame(draw)}
size();draw();addEventListener('resize',()=>{size();calm&&draw()});
