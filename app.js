/* DAi portfolio — motion layer (GSAP + ScrollTrigger + Lenis) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isRTL = () => document.documentElement.dir === 'rtl';
  const RTL = isRTL();

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.6 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (target) => {
    if (lenis) lenis.scrollTo(target, { offset: -70 });
    else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
    else $(target) && $(target).scrollIntoView({ behavior: 'smooth' });
  };
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = $(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      scrollTo(el);
    });
  });

  /* ---------- preloader ---------- */
  const pre = $('#preloader');
  const preCount = $('#preCount');
  const heroChars = $$('.hero__name--dark .hero__line');
  const heroRise = $$('.hero__rise');

  gsap.set(heroChars, { yPercent: 108, opacity: 0 });
  gsap.set(heroRise, { y: 26, opacity: 0 });

  function intro() {
    const tl = gsap.timeline();
    tl.to({ v: 0 }, {
      v: 100, duration: 1.15, ease: 'power2.inOut',
      onUpdate() { if (preCount) preCount.textContent = String(Math.round(this.targets()[0].v)); }
    })
    .add(() => pre && pre.classList.add('is-done'))
    .to(heroChars, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.028, ease: 'expo.out' }, '-=0.55')
    .to(heroRise, { y: 0, opacity: 1, duration: 1.2, stagger: 0.09 }, '-=0.9');
  }
  if (reduce) { pre && pre.classList.add('is-done'); gsap.set([heroChars, heroRise], { clearProps: 'all' }); }
  else if (document.fonts) { document.fonts.ready.then(intro); }
  else { intro(); }

  /* ---------- hero spotlight ---------- */
  const stage = $('#heroStage');
  if (stage) {
    const move = (x, y) => {
      const r = stage.getBoundingClientRect();
      const px = ((x - r.left) / r.width) * 100;
      const py = ((y - r.top) / r.height) * 100;
      stage.style.setProperty('--lx', px + '%');
      stage.style.setProperty('--ly', py + '%');
    };
    window.addEventListener('pointermove', (e) => move(e.clientX, e.clientY), { passive: true });
    stage.style.setProperty('--lr', window.innerWidth < 760 ? '150px' : '280px');
  }

  /* ---------- hero scroll out ---------- */
  gsap.to('.hero__stage', {
    yPercent: -14, scale: 0.96, opacity: 0.15,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero__meta', {
    y: -60, opacity: 0,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true }
  });

  /* ---------- manifesto: pinned statement reveal ---------- */
  const statement = $('#statement');
  function initStatement() {
    if (!statement || reduce) return;
    const words = statement.textContent.trim().split(/\s+/);
    statement.innerHTML = words.map((w) => '<span class="w">' + w + '</span>').join(' ');
    const wEls = $$('.w', statement);
    gsap.set(wEls, { color: 'rgba(238,240,248,.16)' });
    gsap.to(wEls, {
      color: 'rgba(238,240,248,1)', stagger: 0.4, ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top 65%', end: 'bottom 80%', scrub: 0.6 }
    });
  }
  initStatement();
  if (statement && !reduce) {
    gsap.from('.manifesto__note', {
      y: 40, opacity: 0, stagger: 0.15,
      scrollTrigger: { trigger: '.manifesto__notes', start: 'top 85%' }
    });
  }
  document.addEventListener('dai:lang', () => {
    ScrollTrigger.getAll().forEach((t) => { if (t.trigger && t.trigger.closest && t.trigger.closest('.manifesto')) t.kill(); });
    initStatement();
    setTimeout(() => ScrollTrigger.refresh(), 120);
  });

  /* ---------- marquee ---------- */
  const marqueeTweens = [];
  $$('.marquee__row').forEach((row, i) => {
    const track = $('.marquee__track', row);
    if (!track) return;
    const dir = (i % 2 === 0 ? -1 : 1) * (RTL ? -1 : 1);
    gsap.set(track, { xPercent: dir < 0 ? 0 : -50 });
    marqueeTweens.push(gsap.to(track, {
      xPercent: dir < 0 ? -50 : 0, duration: 26 + i * 6, ease: 'none', repeat: -1
    }));
  });
  if (!reduce && marqueeTweens.length) {
    ScrollTrigger.create({
      onUpdate(self) {
        const v = 1 + Math.min(Math.abs(self.getVelocity()) / 1800, 2.2);
        marqueeTweens.forEach((t) => gsap.to(t, { timeScale: v, duration: 0.35, overwrite: true }));
      }
    });
  }

  /* ---------- work carousel ---------- */
  const track = $('#workTrack');
  if (track) {
    const items = $$('.work__item', track);
    const dots = $$('.work__dot');
    const now = $('#workNow');
    const bar = $('#workBar');
    let i = 0;
    const sign = () => (isRTL() ? 1 : -1);
    const apply = () => {
      const w = items[0].getBoundingClientRect().width;
      gsap.to(track, { x: sign() * i * w, duration: 0.9, ease: 'expo.out' });
      items.forEach((it, n) => { it.toggleAttribute('inert', n !== i); it.setAttribute('aria-hidden', n !== i ? 'true' : 'false'); });
      dots.forEach((d, n) => d.setAttribute('aria-current', n === i ? 'true' : 'false'));
      if (now) now.textContent = String(i + 1).padStart(2, '0');
      if (bar) gsap.to(bar, { scaleX: (i + 1) / items.length, duration: 0.6, ease: 'expo.out', transformOrigin: isRTL() ? 'right' : 'left' });
      items.forEach((it, n) => {
        if (n !== i) { const v = $('video', it); if (v && !v.paused) { v.pause(); v.removeAttribute('controls'); } }
      });
    };
    const go = (n) => { i = (n + items.length) % items.length; apply(); };
    $('#workNext') && $('#workNext').addEventListener('click', () => go(i + 1));
    $('#workPrev') && $('#workPrev').addEventListener('click', () => go(i - 1));
    dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
    let sx = null;
    const vp = $('#workViewport');
    vp && vp.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    vp && vp.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 60) go(i + (dx > 0 ? (isRTL() ? 1 : -1) : (isRTL() ? -1 : 1)));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(i + (isRTL() ? -1 : 1));
      if (e.key === 'ArrowLeft') go(i + (isRTL() ? 1 : -1));
    });
    window.addEventListener('resize', () => { const w = items[0].getBoundingClientRect().width; gsap.set(track, { x: sign() * i * w }); });
    document.addEventListener('dai:lang', () => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const w = items[0].getBoundingClientRect().width;
        gsap.set(track, { x: sign() * i * w });
        if (bar) gsap.set(bar, { transformOrigin: isRTL() ? 'right' : 'left' });
      }));
    });
    apply();
    gsap.from('.work__item:first-child .work__frame', {
      y: 70, opacity: 0, duration: 1.4,
      scrollTrigger: { trigger: '.work', start: 'top 75%' }
    });
  }

  /* ---------- videos ---------- */
  $$('[data-video]').forEach((box) => {
    const v = $('video', box);
    const btn = $('.work__play', box);
    if (!v || !btn) return;
    btn.addEventListener('click', () => {
      $$('video').forEach((o) => { if (o !== v && !o.paused) { o.pause(); o.removeAttribute('controls'); o.closest('[data-video]').classList.remove('is-playing'); } });
      v.muted = false; v.setAttribute('controls', '');
      box.classList.add('is-playing');
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    });
    v.addEventListener('ended', () => { box.classList.remove('is-playing'); v.removeAttribute('controls'); });
  });

  /* ---------- services: pointer glow + reveal ---------- */
  $$('.slab__inner').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', (((e.clientX - r.left) / r.width) * 100) + '%');
      el.style.setProperty('--sy', (((e.clientY - r.top) / r.height) * 100) + '%');
    });
  });
  gsap.from('.slab', {
    y: 60, opacity: 0, duration: 1.2, stagger: 0.1,
    scrollTrigger: { trigger: '.services__stack', start: 'top 80%' }
  });

  /* ---------- process: pinned step cross-fade ---------- */
  const processPin = $('.process__pin');
  const steps = $$('.process__step');
  const ticks = $$('.process__tick');
  if (processPin && steps.length && !reduce) {
    const processSection = $('.process');
    processSection && processSection.classList.add('is-pinned');
    const rail = $('.process__rail');
    let cur = 0;
    const show = (n) => {
      if (n === cur) return;
      cur = n;
      steps.forEach((s, k) => {
        s.classList.toggle('is-active', k === n);
        gsap.to(s, { opacity: k === n ? 1 : 0, y: k === n ? 0 : 18, duration: 0.5, ease: 'power2.out' });
      });
      ticks.forEach((t, k) => t.classList.toggle('data-active', k === n));
      if (rail) rail.style.setProperty('--fill', String((n + 1) / steps.length));
    };
    steps.forEach((s, k) => { s.classList.toggle('is-active', k === 0); gsap.set(s, { opacity: k === 0 ? 1 : 0 }); });
    ScrollTrigger.create({
      trigger: '.process__pin',
      start: 'top top',
      end: () => '+=' + (window.innerHeight * 2.4),
      pin: true,
      scrub: 0.4,
      onUpdate(self) {
        const n = Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999));
        show(n);
      }
    });
    ticks.forEach((t, k) => t.addEventListener('click', () => {
      const st = ScrollTrigger.getAll().find((s) => s.trigger === processPin);
      if (!st) return;
      const p = (k + 0.15) / steps.length;
      scrollTo(st.start + (st.end - st.start) * p);
    }));
  }

  /* ---------- ledger + faq + contact reveals ---------- */
  gsap.from('.ledger__row', {
    y: 40, opacity: 0, duration: 1, stagger: 0.09,
    scrollTrigger: { trigger: '.ledger__list', start: 'top 82%' }
  });
  gsap.from('.faq__item', {
    y: 30, opacity: 0, duration: 0.9, stagger: 0.07,
    scrollTrigger: { trigger: '.faq__list', start: 'top 85%' }
  });
  gsap.from('.contact__reveal', {
    y: 30, opacity: 0, duration: 1, stagger: 0.08,
    scrollTrigger: { trigger: '.contact', start: 'top 70%' }
  });
  gsap.from('.contact__title', {
    yPercent: 30, opacity: 0, duration: 1.3,
    scrollTrigger: { trigger: '.contact', start: 'top 80%' }
  });
  $$('.faq__item').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      $$('.faq__item').forEach((o) => { if (o !== d) o.open = false; });
      gsap.fromTo($('.faq__a', d), { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power2.out' });
    });
  });

  /* ---------- nav behaviour ---------- */
  const nav = $('#nav');
  let lastY = 0;
  const onScroll = (y) => {
    nav && nav.classList.toggle('is-scrolled', y > 20);
    nav && nav.classList.toggle('is-tucked', y > 400 && y > lastY);
    lastY = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
  else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

  /* ---------- menu sheet ---------- */
  const menuBtn = $('#menuBtn');
  const sheet = $('#menu-sheet');
  function closeMenu() {
    if (!sheet || !menuBtn) return;
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.setAttribute('inert', '');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    const b = $('.nav__burger', menuBtn); b && b.setAttribute('data-open', 'false');
  }
  menuBtn && menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    if (open) {
      sheet.classList.add('is-open');
      sheet.removeAttribute('inert');
      sheet.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-open');
      const b = $('.nav__burger', menuBtn); b && b.setAttribute('data-open', 'true');
      gsap.from('.sheet__link span', { yPercent: 110, duration: 0.8, stagger: 0.06, ease: 'expo.out' });
    } else closeMenu();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- custom cursor ---------- */
  const cur = $('#cursor');
  if (cur && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const ring = $('.cursor__ring', cur), dot = $('.cursor__dot', cur), label = $('.cursor__label', cur);
    const xTo = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    const dxTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2' });
    const dyTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2' });
    window.addEventListener('pointermove', (e) => {
      xTo(e.clientX); yTo(e.clientY); dxTo(e.clientX); dyTo(e.clientY);
      const t = e.target.closest('[data-cursor]');
      if (t) { label.textContent = t.getAttribute('data-cursor'); cur.classList.add('is-active'); }
      else cur.classList.remove('is-active');
    }, { passive: true });
  }

  /* ---------- clock + copy + misc ---------- */
  const clock = $('#clock');
  if (clock) {
    const tick = () => {
      try {
        clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date());
      } catch (e) { clock.textContent = ''; }
    };
    tick(); setInterval(tick, 20000);
  }
  const copyBtn = $('#copyMail');
  copyBtn && copyBtn.addEventListener('click', async () => {
    const mail = 'abdelrahmanabdallah135@gmail.com';
    try { await navigator.clipboard.writeText(mail); } catch (e) {}
    const old = copyBtn.textContent;
    copyBtn.textContent = 'اتنسخ ✓';
    setTimeout(() => { copyBtn.textContent = old; }, 1600);
  });
  const top = $('#toTop');
  top && top.addEventListener('click', () => scrollTo(0));
  const y = $('#year'); if (y) y.textContent = String(new Date().getFullYear());

  /* refresh after fonts settle */
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();

