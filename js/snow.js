// Snow that falls over this page, plus the snow colour picker.
(() => {
/* page snow */
const c=document.getElementById('snow'),x=c.getContext('2d');
let SC='#ffffff',SC2='#cfe6ff',sprite,W,H,flakes=[],pile=[];const mouse={x:-999,y:-999,vx:0,vy:0},CAP=46;
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
function mkSprite(){sprite=document.createElement('canvas');sprite.width=sprite.height=64;const g=sprite.getContext('2d'),[r,gg,b]=rgb(SC),gr=g.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,`rgba(${r},${gg},${b},1)`);gr.addColorStop(.4,`rgba(${r},${gg},${b},.9)`);gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);g.fillStyle=gr;g.fillRect(0,0,64,64)}
function size(){W=c.width=innerWidth;H=c.height=innerHeight;pile=new Array(Math.ceil(W/6)).fill(0)}
addEventListener('resize',size);size();
addEventListener('mousemove',e=>{mouse.vx=e.clientX-mouse.x;mouse.vy=e.clientY-mouse.y;mouse.x=e.clientX;mouse.y=e.clientY});
function spawn(top){const r=1+Math.random()*3;flakes.push({x:Math.random()*W,y:top?-10:Math.random()*H,r,vy:.35+r*.22+Math.random()*.5,vx:0,p:Math.random()*6})}
for(let i=0;i<140;i++)spawn(false);
function step(){
 x.clearRect(0,0,W,H);if(flakes.length<170&&Math.random()<.6)spawn(true);
 for(let i=flakes.length-1;i>=0;i--){const f=flakes[i];f.p+=.02;f.vx+=Math.sin(f.p)*.01;
  const dx=f.x-mouse.x,dy=f.y-mouse.y,d=Math.hypot(dx,dy)||1;if(d<90){f.vx+=mouse.vx*.02+dx/d*.3;f.y+=mouse.vy*.03}
  f.vx*=.97;f.x+=f.vx+Math.sin(f.p)*.3;f.y+=f.vy;if(f.x<0)f.x+=W;if(f.x>W)f.x-=W;
  const col=Math.min(pile.length-1,Math.floor(f.x/6));
  if(f.y>H-pile[col]-f.r){if(pile[col]<CAP)for(let k=-3;k<=3;k++){const j=col+k;if(pile[j]!==undefined)pile[j]=Math.min(CAP,pile[j]+f.r*.1*(4-Math.abs(k))/4)}flakes.splice(i,1);continue}
  const s=f.r*2.4;x.globalAlpha=.45+f.r*.15;x.drawImage(sprite,f.x-s,f.y-s,s*2,s*2)}
 x.globalAlpha=1;
 for(let k=0;k<3;k++)for(let i=1;i<pile.length-1;i++){const a=(pile[i-1]+pile[i+1])/2;pile[i]+=(a-pile[i])*.12}
 if(mouse.y>H-CAP-40){const col=Math.floor(mouse.x/6);for(let k=-6;k<=6;k++)if(pile[col+k]>0)pile[col+k]=Math.max(0,pile[col+k]-.3)}
 x.beginPath();x.moveTo(0,H);x.lineTo(0,H-pile[0]);
 for(let i=0;i<pile.length-1;i++){const mx=(i+.5)*6+3,my=H-(pile[i]+pile[i+1])/2;x.quadraticCurveTo(i*6+3,H-pile[i],mx,my)}
 x.lineTo(W,H-pile[pile.length-1]);x.lineTo(W,H);x.closePath();
 const g=x.createLinearGradient(0,H-CAP,0,H);g.addColorStop(0,SC);g.addColorStop(1,SC2);x.fillStyle=g;x.shadowColor=SC;x.shadowBlur=10;x.fill();x.shadowBlur=0;
 requestAnimationFrame(step)}
const sw=document.getElementById('sw'),store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function pick(b){sw.querySelectorAll('button').forEach(e=>e.classList.remove('on'));b.classList.add('on');[SC,SC2]=b.dataset.c.split(',');store.set('snowc',b.dataset.c);mkSprite()}
sw.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(b));
pick([...sw.querySelectorAll('button')].find(b=>b.dataset.c===store.get('snowc'))||sw.querySelector('button'));
if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.style.display='none'}else step();
})();
