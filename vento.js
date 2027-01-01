// O vento da estrada: folha no pôr do sol, brasa no arraial, neve no fim. Tudo desenhado aqui, em pixel do tamanho do resto do site
(()=>{const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,raiz=document.documentElement,R=Math.random;raiz.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// ---- desenho das folhas: cada uma vira 8 giros x 3 inclinações ----
const MOLDE=[['....a....','.a.aba.a.','.abababa.','aabbcbbaa','.abbcbba.','..abcba..','.aabcbaa.','....c....','....c....'],['....aa.','...abba','..abcba','.abcba.','.acbba.','acba...','c......'],['......','abbbbc','......']],
 COR=[['#7a2812','#d8651e','#ffb347'],['#5e1620','#b8322a','#f07a4a'],['#8a5c1e','#d09a34','#f8dc84'],['#4e2a1c','#8f5228','#d09050']],FOL=[];
for(const m of MOLDE)for(const c of COR){const q=[];for(let gi=0;gi<8;gi++)for(const ac of[1,.6,.25]){const k=document.createElement('canvas');k.width=k.height=11;const g=k.getContext('2d'),a=gi*Math.PI/4,w=m[0].length,h=m.length;for(let y=0;y<11;y++)for(let x=0;x<11;x++){const X=x-5,Y=(y-5)/ac,u=Math.round(X*Math.cos(a)+Y*Math.sin(a)+(w-1)/2),v=Math.round(-X*Math.sin(a)+Y*Math.cos(a)+(h-1)/2),p=m[v]&&m[v][u];if(p&&p!='.'){g.fillStyle=c['abc'.indexOf(p)];g.fillRect(x,y,1,1)}}q.push(k)}FOL.push(q)}

const cv=document.createElement('canvas');cv.id='vento';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);const g=cv.getContext('2d');
let S=3,W=0,H=0,rol=scrollY,raj=0,mx=-999,my=-999,pmx=0,ant=0,T=0;const P=[],SUP=[];
function mede(){S=innerWidth<820?2:3;W=Math.ceil(innerWidth/S);H=Math.ceil(innerHeight/S);cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';for(const s of SUP)s.nv=null}
// superfícies onde folha e neve pousam; d = quantos pixels abaixo do topo fica a madeira
$$('[data-pousa]').forEach(el=>SUP.push({el,d:+el.dataset.pousa||0,pou:[],nv:null}));
// em que trecho da estrada a tela está: 0 folha, 1 brasa, 2 neve
const marco=id=>{const e=$(id);return e?e.getBoundingClientRect().top+scrollY:1e9};
function trecho(){const c=scrollY+innerHeight*.6;const a=marco('#arraial'),b=marco('#instalar');return c<a?0:c<b?1:2}
function nasce(tp,topo){const p={tp,x:R()*(W+40)-20,y:topo?-8-R()*20:R()*H,f:R()*6.28,z:.6+R()*.7,im:FOL[(R()<.2?8:R()<.55?0:4)+(R()*4|0)],cr:0};if(tp==1)p.y=topo?H+4+R()*30:R()*H;if(tp==2)p.t=R()<.22?2:1;return p}
const alvo=tr=>calmo?0:Math.round((tr==0?34:tr==1?46:110)*Math.min(1,W*H/110000+.25));
function sopra(x,y,n,f=1){if(calmo)return;for(let i=0;i<n;i++){const p=nasce(0,0);p.x=x+R()*30-15;p.y=y+R()*8-4;p.ix=(R()-.5)*150*f;p.iy=-(30+R()*70)*f;P.push(p)}}

function passo(dt){T+=dt;const tr=trecho(),dr=(scrollY-rol)/S;rol=scrollY;raj*=Math.exp(-dt*1.6);raj=Math.max(-90,Math.min(90,raj+Math.max(-20,Math.min(20,dr*.5))));
 const vt=9+Math.sin(T*.35)*7+Math.sin(T*.9)*3;let n=0;for(const p of P)if(p.tp==tr)n++;if(n<alvo(tr)&&R()<(dt*alvo(tr)/3.5))P.push(nasce(tr,1));
 const ret=SUP.map(s=>s.el.getBoundingClientRect());
 for(let i=P.length;i--;){const p=P[i],y0=p.y;p.f+=dt*(1.6+p.z);p.ix=(p.ix||0)*Math.exp(-dt*2);p.iy=(p.iy||0)*Math.exp(-dt*2.2);
  // o mouse empurra o ar em volta
  {const a=p.x-mx,b=p.y-my,d=Math.hypot(a,b);if(d<26&&Math.abs(pmx)>1){p.ix+=pmx*.9;p.iy-=Math.abs(pmx)*.35}}
  if(p.tp==0){p.x+=(vt*p.z+Math.sin(p.f)*20+Math.abs(raj)*.5+p.ix)*dt;p.y+=(13*p.z+Math.cos(p.f*2)*7+p.iy)*dt-dr*p.z*.75}
  else if(p.tp==1){p.x+=(Math.sin(p.f*1.3)*12+vt*.4+p.ix)*dt;p.y+=(-22*p.z+p.iy)*dt-dr*p.z*.75}
  else{p.x+=(vt*.5*p.z+Math.sin(p.f*.7)*6+Math.abs(raj)*.4+p.ix)*dt;p.y+=(19*p.z+p.iy)*dt-dr*p.z*.75}
  // pouso: só quem vem de cima e cruza a borda
  if(p.tp!=1&&p.y>y0-.01||p.tp!=1&&dr<0)for(let k=0;k<SUP.length;k++){const r=ret[k],s=SUP[k],b=(r.top+s.d)/S;if(r.bottom<0||r.top>innerHeight||p.x<r.left/S+3||p.x>r.right/S-3)continue;const y1=y0-dr;if(y1<=b&&p.y>=b){const dx=p.x-r.left/S;
    if(p.tp==0){if(s.pou.length<9&&R()<.6){s.pou.push({dx,im:p.im,q:(R()*8|0)*3+1+(R()<.5?1:0),f:12+R()*20});p.fim=1}}
    else{const nv=s.nv||(s.nv=new Float32Array(Math.ceil(r.width/S))),j=dx|0;for(let m=-2;m<=2;m++)if(j+m>=0&&j+m<nv.length)nv[j+m]=Math.min(4.4,nv[j+m]+.3*(3-Math.abs(m))*p.t/3);p.fim=1}break}}
  if(p.fim||p.tp!=1&&p.y>H+14||p.tp==1&&p.y<-6||p.x>W+40||p.x<-60||p.y<-260||p.y>H+260||p.tp!=tr&&P.length>160)P.splice(i,1)}
 // folha pousada cai sozinha depois de um tempo, ou voa se o mouse chega perto
 SUP.forEach((s,k)=>{const r=ret[k];if(r.bottom<-50||r.top>innerHeight+50)return;for(let i=s.pou.length;i--;){const o=s.pou[i],x=r.left/S+o.dx,y=(r.top+s.d)/S;o.f-=dt;const perto=Math.hypot(x-mx,y-my)<20&&Math.abs(pmx)>.5;if(o.f<0||perto||Math.abs(raj)>70&&R()<.06){s.pou.splice(i,1);P.push({...nasce(0,0),x,y:y+2,im:o.im,ix:perto?pmx*6:20,iy:perto?-55:-20,cr:1})}}
  if(s.nv&&Math.abs(pmx)>1){const j=mx-r.left/S|0;if(Math.abs(my-(r.top+s.d)/S)<9&&j>=-4&&j<s.nv.length+4)for(let m=-4;m<=4;m++)if(s.nv[j+m]>.6){const q={...nasce(2,0),x:mx+m,y:my-2,ix:pmx*4+(R()-.5)*40,iy:-30-R()*40,t:1};s.nv[j+m]=0;P.push(q)}}});
 pmx*=.7;return ret}

function pinta(ret){g.clearRect(0,0,W,H);
 SUP.forEach((s,k)=>{const r=ret[k];if(r.bottom<0||r.top>innerHeight)return;const x0=Math.round(r.left/S),y=Math.round((r.top+s.d)/S);if(s.nv){for(let j=0;j<s.nv.length;j++){const h=Math.round(s.nv[j]);if(h>0){g.fillStyle='#eef5ff';g.fillRect(x0+j,y-h+1,1,h);g.fillStyle='#a9c0de';g.fillRect(x0+j,y+1,1,1)}}}for(const o of s.pou)g.drawImage(o.im[o.q],x0+o.dx-5|0,y-7)});
 for(const p of P){if(p.tp==0){const a=Math.abs(Math.sin(p.f*.8)),q=((p.f*.9|0)%8)*3+(a>.66?0:a>.3?1:2);g.drawImage(p.im[q],p.x-5|0,p.y-5|0)}
  else if(p.tp==1){const k=Math.sin(p.f*7);if(k>-.6){g.fillStyle=k>.5?'#ffe08a':p.z>.95?'#ff9a3a':'#d8481e';const t=p.z>1.05?2:1;g.fillRect(p.x|0,p.y|0,t,t)}}
  else{g.fillStyle=p.z>.9?'#f6faff':'#b8cae6';g.fillRect(p.x|0,p.y|0,p.t,p.t)}}}
function laco(t){requestAnimationFrame(laco);if(t-ant<30)return;const dt=Math.min(.06,(t-ant)/1000);ant=t;pinta(passo(dt))}

// ---- a noite chega enquanto se desce, e a lanterna vai com o mouse ----
const noite=document.createElement('div');noite.id='noite';document.body.prepend(noite);let lx=innerWidth/2,ly=innerHeight*.4,ax=lx,ay=ly;
function escurece(){const a=innerHeight*.9,b=marco('#instalar');noite.style.setProperty('--n',Math.max(0,Math.min(1,(scrollY-a*.5)/(b-a))).toFixed(2));const c=$('#cena');if(c&&scrollY<innerHeight*1.2&&!calmo)c.style.transform=`translateY(${Math.round(scrollY*.28/S)*S}px)`}
addEventListener('scroll',escurece,{passive:true});
addEventListener('pointermove',e=>{const x=e.clientX/S;if(e.pointerType=='mouse'){pmx=Math.max(-14,Math.min(14,x-mx));if(mx<-900)pmx=0;mx=x;my=e.clientY/S}ax=e.clientX;ay=e.clientY},{passive:true});
addEventListener('pointerleave',()=>{mx=my=-999});

// ---- tábuas que descem na corda quando entram na tela; vídeo só toca quando aparece ----
const ve=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('veio');ve.unobserve(e.target)}}),{threshold:.18});$$('.desce').forEach(e=>ve.observe(e));
const vd=new IntersectionObserver(L=>L.forEach(e=>{const v=e.target;if(e.isIntersecting&&!calmo)v.play().catch(()=>{});else v.pause()}),{threshold:.3});$$('video').forEach(v=>{if(calmo)v.controls=true;vd.observe(v)});
$$('.b').forEach(b=>{const f=()=>{const r=b.getBoundingClientRect();sopra((r.left+r.width/2)/S,r.top/S,5)};b.addEventListener('pointerenter',f);b.addEventListener('click',()=>{const r=b.getBoundingClientRect();raj=90;sopra((r.left+r.width/2)/S,r.top/S,34,1.7)})});