/* ---------- hanging badge: pendulum with scroll momentum, pointer give, drag ---------- */
(function () {
  const badge = document.getElementById('badge');
  const pivot = document.getElementById('badgePivot');
  const card = badge && badge.querySelector('.badge__card');
  if (!badge || !pivot || !card) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = 0.52;           // effective pendulum length (metres-ish), tuned to the strap
  const DAMP = 1.05;        // settles in ~4s
  let th = 0.14, w = 0, dragging = false, dragStartX = 0, dragStartTh = 0;
  let lastY = window.scrollY || 0, raf = 0, last = performance.now();

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const maxSwing = () => (window.innerWidth < 900 ? 0.13 : 0.6);
  const apply = () => { pivot.style.transform = 'rotate(' + (th * 57.2958).toFixed(3) + 'deg)'; };

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!dragging) {
      const acc = -(9.81 / L) * Math.sin(th) - DAMP * w;
      w += acc * dt; th += w * dt;
      const m = maxSwing();
      if (Math.abs(th) > m) { th = Math.sign(th) * m; w *= -0.35; }
      if (Math.abs(th) < 0.0008 && Math.abs(w) < 0.0008) { th = 0; w = 0; }
    }
    apply();
    raf = requestAnimationFrame(tick);
  }

  // scroll adds momentum, like the strap being pulled along
  const onScroll = () => {
    const y = window.scrollY || 0;
    const d = y - lastY; lastY = y;
    w += clamp(d * 0.00055, -0.55, 0.55);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // pointer nearby gives it a small push, without touching the type
  window.addEventListener('pointermove', (e) => {
    if (dragging) return;
    const r = card.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 240) w += (dx > 0 ? 1 : -1) * 0.0016 * (1 - dist / 240);
  }, { passive: true });

  card.addEventListener('pointerdown', (e) => {
    dragging = true; dragStartX = e.clientX; dragStartTh = th;
    card.setPointerCapture(e.pointerId); w = 0;
  });
  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const m = maxSwing();
    th = clamp(dragStartTh + (e.clientX - dragStartX) * 0.0042, -m, m);
    apply();
  });
  const release = () => { if (dragging) { dragging = false; w = th * 0.6; } };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);

  if (reduceMotion) { th = 0; apply(); return; }
  w = 0.42;                       // it swings in once on load, then settles
  raf = requestAnimationFrame(tick);
})();
