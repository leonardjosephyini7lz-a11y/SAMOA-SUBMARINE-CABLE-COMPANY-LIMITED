document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('sscc-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Sending...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Sent!';b.style.background='#7a9a6e';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background=''},3000)},1500)})}
    // Drifting sand particles
    const cv=document.getElementById('sand-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const grains=[];for(let i=0;i<40;i++)grains.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.5,vx:Math.random()*.6+.2,vy:Math.random()*.15-.075,o:Math.random()*.08+.02,wave:Math.random()*Math.PI*2});
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.015;
    grains.forEach(g=>{g.x+=g.vx;g.y+=g.vy+Math.sin(t*2+g.wave)*.2;
    if(g.x>w+20){g.x=-20;g.y=Math.random()*h}
    ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,Math.PI*2);ctx.fillStyle=`rgba(194,136,74,${g.o})`;ctx.fill();
    // subtle trail
    ctx.beginPath();ctx.moveTo(g.x,g.y);ctx.lineTo(g.x-g.vx*12,g.y-g.vy*4);ctx.strokeStyle=`rgba(194,136,74,${g.o*.3})`;ctx.lineWidth=g.r*.6;ctx.stroke()});
    requestAnimationFrame(dr)}dr()}
});