// ---- rodapé: quem foi escolhido foge dos bichos pela neve ----
const fc=$('#fuga'),fg=fc.getContext('2d'),IM={},nomes=['b_abob','b_lanc','b_javali','d_cerca','d_arvore','d_lampiao','p_freira','p_bruxa','p_guarda','p_vento'];let fw=0,fh=108,fs=3,fv=false,ft=0,heroi='p_freira';
Promise.all(nomes.map(n=>new Promise(ok=>{const i=IM[n]=new Image();i.onload=i.onerror=ok;i.src='img/'+n+'.png'}))).then(()=>{medeF();pintaF(0);if(!calmo)new IntersectionObserver(([e])=>{fv=e.isIntersecting;if(fv)requestAnimationFrame(lacoF)}).observe(fc)});
function medeF(){fs=innerWidth<820?2:3;fw=Math.ceil(innerWidth/fs);fc.width=fw;fc.height=fh;fc.style.width=fw*fs+'px';fc.style.height=fh*fs+'px'}
const hs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)},meio=(v,m)=>((v%m)+m)%m;
function pintaF(dt){ft+=dt;const t=ft,G=fg,F=(c,x,y,w,h)=>{G.fillStyle=c;G.fillRect(x|0,y|0,w,h)};G.imageSmoothingEnabled=false;const ch=88;
 ['#0b0a1e','#100e28','#161434','#1e1b42','#292450'].forEach((c,i)=>{F(c,0,i*18,fw,ch-i*18);if(i)for(let x=0;x<fw;x+=2)F(c,x+(i&1),i*18-1,1,1)});
 for(let i=0;i<60;i++){const x=hs(i,1)*fw,y=hs(i,2)*52;if(Math.sin(t*1.5+i*3)>-.7)F(i%5?'#8f96c8':'#f4eecb',x,y,1,1)}
 {const X=fw*.78|0,Y=24,r=15;for(let y=-r;y<=r;y++){const w=Math.sqrt(r*r-y*y)|0;F('#f6ecc4',X-w,Y+y,w*2+1,1);F('#d8c898',X+w-(w>4?4:w),Y+y,w>4?5:1,1)}for(const g2 of[-9,-4,4,9])for(let y=-11;y<=12;y++)if((y+g2&1)==0)F('#e4d6a6',X+g2+(g2<0?-1:1)*-(Math.abs(y)>8?1:0),Y+y,1,1);F('#9a8a5a',X-1,Y-18,3,4);F('#9a8a5a',X+1,Y-20,2,3);const cara=['...#.......#...','..###.....###..','.#####...#####.','...............','.......#.......','...............','#.............#','###..##.##..###','.#############.','..##.###.###.#.','....#..#..#....'];cara.forEach((l,y)=>[...l].forEach((c,x)=>{if(c=='#')F('#6a5638',X-7+x,Y-6+y,1,1)}))}
 const v=62,m1=t*v*.12,m2=t*v*.35,m3=t*v;
 for(let x=0;x<fw;x++){const a=x+m1,h=14+Math.sin(a*.021)*7+Math.sin(a*.05)*3|0;F('#1a1638',x,ch-h-6,1,h+6);F('#37356a',x,ch-h-6,1,1)}
 for(let i=Math.floor(m2/70)-1;i<(m2+fw)/70+1;i++){const x=i*70+hs(i,3)*40-m2|0,h=26+hs(i,4)*20|0;for(let y=0;y<h;y++){const w=(y%9)*.55+y*.16|0;F('#3a3d72',x-w,ch-h+y,w*2+1,1);F('#2b2c5a',x+1,ch-h+y,w,1);if(y%9<2)F('#9fb2dc',x-w,ch-h+y,w+1,1)}}
 F('#8ea3ca',0,ch-4,fw,3);F('#d6e3f6',0,ch-3,fw,fh);for(let x=-(m3%6)|0;x<fw;x+=6)F('#f2f7ff',x,ch-3,3,1);
 for(let i=Math.floor(m3/46)-1;i<(m3+fw)/46+1;i++){const x=i*46+hs(i,5)*30-m3,y=ch+3+hs(i,6)*12;F('#a9bedd',x,y,9,1);F('#bccde8',x+3,y+1,8,1)}
 const passa=(im,esp,des,y,k=1)=>{for(let i=Math.floor((m3-120)/esp);i<(m3+fw+120)/esp;i++){const x=i*esp+des+hs(i,des)*esp*.3-m3|0;if(im.width)G.drawImage(im,x,y-im.height);if(k==2){G.globalAlpha=.16+.04*Math.sin(t*9+i);for(const r of[22,14])for(let b=-r;b<=r;b++){const w=Math.sqrt(r*r-b*b)|0;F('#ffb34a',x+10-w,y-36+b,w*2,1)}G.globalAlpha=1}}};
 passa(IM.d_arvore,330,40,ch+1);passa(IM.d_cerca,178,90,ch+1);passa(IM.d_lampiao,240,150,ch+1,2);
 const sombra=(x,w)=>F('#9fb4d6',x-w/2,ch+11,w,2),bicho=(im,w,h,n,x,v2,pu)=>{if(!im.width)return;const q=(t*v2|0)%n,y=Math.abs(Math.sin(t*v2*.8+x))*pu;sombra(x,w*.55);G.drawImage(im,q*w,0,w,h,x-w/2|0,ch+13-h-y|0,w,h)};
 const cx=Math.min(fw*.68,fw-44),res=Math.sin(t*.7)*7;
 bicho(IM.b_javali,86,60,4,cx-Math.min(230,fw*.95)+res,9,2);bicho(IM.b_lanc,68,68,4,cx-162+res*.6,8,3);bicho(IM.b_abob,40,42,4,cx-112-res,10,6);bicho(IM.b_abob,40,42,4,cx-76+res*1.1,11,7);bicho(IM.b_abob,40,42,4,cx-50-res*.5,12,5);
 const hi=IM[heroi];if(hi.width){const w=hi.width/13,h=hi.height,q=5+(t*13|0)%8;G.globalAlpha=.13;for(const r of[38,30,21])for(let b=-r;b<=r;b++){const z=Math.sqrt(r*r-b*b)|0;F('#ffb34a',cx-z,ch-12+b,z*2,1)}G.globalAlpha=1;sombra(cx,20);G.drawImage(hi,q*w,0,w,h,cx-w/2|0,ch+13-h,w,h)}
 for(let i=0;i<9;i++){const u=meio(t*1.8+i/9,1);F('#f2f7ff',cx-8-u*26-i%3*3,ch+11-Math.sin(u*3.1)*7,u<.5?2:1,1)}
 for(let i=0;i<70;i++){const z=.5+hs(i,7),x=meio(hs(i,8)*fw-t*(v*.5)*z,fw+4)-2,y=meio(hs(i,9)*fh+t*22*z,fh);F(z>1?'#ffffff':'#9fb2dc',x,y,z>1.2?2:1,z>1.2?2:1)}}
