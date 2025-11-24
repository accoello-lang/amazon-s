// Hiper-animado: GSAP + ScrollReveal + Canvas particles + confetti final
document.addEventListener("DOMContentLoaded", () => {
  // elements
  const intro = document.getElementById('intro-overlay');
  const skip = document.getElementById('skipIntro');
  const enterBtn = document.getElementById('enterBtn') || intro;
  const curtainL = document.getElementById('curtainLeft');
  const curtainR = document.getElementById('curtainRight');
  const openProjectsBtn = document.getElementById('openProjectsBtn');
  const title = document.getElementById('vfTitle');

  /* ===========================
     PROYECTOS: datos (usa Imagenes/...)
     =========================== */
  const proyectosData = [
    {
      id: 'p1',
      title: 'Calcumania88',
      desc: 'Calculadora intuitiva y dinámica para el aprendizaje de los alumnos con juegos y ranking implementados.',
      img: 'Imagenes/calculadora.jpeg',
      demo: '#',
      repo: '#'
    },
    {
      id: 'p2',
      title: 'Registro de Notas',
      desc: 'Registro de notas virtual para instituciones que no cuentan con apps de pago para gestionar notas.',
      img: 'Imagenes/registro.jpeg',
      demo: '#',
      repo: '#'
    },
    {
      id: 'p3',
      title: 'Predicción para Farmacia',
      desc: 'Sistema que predice productos y meses de mayor venta según datos históricos para mejorar el stock.',
      img: 'Imagenes/prediccion.jpeg',
      demo: '#',
      repo: '#'
    }
  ];

  // 1) PARTICLES canvas
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = canvas.width = innerWidth;
    let H = canvas.height = innerHeight;
    const colorA = '#9b59ff', colorB = '#6a00ff', colorC = '#00ffd5';
    let particles = [];
    function rand(min,max){ return Math.random()*(max-min)+min }
    function initParticles(){
      particles = [];
      for(let i=0;i<70;i++){
        particles.push({
          x: rand(0,W),
          y: rand(0,H),
          r: rand(0.8,2.4),
          vx: rand(-0.2,0.2),
          vy: rand(-0.15,0.15),
          color: [colorA,colorB,colorC][Math.floor(Math.random()*3)],
          alpha: rand(0.2,0.9)
        });
      }
    }
    function drawParticles(){
      ctx.clearRect(0,0,W,H);
      particles.forEach(p=>{
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if(p.x<0) p.x = W;
        if(p.x>W) p.x = 0;
        if(p.y<0) p.y = H;
        if(p.y>H) p.y = 0;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }
    window.addEventListener('resize', ()=>{ W = canvas.width = innerWidth; H = canvas.height = innerHeight; initParticles(); });
    initParticles(); drawParticles();
  }

  // 2) Wave title (per-letter movement)
  function waveTitle(){
    const t = title;
    if(!t) return;
    const txt = t.textContent || '';
    t.innerHTML = '';
    txt.split('').forEach((ch, i) => {
      const span = document.createElement('span');
      span.textContent = ch;
      span.style.display = 'inline-block';
      span.style.transition = `transform .35s ${i * 0.02}s`;
      t.appendChild(span);
    });
    setInterval(() => {
      const spans = t.querySelectorAll('span');
      spans.forEach((s, i) => {
        const y = Math.sin((Date.now()/200)+(i*0.6)) * 6;
        s.style.transform = `translateY(${y}px)`;
      });
    }, 60);
  }
  waveTitle();

  // 3) Intro cinematic GSAP
  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline();
    tl.from('.vf-logo', {opacity:0, y:30, duration:0.9, ease:'power3.out'});
    tl.from('.intro-subline', {opacity:0, y:10, duration:0.8}, '-=0.6');
    tl.from('.typewriter', {opacity:0, duration:0.9}, '-=0.5');
  }

  function endIntro(){
    if(!intro) return;
    if (typeof gsap !== 'undefined') {
      gsap.to(intro, {opacity:0, duration:0.6, onComplete: ()=> intro.style.display='none'});
    } else {
      intro.style.display = 'none';
    }
    setTimeout(()=>{ if(curtainL) curtainL.classList.add('open'); if(curtainR) curtainR.classList.add('open'); }, 220);
    if (typeof gsap !== 'undefined') gsap.from('.hero-inner', {opacity:0, y:20, duration:0.9});
  }
  if (enterBtn) enterBtn.addEventListener('click', endIntro);
  if (skip) skip.addEventListener('click', (e)=>{ e.stopPropagation(); endIntro(); });

  // open projects button -> open curtain + scroll
  if (openProjectsBtn) {
    openProjectsBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      if(curtainL) curtainL.classList.add('open'); if(curtainR) curtainR.classList.add('open');
      setTimeout(()=> {
        const target = document.querySelector('#proyectos');
        if (target) target.scrollIntoView({behavior:'smooth'});
      }, 480);
    });
  }

  // 4) ScrollReveal setup (guard)
  if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      distance: '36px',
      duration: 900,
      easing: 'cubic-bezier(.2,.9,.2,1)',
      origin: 'bottom',
      viewFactor: 0.15,
      mobile: true
    });
    sr.reveal('[data-sr]', { interval: 110 });
    sr.reveal('.project-card', { origin: 'bottom', distance:'24px', interval: 120 });
    sr.reveal('.service-card', { origin:'left', distance:'20px', interval: 120 });
    sr.reveal('.skill', { origin:'right', distance:'20px', interval: 120 });
    sr.reveal('.contact-form', { origin:'bottom', distance:'20px' });
    sr.reveal('.team-card', {
      beforeReveal: function(el){
        const uni = el.querySelector('.university'); if(uni) uni.classList.add('show');
      },
      interval: 120
    });
    sr.reveal('.skills-grid', {
      beforeReveal: function(){
        const fills = document.querySelectorAll('.skill-fill');
        fills.forEach(f => { const level = f.getAttribute('data-level') || 70; f.style.width = level + '%'; });
      }
    });
  } else {
    // fallback: set skill fills immediately
    const fills = document.querySelectorAll('.skill-fill');
    fills.forEach(f => { const level = f.getAttribute('data-level') || 70; f.style.width = level + '%'; });
  }

  /* ===========================
     Render projects into DOM
     =========================== */
  function renderProjects(){
    const grid = document.querySelector('.projects-grid');
    const listMini = document.querySelector('.projects-mini-list');
    if(!grid) return;
    grid.innerHTML = '';
    if(listMini) listMini.innerHTML = '';

    proyectosData.forEach(p => {
      // project card
      const art = document.createElement('article');
      art.className = 'project-card';
      art.dataset.sr = '';
      art.innerHTML = `
        <img src="${p.img}" alt="${p.title}">
        <div class="project-body">
          <div class="project-top"><div class="pixel-title"><span>PROJECT</span><span>${p.id.toUpperCase()}</span></div></div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div style="margin-top:10px;display:flex;gap:8px;justify-content:flex-start">
            <a class="btn btn-ghost" href="${p.demo}" target="_blank" rel="noopener">Ver demo</a>
            <button class="btn btn-primary preview-btn" data-id="${p.id}">Vista</button>
          </div>
        </div>
      `;
      grid.appendChild(art);

      // mini list item (sidebar)
      if(listMini){
        const li = document.createElement('li');
        li.innerHTML = `
          <div class="project-mini" data-id="${p.id}">
            <img src="${p.img}" alt="${p.title}">
            <div class="mini-meta">
              <div style="font-weight:700;color:#fff">${p.title}</div>
              <div style="font-size:12px;color:var(--muted)">${p.desc.substring(0,48)}...</div>
            </div>
          </div>
        `;
        listMini.appendChild(li);
      }
    });

    // attach preview click handlers
    document.querySelectorAll('.preview-btn').forEach(b=>{
      b.addEventListener('click', (e)=>{
        const id = b.dataset.id;
        openProjectPreview(id);
      });
    });

    // sidebar mini items: hover show preview, click scroll to projects
    document.querySelectorAll('.project-mini').forEach(pm=>{
      pm.addEventListener('mouseenter', ()=> {
        const id = pm.dataset.id;
        showMiniPreview(id);
      });
      pm.addEventListener('mouseleave', hideMiniPreview);
      pm.addEventListener('click', ()=> {
        const target = document.querySelector('#proyectos');
        if(target) target.scrollIntoView({behavior:'smooth'});
      });
    });
  }

  // preview box logic
  const previewEl = document.getElementById('projectPreview');
  function showMiniPreview(id){
    const p = proyectosData.find(x=>x.id===id);
    if(!p || !previewEl) return;
    previewEl.innerHTML = `<img src="${p.img}" alt="${p.title}">`;
    previewEl.style.display = 'block';
  }
  function hideMiniPreview(){ if(previewEl) previewEl.style.display = 'none'; }

  function openProjectPreview(id){
    const p = proyectosData.find(x=>x.id===id);
    if(!p) return;
    const html = `<div style="display:flex;gap:14px;align-items:flex-start">
      <img src="${p.img}" alt="${p.title}" style="width:160px;height:110px;object-fit:cover;border-radius:8px;flex-shrink:0">
      <div>
        <h3 style="margin:0 0 6px">${p.title}</h3>
        <p style="margin:0 0 12px;color:var(--muted)">${p.desc}</p>
        <div style="display:flex;gap:8px">
          <a class="btn btn-ghost" href="${p.demo}" target="_blank" rel="noopener">Abrir demo</a>
          <a class="btn btn-primary" href="${p.repo}" target="_blank" rel="noopener">Repositorio</a>
        </div>
      </div>
    </div>`;
    openMemberModal(html); // reuse modal to show project quick view
  }

  // render projects on load
  renderProjects();

  // projects-bar button
  const openMini = document.getElementById('openProjectsMini');
  if(openMini) openMini.addEventListener('click', ()=>{ const t=document.querySelector('#proyectos'); if(t) t.scrollIntoView({behavior:'smooth'}); });

  /* ===========================
     Modal for members & project quick preview
     =========================== */
  const modal = document.getElementById('memberModal');
  const modalBody = modal ? modal.querySelector('.modal-body') : null;
  const modalClose = modal ? modal.querySelector('.modal-close') : null;

  function openMemberModal(html){
    if(!modal || !modalBody) return;
    modalBody.innerHTML = html;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden','false');
    if (typeof gsap !== 'undefined') gsap.fromTo(modal.querySelector('.modal-content'), {scale:0.96, opacity:0}, {scale:1, opacity:1, duration:0.22});
  }
  function closeMemberModal(){
    if(!modal || !modalBody) return;
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden','true');
    modalBody.innerHTML = '';
  }
  if(modalClose) modalClose.addEventListener('click', closeMemberModal);
  if(modal) modal.addEventListener('click', (e)=>{ if(e.target === modal) closeMemberModal(); });

  // bind "Ver más información" buttons (read hidden .member-tooltip content)
  document.querySelectorAll('.team-card').forEach(card=>{
    const btn = card.querySelector('.info-btn');
    const tooltip = card.querySelector('.member-tooltip');
    const name = card.querySelector('.member-name') ? card.querySelector('.member-name').textContent : '';
    const role = card.querySelector('.member-role') ? card.querySelector('.member-role').textContent : '';
    if(btn && tooltip){
      btn.addEventListener('click', ()=>{
        const content = `<h3 style="margin:0 0 6px">${name}</h3><p style="margin:0 0 12px"><em>${role}</em></p>` + tooltip.innerHTML;
        openMemberModal(content);
      });
    }
  });

  /* ===========================
     DRAGON improvements: draggable + auto-flight
     =========================== */
  const dragon = document.getElementById('dragon');
  if(dragon){
    dragon.style.position = 'fixed';
    if(!dragon.style.left && !dragon.style.top){
      dragon.style.left = '30px';
      dragon.style.top = (window.innerHeight - dragon.offsetHeight - 30) + 'px';
    }

    let dragging = false;
    let pointerId = null;
    let offset = {x:0, y:0};
    let flying = false;
    let flightTween = null;

    dragon.addEventListener('pointerdown', (e)=>{
      dragging = true;
      pointerId = e.pointerId;
      dragon.setPointerCapture && dragon.setPointerCapture(pointerId);
      const rect = dragon.getBoundingClientRect();
      offset.x = e.clientX - rect.left;
      offset.y = e.clientY - rect.top;
      dragon.classList.add('dragging');
      if(flying) stopAutoFlight();
    });

    window.addEventListener('pointermove', (e)=>{
      if(!dragging) return;
      const x = e.clientX - offset.x;
      const y = e.clientY - offset.y;
      const maxX = window.innerWidth - dragon.offsetWidth;
      const maxY = window.innerHeight - dragon.offsetHeight;
      dragon.style.left = Math.max(0, Math.min(maxX, x)) + 'px';
      dragon.style.top = Math.max(0, Math.min(maxY, y)) + 'px';
      dragon.style.transform = '';
    });

    window.addEventListener('pointerup', (e)=>{
      if(!dragging) return;
      dragging = false;
      try { dragon.releasePointerCapture && dragon.releasePointerCapture(pointerId); } catch(err){}
      pointerId = null;
      dragon.classList.remove('dragging');
    });

    dragon.addEventListener('dblclick', ()=>{
      if(!flying) startAutoFlight();
      else stopAutoFlight();
    });

    function startAutoFlight(){
      flying = true;
      flyRandom();
    }
    function stopAutoFlight(){
      flying = false;
      if(flightTween){ flightTween.kill && flightTween.kill(); flightTween = null; }
    }
    function flyRandom(){
      if(!flying) return;
      const targetX = Math.random()*(window.innerWidth - dragon.offsetWidth);
      const targetY = Math.random()*(window.innerHeight - dragon.offsetHeight - 80);
      if (typeof gsap !== 'undefined') {
        flightTween = gsap.to(dragon, {left: targetX+'px', top: targetY+'px', duration: 2 + Math.random()*2, ease: 'power1.inOut', onComplete: ()=> { if(flying) setTimeout(flyRandom, 220); }});
      } else {
        dragon.style.left = targetX + 'px';
        dragon.style.top = targetY + 'px';
        setTimeout(()=> { if(flying) flyRandom(); }, 2400);
      }
    }
  }

  /* ===========================
     confetti helper & final dragon sequence
     =========================== */
  function confettiBurst(x,y){
    for(let i=0;i<60;i++){
      const el = document.createElement('div');
      el.className='confetti';
      el.style.position='absolute';
      el.style.left=(x + (Math.random()*200 -100))+'px';
      el.style.top=(y + (Math.random()*80 -40))+'px';
      el.style.width='8px'; el.style.height='8px';
      const cols = ['#ff5bd6','#9b59ff','#6a00ff','#00ffd5','#ffd15b'];
      el.style.background = cols[Math.floor(Math.random()*cols.length)];
      el.style.opacity = 0.95;
      el.style.zIndex = 99999;
      document.body.appendChild(el);
      if (typeof gsap !== 'undefined') {
        gsap.to(el, {y: 200 + Math.random()*300, x: (Math.random()*400 -200), rotation: Math.random()*720, duration: 2 + Math.random()*1.5, ease:'power3.out', onComplete: ()=> el.remove()});
      } else {
        setTimeout(()=> el.remove(), 2000);
      }
    }
  }

  const finalBtn = document.getElementById('finalTrigger');
  if(finalBtn && typeof gsap !== 'undefined'){
    finalBtn.addEventListener('click', ()=> {
      const d = document.getElementById('dragon');
      if(!d) return;
      const rect = d.getBoundingClientRect();
      confettiBurst(rect.left + rect.width/2, rect.top + rect.height/2);
      gsap.to(d, {opacity:0, scale:0.1, duration:0.6, ease:'power2.out', onComplete: ()=> { d.style.display='none'; }});
      const v = document.createElement('div');
      v.className = 'victory-overlay';
      v.style.position='fixed'; v.style.left=0; v.style.top=0; v.style.width='100%'; v.style.height='100%';
      v.style.display='flex'; v.style.alignItems='center'; v.style.justifyContent='center'; v.style.zIndex=100000; v.style.pointerEvents='none';
      v.innerHTML = `<div style="font-family:'Press Start 2P',monospace;font-size:48px;color:#9b59ff;text-shadow:0 0 20px #9b59ff,0 0 40px #6a00ff;">VICTORY</div>`;
      document.body.appendChild(v);
      gsap.to(v, {opacity:1, duration:0.2});
      setTimeout(()=> { gsap.to(v, {opacity:0, duration:1, onComplete: ()=> v.remove()}); }, 2200);
    });
  }

  // 7) ripple effect for buttons
  document.querySelectorAll('.ripple').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left; const y = e.clientY - rect.top;
      let wave = this.querySelector('.ripple-wave');
      if(!wave){
        wave = document.createElement('span'); wave.className='ripple-wave';
        wave.style.position='absolute'; wave.style.borderRadius='50%'; wave.style.pointerEvents='none';
        wave.style.width='120px'; wave.style.height='120px'; wave.style.background='rgba(255,255,255,0.12)';
        wave.style.left=(x-60)+'px'; wave.style.top=(y-60)+'px'; wave.style.opacity='0.9';
        wave.style.transform='scale(0)'; wave.style.transition='transform .6s, opacity .6s';
        this.appendChild(wave);
        requestAnimationFrame(()=> { wave.style.transform='scale(1)'; wave.style.opacity='0'; });
        setTimeout(()=> wave.remove(),700);
      }
    });
  });

  // small helper to add interactive hover sparkles on hero title
  document.querySelectorAll('.vf-title span').forEach(s=>{
    s.addEventListener('mouseenter', ()=> { if (typeof gsap !== 'undefined') gsap.to(s, {y:-12, scale:1.06, duration:0.22, ease:'back.out(2)'}); });
    s.addEventListener('mouseleave', ()=> { if (typeof gsap !== 'undefined') gsap.to(s, {y:0, scale:1, duration:0.28}); });
  });

  // contact form simulation
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if(!btn) return;
      btn.disabled = true;
      btn.textContent = 'Enviando...';
      setTimeout(()=>{
        btn.textContent = 'Enviado ✅';
        btn.disabled = false;
        form.reset();
        const note = document.createElement('div'); note.textContent='Gracias, te contactamos pronto.'; note.style.cssText='background:rgba(106,0,255,0.12);padding:10px;border-radius:8px;margin-top:12px;color:#fff;text-align:center';
        form.appendChild(note); setTimeout(()=> note.remove(),4200);
      }, 1100);
    });
  }

  // hide preview when clicking elsewhere (optional)
  document.addEventListener('click', (e)=>{
    if(previewEl && !e.target.closest('#projects-bar')) hideMiniPreview();
  });

  // cleanup on unload
  window.addEventListener('beforeunload', ()=> { /* nothing */ });
});
