const root=document.documentElement;
const themeButton=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme) root.dataset.theme=savedTheme;
themeButton.textContent=root.dataset.theme==='light'?'☾':'☼';
themeButton.addEventListener('click',()=>{
  const next=root.dataset.theme==='light'?'dark':'light';
  if(next==='dark') delete root.dataset.theme; else root.dataset.theme=next;
  localStorage.setItem('portfolio-theme',next);
  themeButton.textContent=next==='light'?'☾':'☼';
});
const menuButton=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'×':'☰';
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';
}));
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  document.getElementById('scrollProgress').style.width=(max>0?scrollY/max*100:0)+'%';
});
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      entry.target.querySelectorAll?.('.skill-track span').forEach(bar=>bar.style.width=bar.dataset.width+'%');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.16});
document.querySelectorAll('.section-heading,.about-content,.skill-card,.project-card,.contact-box').forEach(el=>{
  el.classList.add('reveal');observer.observe(el);
});
const countObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target,target=Number(el.dataset.count),duration=900,start=performance.now();
    function tick(now){const p=Math.min((now-start)/duration,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);}
    requestAnimationFrame(tick);countObserver.unobserve(el);
  });
},{threshold:.7});
document.querySelectorAll('[data-count]').forEach(el=>countObserver.observe(el));