let fa=0;function lacoF(t){if(!fv)return;if(t-fa>=33){pintaF(Math.min(.06,(t-fa)/1000));fa=t}requestAnimationFrame(lacoF)}
$$('.gente button').forEach(b=>b.addEventListener('click',()=>{heroi=b.style.getPropertyValue('--i').match(/p_\w+/)[0];const r=b.getBoundingClientRect();sopra((r.left+r.width/2)/S,(r.bottom-10)/S,12,1);if(calmo)pintaF(0)}));

mede();escurece();addEventListener('resize',()=>{mede();medeF();pintaF(0);escurece()});
if(!calmo){for(const s of SUP){const w=s.el.getBoundingClientRect().width/S;if(s.el.classList.contains('b'))for(let i=0;i<4;i++)s.pou.push({dx:8+R()*(w-16),im:nasce(0,0).im,q:(R()*8|0)*3+1,f:8+R()*40})}
 for(let i=0;i<alvo(trecho());i++)P.push(nasce(trecho(),0));
 (function luz(){requestAnimationFrame(luz);if(Math.abs(ax-lx)+Math.abs(ay-ly)<1)return;lx+=(ax-lx)*.14;ly+=(ay-ly)*.14;noite.style.setProperty('--x',Math.round(lx/S)*S+'px');noite.style.setProperty('--y',Math.round(ly/S)*S+'px')})();
 requestAnimationFrame(t=>{ant=t;laco(t)})}
window.VENTO={P,SUP};
})();
