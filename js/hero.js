// Hero: scatters the stars in the night sky.
(() => {
/* hero stars */
const st=document.getElementById('stars');let sh='';for(let i=0;i<70;i++)sh+=`<circle cx="${Math.random()*1200|0}" cy="${Math.random()*380|0}" r="${(.5+Math.random()*1.3).toFixed(1)}" fill="#fff" opacity="${(.3+Math.random()*.6).toFixed(2)}"/>`;st.innerHTML=sh;
})();
