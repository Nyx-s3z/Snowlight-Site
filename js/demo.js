// Before/after slider: the same fake desktop twice, snow only on the right.
(() => {
/* before / after demo: the same fake desktop twice, snow only on the right */
function desk(snow){
 const dots=['#ff7a7a','#ffc857','#7ee081','#6ec1ff','#c39bff','#ff9ed2','#9be7ff'].map(c=>`<b style="background:${c}"></b>`).join('');
 const lines='<i></i><i style="width:70%"></i><i style="width:84%"></i><i style="width:46%"></i>';
 const cap='<svg class="cap" viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 14C6 13 8 7 16 6S30 3 40 4 58 1 68 3 86 6 92 9 98 12 100 14Z" fill="url(#sg)"/></svg>';
 let flakes='';if(snow)for(let i=0;i<34;i++){const s=3+Math.random()*6;flakes+=`<s style="left:${Math.random()*100}%;width:${s}px;height:${s}px;--dx:${(Math.random()*40-20)|0}px;animation-duration:${5+Math.random()*6}s;animation-delay:-${Math.random()*9}s;opacity:${.55+s/16}"></s>`}
 return `<div class="desk"><div class="mb"><span>Finder</span><span>File</span><span>Edit</span><span>View</span></div>
 <div class="win" style="left:8%;top:17%;width:52%;height:50%"><div class="tb"><u></u><u></u><u></u></div>${lines}${snow?cap:''}</div>
 <div class="win" style="left:50%;top:36%;width:40%;height:34%"><div class="tb"><u></u><u></u><u></u></div>${lines}${snow?cap:''}</div>
 <div class="dock">${dots}</div>${snow?'<svg class="drift" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 10V6Q8 2 16 5T34 4 52 6 70 3 88 5 100 4V10Z" fill="url(#sg)"/></svg>'+flakes:''}</div>`}
document.getElementById('before').innerHTML=desk(false);document.getElementById('after').innerHTML=desk(true);
const ba=document.getElementById('ba');ba.querySelector('input').addEventListener('input',e=>ba.style.setProperty('--p',e.target.value));
})();
