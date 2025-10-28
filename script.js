// Scroll reveal using IntersectionObserver
(function(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
})();

// Active nav highlighting on scroll
(function(){
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

  function setActive(hash){
    navLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')===hash));
  }

  const sectionObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        setActive('#'+entry.target.id);
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });

  sections.forEach(sec=>sectionObserver.observe(sec));
})();

// Subtle 3D tilt on project cards
(function(){
  const cards = document.querySelectorAll('.project-card');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(prefersReduced) return;

  cards.forEach(card => {
    const strength = 10; // deg
    function onMove(e){
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / (rect.width/2);
      const dy = (e.clientY - cy) / (rect.height/2);
      card.style.transform = `perspective(700px) rotateX(${-dy*strength}deg) rotateY(${dx*strength}deg) translateY(-8px)`;
    }
    function reset(){ card.style.transform = 'translateY(-8px)'; }
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', reset);
    card.addEventListener('mouseenter', reset);
  });
})();

// Animate circular skill meters when visible
(function(){
  const meters = document.querySelectorAll('.meter');
  if(!meters.length) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const el = entry.target;
        const val = Number(el.getAttribute('data-percent')) || 0;
        const deg = Math.round(360 * (val/100));
        const ring = el.querySelector('.ring');
        if(ring){
          if(prefersReduced){
            ring.style.background = `conic-gradient(var(--primary) ${deg}deg, #e9f6ff 0deg)`;
          } else {
            let current = 0;
            const step = () => {
              current += Math.max(1, Math.ceil((deg-current)/12));
              ring.style.background = `conic-gradient(var(--primary) ${current}deg, #e9f6ff 0deg)`;
              if(current < deg) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.2 });
  meters.forEach(m => obs.observe(m));
})();
