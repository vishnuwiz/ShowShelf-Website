/* ShowShelf website — scroll-driven parallax (no dependencies) */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let vh = innerHeight;

  $('#yr').textContent = new Date().getFullYear();

  /* ── build the poster wall rows ── */
  const posters = ['clayface','rings','gilmore','spiderman','ozark','dahmer','avengers','bighero','edward','incredibles','families','hunger'];
  const rotate = (arr, n) => arr.slice(n).concat(arr.slice(0, n));
  $$('.row').forEach((row, i) => {
    const list = rotate(i % 2 ? posters.slice().reverse() : posters, i * 4);
    row.innerHTML = list.concat(list).map(n =>
      `<img src="assets/posters/${n}.webp" alt="" loading="lazy" width="300" height="450">`).join('');
  });

  /* ── reveal on view ── */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ── nav background ── */
  const nav = $('#nav');

  /* ── parallax collections ── */
  const roots = $$('[data-root]').map(root => ({
    root,
    items: $$('[data-speed]', root).concat(root.matches('[data-speed]') ? [root] : [])
  }));
  const features = $$('.features [data-speed]');
  const featRoot = $('.features');
  const reel = $('[data-reel]');
  const rows = $$('[data-row]');
  const words = $$('[data-hx]');
  const wall = $('.wall');
  const tour = $('[data-tour]');
  const steps = $$('[data-step]');
  const screens = $$('.scr');
  const dots = $$('.tour__dots i');
  let mx = 0, my = 0;   // mouse offset -1..1

  const setT = (el, y, rot = 0, x = 0) => {
    el.style.transform = `translate3d(${x}px,${y.toFixed(1)}px,0)` + (rot ? ` rotate(${rot.toFixed(2)}deg)` : '');
  };

  let activeIdx = -1;
  function frame() {
    const sy = scrollY;
    nav.classList.toggle('scrolled', sy > 24);

    if (!reduce) {
      /* generic depth layers */
      for (const { root, items } of roots) {
        const r = root.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const p = r.top + r.height / 2 - vh / 2;     // 0 when section is centred
        for (const el of items) {
          if (el.closest('.features')) continue;
          const speed = parseFloat(el.dataset.speed);
          const depth = parseFloat(el.dataset.depth || 0);
          const rot = parseFloat(el.dataset.rotate || 0);
          setT(el, p * speed, rot ? p * rot / 900 : 0, mx * depth);
        }
      }

      /* feature cards: staggered column drift */
      if (featRoot) {
        const r = featRoot.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = r.top + r.height / 2 - vh / 2;
          for (const el of features) {
            const y = p * parseFloat(el.dataset.speed);
            el.style.translate = `0 ${y.toFixed(1)}px`;
          }
        }
      }

      /* wall: rows glide horizontally, giant words counter-glide */
      if (wall) {
        const r = wall.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) {
          const p = r.top + r.height / 2 - vh / 2;
          rows.forEach(el => setT(el, 0, 0, p * parseFloat(el.dataset.row) * 2.2));
          words.forEach(el => setT(el, 0, 0, p * parseFloat(el.dataset.hx) * 2.6));
        }
      }
      if (reel) reel.style.setProperty('--rx', `${(-sy * .35) % 20}px`);
    }

    /* pinned tour */
    if (tour) {
      const r = tour.getBoundingClientRect();
      const span = r.height - vh;
      const p = clamp(-r.top / span, 0, 1);
      tour.style.setProperty('--p', p.toFixed(4));
      const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
      if (idx !== activeIdx) {
        activeIdx = idx;
        steps.forEach((s, i) => s.classList.toggle('on', i === idx));
        dots.forEach((d, i) => d.classList.toggle('on', i === idx));
        screens.forEach((s, i) => {
          s.classList.toggle('on', i === idx);
          s.classList.toggle('past', i < idx);
        });
      }
    }
  }

  /* rAF loop only while scrolling / moving */
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', () => { vh = innerHeight; req(); });

  /* hero phone tilt + chip depth from the mouse */
  const tilt = $('[data-tilt]');
  if (tilt && !reduce && matchMedia('(hover:hover)').matches) {
    addEventListener('mousemove', e => {
      mx = (e.clientX / innerWidth - .5) * 2;
      my = (e.clientY / innerHeight - .5) * 2;
      tilt.style.transform = `rotateY(${(mx * 8).toFixed(2)}deg) rotateX(${(-my * 6).toFixed(2)}deg)`;
      req();
    }, { passive: true });
  }

  /* card spotlight follows the pointer */
  $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const b = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - b.left}px`);
    c.style.setProperty('--my', `${e.clientY - b.top}px`);
  }));

  frame();
})();
