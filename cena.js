// O mesmo fundo vivo do menu do jogo
const MCP={"ceu":[0,0,760,270],"hor":[0,270,760,52],"tri":[0,322,760,110],"t00":[0,432,46,118],"t01":[46,432,46,118],"t02":[92,432,46,118],"t03":[138,432,46,118],"t04":[184,432,46,118],"t10":[230,432,46,96],"t11":[276,432,46,96],"t12":[322,432,46,96],"t13":[368,432,46,96],"t14":[414,432,46,96],"t20":[460,432,46,136],"t21":[506,432,46,136],"t22":[552,432,46,136],"t23":[598,432,46,136],"t24":[644,432,46,136],"esp0":[0,568,84,108],"esp1":[84,568,84,108]},MCI={},MCV={t:0},MBG={mx:0,my:0},TAU=Math.PI*2,save={},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const chH=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function mbgDrawR(g,w,h,dt){if(!MCI.ceu)return;const S=MCV,I=MCI,red=matchMedia('(prefers-reduced-motion: reduce)').matches;S.t+=red?0:dt;const t=S.t,em=h>w,y0=h-270,hz=166+y0;
 // a câmera passeia devagar pela estrada; em pé, fica perto do sol
 const vx=clamp((em?452-w*.56:452-w*.6)+Math.sin(t*.06)*(em?34:78)-MBG.mx*9,0,760-w),sol=452-vx|0,px=k=>-Math.round(vx*k+(452-w*.6)*(1-k));
 g.imageSmoothingEnabled=false;if(y0>0){g.fillStyle='#1a1228';g.fillRect(0,0,w,y0+1)}g.drawImage(I.ceu,px(.86)|0,y0-Math.round(MBG.my*2));
 const s2=452+px(.86);{const r=g.createRadialGradient(s2,hz-16,20,s2,hz-16,150);r.addColorStop(0,`rgba(255,220,140,${.2+.03*Math.sin(t*.8)})`);r.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=r;g.fillRect(s2-150|0,hz-166|0,300,166)}
 // bando de corvos cruzando de vez em quando
 {const q=(t*.021)%1*1.5;if(q<1)for(let i=0;i<7;i++){const a=w+30-q*(w+110)+i*9-(i>3?(i-3)*18:0)+Math.sin(t*.9+i)*3|0,b=hz-74+Math.abs(i-3)*5+Math.sin(t*1.1+i*2)*3|0,f=Math.sin(t*9+i*1.7);g.fillStyle='#1e0f18';g.fillRect(a,b,3,1);if(f>.2){g.fillRect(a-2,b-1,2,1);g.fillRect(a+3,b-1,2,1)}else if(f>-.5){g.fillRect(a-2,b,2,1);g.fillRect(a+3,b,2,1)}else{g.fillRect(a-1,b+1,2,1);g.fillRect(a+2,b+1,2,1)}}}
 const hx=px(.93);g.drawImage(I.hor,hx,hz-48);
 // fumaça do acampamento e as luzes dos lugares por onde você já passou
 for(let i=0;i<13;i++){const u=((t*.07+i/13)%1),a=150+hx+u*26+Math.sin(u*7+i)*2|0,b=hz-36-u*52|0,z=2+u*5|0;g.globalAlpha=(1-u)*.5;g.fillStyle='#3c1a24';g.fillRect(a,b,z,z)}g.globalAlpha=1;
 const B=save.rcb||{};if(B.oDono||B[2])for(const a of[116,200,186])if(Math.sin(t*7+a)>-.7){g.fillStyle='#ffce58';g.fillRect(a+hx,hz-14,2,2)}
 // o vento passa pelo trigal em ondas: cada fileira anda um pixel
 const H_=I.tri.height,tx=-Math.round(vx);for(let y=0;y<H_;){const q=2+(y*.09|0),d=y<8?0:Math.round(Math.sin(t*1.5-y*.16)*Math.min(1.6,y*.03));g.drawImage(I.tri,0,y,760,q,tx+d,hz-6+y,760,q);y+=q}
 g.drawImage(I['esp'+(Math.sin(t*2.3)>0?1:0)],(em?452+w*.19:556)+tx|0,hz-28);
 // palha voando
 for(let i=0;i<26;i++){const q=.5+chH(i,1)*.9,a=((chH(i,2)*w+t*26*q)%(w+20))-10|0,b=hz-26+chH(i,3)*120+Math.sin(t*q*2+i)*7|0;g.fillStyle=i%3?'#ffd880':'#e0903a';g.globalAlpha=.85;g.fillRect(a,b,Math.sin(t*5*q+i)>0?2:1,1)}g.globalAlpha=1;
 // espigas da frente, na altura do olho
 const n=Math.ceil(w/17)+3,fx=-Math.round(vx*1.35)%17;for(let i=0;i<n;i++){const k=i+Math.floor(vx*1.35/17),v=Math.sin(t*1.15-k*.42)*1.3+Math.sin(t*.37+k)*.6+.4,q=clamp(Math.round(v+1),0,4),im=I['t'+(((k*7)%3+3)%3)+q],a=i*17+fx-30,hh=(em?52:58)+((k*29)%17+17)%17+(Math.abs(a+23-sol)<46?-18:0);g.drawImage(im,0,0,46,hh,a,h-hh,46,hh)}}

const cv=document.getElementById('cena'),topo=cv.parentElement;let larg=0,alt=0,ant=0,visto=true;
function mede(){const W=topo.clientWidth,H=topo.clientHeight,s=Math.max(1,Math.floor(H/270));larg=Math.ceil(W/s);alt=Math.ceil(H/s);cv.width=larg;cv.height=alt;cv.style.width=larg*s+'px';cv.style.height=alt*s+'px';pinta(0)}
function pinta(dt){mbgDrawR(cv.getContext('2d'),larg,alt,dt)}
function laco(t){if(!visto)return;if(t-ant>=33){pinta(Math.min(.1,(t-ant)/1000));ant=t}requestAnimationFrame(laco)}
const folha=new Image();folha.onload=()=>{for(const k in MCP){const p=MCP[k],c=document.createElement('canvas');c.width=p[2];c.height=p[3];c.getContext('2d').drawImage(folha,p[0],p[1],p[2],p[3],0,0,p[2],p[3]);MCI[k]=c}mede();addEventListener('resize',mede);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!visto||v&&!ant){visto=true;ant=performance.now();requestAnimationFrame(laco)}visto=v}).observe(cv)}};folha.src='img/cena.png';
addEventListener('pointermove',e=>{MBG.mx=e.clientX/innerWidth*2-1;MBG.my=e.clientY/innerHeight*2-1},{passive:true});

// quem vai pra estrada
const placa=document.getElementById('quem');
document.querySelectorAll('.gente button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.gente button').forEach(x=>x.setAttribute('aria-pressed',x==b));placa.querySelector('h3').textContent=b.dataset.n;placa.querySelector('p').textContent=b.dataset.d});
