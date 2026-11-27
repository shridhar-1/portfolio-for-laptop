/* ==========================================================================
   SHRIDHAR MADIVAL ECE // QUANTUM 3D & HUD INTERACTIVE ENGINE
   Zero-external-dependency 3D Wireframe Reactor, Magnetic Neural Field,
   3D Kinetic Typography, Tilt Physics, Case-Study Inspector & Synth Audio.
   ========================================================================== */

(function () {
  'use strict';

  document.body.classList.add('js-ready');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     0. HOLOGRAPHIC WELCOME OVERLAY
     ------------------------------------------------------------------------ */
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const welcomeBox = document.getElementById('welcome-box');
  const welcomeSkip = document.getElementById('welcome-skip');

  function dismissWelcome() {
    if (!welcomeOverlay || welcomeOverlay.classList.contains('hide-splash')) return;
    welcomeOverlay.classList.add('hide-splash');
    welcomeOverlay.setAttribute('aria-hidden', 'true');
    setTimeout(triggerKineticWave, 150);
  }

  if (welcomeOverlay) {
    requestAnimationFrame(() => {
      if (welcomeBox) welcomeBox.classList.add('ready');
    });
    const splashDelay = prefersReducedMotion ? 400 : 2050;
    setTimeout(dismissWelcome, splashDelay);
    if (welcomeSkip) welcomeSkip.addEventListener('click', dismissWelcome);
  }

  /* ------------------------------------------------------------------------
     1. TOP LASER SCROLL PROGRESS BAR + ACTIVE SECTION SCROLL-SPY
     ------------------------------------------------------------------------ */
  const scrollBar = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const trackedSections = document.querySelectorAll('header[id], section[id]');
  let currentScrollY = window.scrollY || 0;

  function onScrollUpdate() {
    currentScrollY = window.scrollY || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (currentScrollY / docHeight) * 100)) : 0;
    if (scrollBar) scrollBar.style.width = pct + '%';

    if (trackedSections.length && navLinks.length) {
      let currentId = 'home';
      trackedSections.forEach((sec) => {
        if (currentScrollY >= sec.offsetTop - 180) {
          currentId = sec.getAttribute('id') || currentId;
        }
      });
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('nav-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     2. MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu');

  function setMobileMenu(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', String(open));
    const icon = mobileBtn.querySelector('i');
    if (icon) {
      icon.className = open ? 'fas fa-times' : 'fas fa-bars';
    }
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const next = !mobileDrawer.classList.contains('open');
      setMobileMenu(next);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. HERO 3D KINETIC EXTRUDED LETTERS + PROXIMITY WAVE
     ------------------------------------------------------------------------ */
  function buildKineticRow(elId, isSecondary) {
    const el = document.getElementById(elId);
    if (!el) return;
    const text = el.getAttribute('data-text') || '';
    el.innerHTML = '';
    for (const ch of text) {
      const span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.className = 'char-3d' + (isSecondary ? ' sub-name' : '');
      el.appendChild(span);
    }
  }

  buildKineticRow('kinetic-title-1', false);
  buildKineticRow('kinetic-title-2', true);

  const all3DChars = document.querySelectorAll('.char-3d');
  const heroCockpit = document.getElementById('hero-cockpit');
  let isAutoWaving = false;

  function triggerKineticWave() {
    if (prefersReducedMotion || !all3DChars.length || currentScrollY > window.innerHeight) return;
    isAutoWaving = true;
    all3DChars.forEach((charEl, idx) => {
      setTimeout(() => {
        charEl.style.transform = 'translate3d(0, -24px, 75px) scale(1.18) rotateX(14deg) rotateY(-12deg)';
        charEl.classList.add('active-pop');
        setTimeout(() => {
          charEl.style.transform = 'translate3d(0, 0, 0) scale(1) rotateX(0deg) rotateY(0deg)';
          charEl.classList.remove('active-pop');
          if (idx === all3DChars.length - 1) isAutoWaving = false;
        }, 360);
      }, idx * 70);
    });
  }

  if (all3DChars.length && !prefersReducedMotion) {
    setInterval(triggerKineticWave, 5400);
  }

  /* ------------------------------------------------------------------------
     4. SCI-FI TACTICAL CROSSHAIR HUD CURSOR + MOUSE TRACKING
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorOutline = document.getElementById('cursor-outline');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let outlineX = mouseX;
  let outlineY = mouseY;
  let pointerInside = false;

  if (isFinePointer && cursorDot && cursorOutline) {
    document.body.classList.add('hud-cursor-ready');

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerInside = true;
      cursorDot.style.transform = `translate3d(${mouseX - 4.5}px, ${mouseY - 4.5}px, 0)`;

      // Hero 3D cockpit & letter repulsion
      if (!prefersReducedMotion && window.innerWidth > 768 && currentScrollY < window.innerHeight) {
        if (heroCockpit) {
          const rotY = ((mouseX / window.innerWidth) - 0.5) * 12;
          const rotX = ((mouseY / window.innerHeight) - 0.5) * -12;
          heroCockpit.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        }
        if (!isAutoWaving && all3DChars.length) {
          const maxRadius = 220;
          all3DChars.forEach((charEl) => {
            const rect = charEl.getBoundingClientRect();
            const dx = mouseX - (rect.left + rect.width / 2);
            const dy = mouseY - (rect.top + rect.height / 2);
            const dist = Math.hypot(dx, dy);
            if (dist < maxRadius) {
              const p = 1 - dist / maxRadius;
              charEl.style.transform = `translate3d(0, ${-p * 26}px, ${p * 82}px) scale(${1 + p * 0.22}) rotateX(${(dy / maxRadius) * -22}deg) rotateY(${(dx / maxRadius) * 22}deg)`;
              charEl.classList.toggle('active-pop', p > 0.44);
            } else {
              charEl.style.transform = 'translate3d(0, 0, 0) scale(1) rotateX(0deg) rotateY(0deg)';
              charEl.classList.remove('active-pop');
            }
          });
        }
      }
    }, { passive: true });

    window.addEventListener('mouseout', () => {
      pointerInside = false;
    });

    window.addEventListener('mousedown', (e) => {
      if (prefersReducedMotion) return;
      const pulse = document.createElement('div');
      pulse.className = 'cursor-click-pulse';
      pulse.style.width = '34px';
      pulse.style.height = '34px';
      pulse.style.left = e.clientX + 'px';
      pulse.style.top = e.clientY + 'px';
      document.body.appendChild(pulse);
      setTimeout(() => pulse.remove(), 460);
    });

    function animateCursor() {
      outlineX += (mouseX - outlineX) * 0.18;
      outlineY += (mouseY - outlineY) * 0.18;
      const half = cursorOutline.classList.contains('cursor-hover') ? 26 : 22;
      cursorOutline.style.transform = `translate3d(${outlineX - half}px, ${outlineY - half}px, 0)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, input, textarea, .glass-panel, .char-3d');
      cursorOutline.classList.toggle('cursor-hover', Boolean(target));
    });
  }

  /* ------------------------------------------------------------------------
     5. 3D CARD TILT + MAGNETIC BUTTON PULL (Desktop Fine Pointer)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-ny * 9).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return;
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. TERMINAL MULTI-PHRASE TYPEWRITER
     ------------------------------------------------------------------------ */
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const phrases = [
      'Bridging Embedded Hardware, LoRa IoT & Real-World AI...',
      'ATmega328P Firmware · Analog Circuits · Clean Web Systems...',
      'ECE Undergraduate @ AITM Bhatkal · Core Engineering & GATE...'
    ];
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function tickTypewriter() {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typewriterEl.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          if (prefersReducedMotion) return;
          deleting = true;
          setTimeout(tickTypewriter, 2400);
          return;
        }
        setTimeout(tickTypewriter, 42 + Math.random() * 35);
      } else {
        cIdx--;
        typewriterEl.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tickTypewriter, 350);
          return;
        }
        setTimeout(tickTypewriter, 20);
      }
    }
    setTimeout(tickTypewriter, 650);
  }

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL + LIVE SKILL TELEMETRY BAR FILL
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const bars = entry.target.querySelectorAll('.tech-bar-fill[data-width]');
        bars.forEach((bar, idx) => {
          setTimeout(() => {
            bar.style.width = bar.getAttribute('data-width');
          }, idx * 110);
        });
      }
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.reveal-on-scroll').forEach((sec) => revealObserver.observe(sec));

  /* ------------------------------------------------------------------------
     8. LAYER 2: 2D MAGNETIC NEURAL PARTICLE FIELD (#neural-canvas)
     ------------------------------------------------------------------------ */
  const nCanvas = document.getElementById('neural-canvas');
  if (nCanvas) {
    const ctx = nCanvas.getContext('2d');
    let w = (nCanvas.width = window.innerWidth);
    let h = (nCanvas.height = window.innerHeight);
    let particles = [];

    function createParticles() {
      particles = [];
      const count = window.innerWidth < 768 ? 55 : Math.min(Math.floor(window.innerWidth / 7.5), 165);
      for (let i = 0; i < count; i++) {
        const r = Math.random();
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          size: Math.random() * 2.1 + 1.1,
          color: r > 0.52 ? '#00F3FF' : (r > 0.16 ? '#39FF14' : '#BC13FE'),
          density: Math.random() * 28 + 10
        });
      }
    }
    createParticles();

    function drawNeuralFrame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          if (pointerInside && isFinePointer) {
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 6) {
              const force = (220 - dist) / 220;
              p.x += (dx / dist) * force * p.density * 0.12;
              p.y += (dy / dist) * force * p.density * 0.12;
            }
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 18500) {
            const alpha = (1 - d2 / 18500) * 0.42;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 243, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointerInside && isFinePointer) {
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const d2 = dx * dx + dy * dy;
          if (d2 < 42000) {
            const alpha = (1 - d2 / 42000) * 0.78;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(57, 255, 20, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
          }
        }
      }
      if (!prefersReducedMotion) requestAnimationFrame(drawNeuralFrame);
    }
    drawNeuralFrame();

    window.addEventListener('resize', () => {
      w = nCanvas.width = window.innerWidth;
      h = nCanvas.height = window.innerHeight;
      createParticles();
    });
  }

  /* ------------------------------------------------------------------------
     9. LAYER 1: 3D WIREFRAME QUANTUM GYROSCOPE CORE (#webgl-canvas)
        Self-contained 3D perspective mesh renderer (TorusKnot + Dual Torus +
        Octahedron Cage) — works online AND offline with zero CDN risk.
     ------------------------------------------------------------------------ */
  const qCanvas = document.getElementById('webgl-canvas');
  if (qCanvas) {
    const qCtx = qCanvas.getContext('2d');
    let qw = (qCanvas.width = window.innerWidth);
    let qh = (qCanvas.height = window.innerHeight);

    // Build parametric (2,3) TorusKnot wireframe
    function makeTorusKnot(R, tube, tubularSegs, radialSegs, p, q) {
      const verts = [];
      const edges = [];
      for (let i = 0; i < tubularSegs; i++) {
        const u = (i / tubularSegs) * p * Math.PI * 2;
        const cu = Math.cos(u), su = Math.sin(u);
        const quOverP = (q / p) * u;
        const cs = Math.cos(quOverP), ss = Math.sin(quOverP);
        const cx = R * (2 + cs) * 0.5 * cu;
        const cy = R * (2 + cs) * 0.5 * su;
        const cz = R * ss * 0.5;

        // Approx Frenet frame via finite step
        const u2 = u + 0.01;
        const cs2 = Math.cos((q / p) * u2), ss2 = Math.sin((q / p) * u2);
        const nx0 = R * (2 + cs2) * 0.5 * Math.cos(u2) - cx;
        const ny0 = R * (2 + cs2) * 0.5 * Math.sin(u2) - cy;
        const nz0 = R * ss2 * 0.5 - cz;
        const tLen = Math.hypot(nx0, ny0, nz0) || 1;
        const tx = nx0 / tLen, ty = ny0 / tLen, tz = nz0 / tLen;

        // Normal & binormal
        let bx = -ty, by = tx, bz = 0;
        const bLen = Math.hypot(bx, by, bz) || 1;
        bx /= bLen; by /= bLen;
        const mx = ty * bz - tz * by;
        const my = tz * bx - tx * bz;
        const mz = tx * by - ty * bx;

        for (let j = 0; j < radialSegs; j++) {
          const v = (j / radialSegs) * Math.PI * 2;
          const cv = Math.cos(v) * tube;
          const sv = Math.sin(v) * tube;
          verts.push([
            cx + cv * bx + sv * mx,
            cy + cv * by + sv * my,
            cz + cv * bz + sv * mz
          ]);
          const cur = i * radialSegs + j;
          const nextJ = i * radialSegs + ((j + 1) % radialSegs);
          const nextI = ((i + 1) % tubularSegs) * radialSegs + j;
          edges.push([cur, nextJ], [cur, nextI]);
        }
      }
      return { verts, edges };
    }

    function makeTorus(R, r, segU, segV, tiltX) {
      const verts = [];
      const edges = [];
      const cTilt = Math.cos(tiltX), sTilt = Math.sin(tiltX);
      for (let i = 0; i < segU; i++) {
        const u = (i / segU) * Math.PI * 2;
        const cu = Math.cos(u), su = Math.sin(u);
        for (let j = 0; j < segV; j++) {
          const v = (j / segV) * Math.PI * 2;
          const cv = Math.cos(v), sv = Math.sin(v);
          const x = (R + r * cv) * cu;
          const y0 = (R + r * cv) * su;
          const z0 = r * sv;
          verts.push([x, y0 * cTilt - z0 * sTilt, y0 * sTilt + z0 * cTilt]);
          const cur = i * segV + j;
          edges.push([cur, i * segV + ((j + 1) % segV)], [cur, ((i + 1) % segU) * segV + j]);
        }
      }
      return { verts, edges };
    }

    function makeOctaCage(radius) {
      const base = [
        [radius, 0, 0], [-radius, 0, 0],
        [0, radius, 0], [0, -radius, 0],
        [0, 0, radius], [0, 0, -radius]
      ];
      const faces = [
        [0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4],
        [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]
      ];
      const verts = base.slice();
      const midMap = {};
      function midIdx(a, b) {
        const key = a < b ? a + '_' + b : b + '_' + a;
        if (midMap[key] !== undefined) return midMap[key];
        const mx = (verts[a][0] + verts[b][0]) * 0.5;
        const my = (verts[a][1] + verts[b][1]) * 0.5;
        const mz = (verts[a][2] + verts[b][2]) * 0.5;
        const l = Math.hypot(mx, my, mz) || 1;
        verts.push([(mx / l) * radius, (my / l) * radius, (mz / l) * radius]);
        midMap[key] = verts.length - 1;
        return midMap[key];
      }
      const edges = [];
      faces.forEach(([a, b, c]) => {
        const ab = midIdx(a, b), bc = midIdx(b, c), ca = midIdx(c, a);
        edges.push([a, ab], [ab, b], [b, bc], [bc, c], [c, ca], [ca, a], [ab, bc], [bc, ca], [ca, ab]);
      });
      return { verts, edges };
    }

    const knot = makeTorusKnot(5.4, 1.15, 52, 8, 2, 3);
    const ringGreen = makeTorus(12.6, 0.28, 44, 6, 0.25);
    const ringPurple = makeTorus(17.8, 0.32, 48, 6, Math.PI / 3);
    const cage = makeOctaCage(23.5);

    let kRx = 0, kRy = 0;
    let r1Rx = 0, r1Ry = 0;
    let r2Ry = 0, r2Rz = 0;
    let cRy = 0, cRz = 0;
    let grpRx = 0, grpRy = 0;

    function projectMesh(mesh, rx, ry, rz, gRx, gRy, gRz, camZ, fovScale, strokeStyle, lineWidth) {
      const cx1 = Math.cos(rx), sx1 = Math.sin(rx);
      const cy1 = Math.cos(ry), sy1 = Math.sin(ry);
      const cz1 = Math.cos(rz), sz1 = Math.sin(rz);

      const gcx = Math.cos(gRx), gsx = Math.sin(gRx);
      const gcy = Math.cos(gRy), gsy = Math.sin(gRy);
      const gcz = Math.cos(gRz), gsz = Math.sin(gRz);

      const projected = new Array(mesh.verts.length);
      for (let i = 0; i < mesh.verts.length; i++) {
        let [x, y, z] = mesh.verts[i];
        // Local rotation X -> Y -> Z
        let y1 = y * cx1 - z * sx1, z1 = y * sx1 + z * cx1;
        let x2 = x * cy1 + z1 * sy1, z2 = -x * sy1 + z1 * cy1;
        let x3 = x2 * cz1 - y1 * sz1, y3 = x2 * sz1 + y1 * cz1;

        // Reactor group rotation X -> Y -> Z
        let gy1 = y3 * gcx - z2 * gsx, gz1 = y3 * gsx + z2 * gcx;
        let gx2 = x3 * gcy + gz1 * gsy, gz2 = -x3 * gsy + gz1 * gcy;
        let gx3 = gx2 * gcz - gy1 * gsz, gy3 = gx2 * gsz + gy1 * gcz;

        const depth = camZ - gz2;
        if (depth <= 1.5) {
          projected[i] = null;
        } else {
          const s = fovScale / depth;
          projected[i] = [qw * 0.5 + gx3 * s, qh * 0.5 + gy3 * s];
        }
      }

      qCtx.beginPath();
      qCtx.strokeStyle = strokeStyle;
      qCtx.lineWidth = lineWidth;
      for (let i = 0; i < mesh.edges.length; i++) {
        const [a, b] = mesh.edges[i];
        const pa = projected[a], pb = projected[b];
        if (pa && pb) {
          qCtx.moveTo(pa[0], pa[1]);
          qCtx.lineTo(pb[0], pb[1]);
        }
      }
      qCtx.stroke();
    }

    function renderReactor() {
      qCtx.clearRect(0, 0, qw, qh);

      if (!prefersReducedMotion) {
        kRx += 0.0045; kRy += 0.0065;
        r1Ry += 0.0075; r1Rx -= 0.0038;
        r2Rz += 0.0055; r2Ry -= 0.003;
        cRy += 0.0018; cRz -= 0.0018;

        const targetY = ((mouseX / qw) - 0.5) * 0.75;
        const targetX = ((mouseY / qh) - 0.5) * 0.75;
        grpRy += (targetY - grpRy) * 0.05;
        grpRx += (targetX - grpRx) * 0.05;
      }

      const grpRz = currentScrollY * 0.0012;
      const camZ = qw < 768 ? 35 : 25.5;
      const fovScale = Math.min(qw, qh) * 0.92;

      projectMesh(cage, 0, cRy, cRz, grpRx, grpRy, grpRz, camZ, fovScale, 'rgba(0, 243, 255, 0.11)', 0.75);
      projectMesh(ringPurple, 0, r2Ry, r2Rz, grpRx, grpRy, grpRz, camZ, fovScale, 'rgba(188, 19, 254, 0.30)', 0.9);
      projectMesh(ringGreen, r1Rx, r1Ry, 0, grpRx, grpRy, grpRz, camZ, fovScale, 'rgba(57, 255, 20, 0.30)', 0.9);
      projectMesh(knot, kRx, kRy, 0, grpRx, grpRy, grpRz, camZ, fovScale, 'rgba(0, 243, 255, 0.20)', 0.85);

      if (!prefersReducedMotion) requestAnimationFrame(renderReactor);
    }
    renderReactor();

    window.addEventListener('resize', () => {
      qw = qCanvas.width = window.innerWidth;
      qh = qCanvas.height = window.innerHeight;
      if (prefersReducedMotion) renderReactor();
    });
  }

  /* ------------------------------------------------------------------------
     10. PROJECT ARCHIVE CATEGORY FILTER (on projects.html)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterableCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterableCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        filterableCards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const match = cat === 'all' || cats.includes(cat);
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. INTERACTIVE CASE-STUDY & CREDENTIAL INSPECTOR MODAL
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = {
    'sagar-raksha': {
      kicker: 'R&D HARDWARE PROTOTYPE // MARINE IOT',
      title: 'Sagar Raksha — Protector of the Sea',
      radar: true,
      summary: 'An off-grid marine safety, boundary awareness, and emergency distress signaling system engineered for coastal fishermen operating beyond cellular coverage along the Karnataka coastline.',
      specs: ['LoRa Sub-GHz RF', 'ESP32 / MCU Core', 'Android Companion UI', 'SOS Telemetry Packet', 'Low-Power Marine Node', 'Honnavar / Bhatkal Coast'],
      details: 'Traditional cellular networks drop off a few kilometers offshore, leaving small fishing vessels vulnerable during storms or mechanical failures. Sagar Raksha establishes a long-range LoRa point-to-multipoint mesh link between vessel transceivers and coastal base stations, paired with an Android interface for real-time SOS alerts and vessel status monitoring.',
      links: [
        { label: 'ANDROID INTERFACE REPO', url: 'https://github.com/shridhar-1/Sagar-Raksha-Android-Interface-' }
      ]
    },
    'class-d': {
      kicker: 'ANALOG & SWITCHING ELECTRONICS // EPC (BEC303)',
      title: 'Low-Cost Class-D PWM Audio Power Amplifier',
      diagram: 'assets/class-d-circuit.jpg',
      summary: 'Designed, simulated in Multisim, and implemented in hardware at AITM Bhatkal under the guidance of Prof. Naveen Kasim — achieving high switching efficiency without bulky Class-AB heat sinks.',
      specs: ['NE555 Timer IC (PWM)', 'BD139 (NPN) Switch', 'BD140 (PNP) Switch', 'Passive LC Low-Pass Filter', '8-Ohm Speaker Load', '9V Supply Rail'],
      details: 'Conventional Class-A/AB amplifiers dissipate over 50% of power as heat in the linear active region. This design configures the NE555 in an audio-modulated astable PWM mode (Pin 5 Control Voltage modulation), driving a complementary BD139/BD140 push-pull switching stage strictly between cutoff and saturation, followed by a passive LC filter that reconstructs clean analog audio.',
      links: [
        { label: 'GITHUB PROFILE', url: 'https://github.com/shridhar-1' }
      ]
    },
    'project-netra': {
      kicker: 'KSP DATATHON 2026 // CIVIC INTELLIGENCE',
      title: 'Project Netra (Cyber Eye) — Police FIR Analytics',
      summary: 'Built by Team Cyber Eye for the Karnataka State Police Datathon 2026: a serverless intelligence platform turning synthetic FIR records into natural-language & Kannada queries, district cluster analytics, and Agent VEDA briefings.',
      specs: ['Zoho Catalyst Serverless', 'Agent VEDA LLM Layer', '56 MB Synthetic FIR DB', 'Kannada & English Query', 'District Trend Clustering', 'Zero Direct DB Exposure'],
      details: 'All client queries route securely through the serverless netra_backend Catalyst function into a structured SQLite analytics engine, surfacing crime category spikes and generating hallucination-safe executive briefings for human investigators.',
      links: [
        { label: 'LAUNCH LIVE BUILD', url: 'https://project-rainfall-60075406816.development.catalystserverless.in/app/' },
        { label: 'VIEW REPOSITORY', url: 'https://github.com/shridhar-1/Project-Netra' }
      ]
    },
    'vtu-cgpa': {
      kicker: 'FULL-STACK ACADEMIC UTILITY // LIVE PRODUCTION',
      title: 'VTU CGPA Pro — SGPA & CGPA Telemetry Engine',
      summary: 'A calm, student-first web application tailored for Visvesvaraya Technological University (VTU) engineering students that parses raw result PDFs and computes exact SGPA/CGPA with visual grade chips.',
      specs: ['Python & Flask', 'Automated PDF Parsing', 'VTU CBCS Grading', 'Responsive Dashboard', 'Grade Distribution Chips', 'Render Cloud Hosted'],
      details: 'Eliminates manual credit-point errors on result day by extracting subject codes, credits, and letter grades directly into an interactive dashboard.',
      links: [
        { label: 'OPEN LIVE WEB APP', url: 'https://vtu-sgpa-cgpa-calculator.onrender.com/' },
        { label: 'VIEW REPOSITORY', url: 'https://github.com/shridhar-1/VTU-SGPA-CGPA-CALCULATOR' }
      ]
    },
    'doorlock': {
      kicker: 'EMBEDDED HARDWARE SECURITY // BIOMETRIC BRIDGE',
      title: 'Smart Door Lock — Mobile USB-OTG Solenoid Controller',
      summary: 'Hardware-software access control prototype unlocking physical doors upon biometric or PIN verification on a connected Android device.',
      specs: ['ATmega328P MCU', 'USB-OTG Serial Bridge', '12V Solenoid Latch', 'Android Auth App', 'Relay Driver Stage', 'Embedded C Firmware'],
      details: 'Bridges mobile biometric sensors directly to bare-metal microcontroller actuation over USB-OTG, energizing a 12V solenoid deadbolt with zero wireless relay-attack surface.',
      links: [
        { label: 'GITHUB ARCHIVE', url: 'https://github.com/shridhar-1' }
      ]
    },
    'medikiosk': {
      kicker: 'PUBLIC HEALTHCARE AI // LIVE DEPLOYMENT',
      title: 'MediKiosk — Multilingual Hospital Self-Check-In',
      summary: 'AI-guided hospital intake kiosk where patients share symptoms once in English or Hindi, generating a structured clinical summary for doctors prior to consultation.',
      specs: ['English & Hindi Intake', 'Step-by-Step Autosave', 'DPDP Consent Logging', 'Doctor Review Portal', 'Patient Advice View', 'Vercel Edge Hosted'],
      details: 'Engineered for high-footfall Indian public clinics with network-resilient session recovery and explicit per-session DPDP data consent.',
      links: [
        { label: 'LAUNCH LIVE KIOSK', url: 'https://medi-kiosk-tau.vercel.app/' },
        { label: 'VIEW REPOSITORY', url: 'https://github.com/shridhar-1/MediKiosk' }
      ]
    },
    'glucotwin': {
      kicker: 'HAPPIEST HEALTH SUMMIT 2026 // BENGALURU',
      title: 'GlucoTwin (MediTwin) — Type 2 Diabetes Digital Twin',
      summary: 'Official submission led by Shridhar Madival for the Happiest Health Digital Twin Challenge 2026 at the Reimagining & Reforming Healthcare in India Summit, Bengaluru.',
      specs: ['Team Lead: Shridhar', 'Metabolic Simulation', 'Type 2 Diabetes Care', 'Personalized Glycemic AI', 'Clinical Telemetry UI', 'Live Web Prototype'],
      details: 'Models patient-specific glucose response curves across meal, medication, and activity scenarios to empower proactive chronic care.',
      links: [
        { label: 'LAUNCH DIGITAL TWIN', url: 'https://meditwin-fawn.vercel.app/' },
        { label: 'VIEW REPOSITORY', url: 'https://github.com/shridhar-1/MediTwin' }
      ]
    },
    'drishtiq': {
      kicker: 'L&T TECHGIUM // PROJECT ID #14028',
      title: 'DRISHTIQ — Viewer-Aware Adaptive Video Streaming',
      summary: 'Built with the AITM Bhatkal engineering team for L&T TECHgium ("Personalized Quality per Megabyte"), optimizing perceptual streaming quality under constrained bandwidth.',
      specs: ['TECHgium ID: 14028', 'Perceptual QoE Engine', 'Bitrate Optimization', 'AITM Bhatkal R&D Team', 'Interactive Telemetry', 'Vercel Live Demo'],
      details: 'Allocates bits dynamically toward perceptually salient regions and viewer context, maximizing visual clarity per megabyte transmitted.',
      links: [
        { label: 'LAUNCH LIVE DEMO', url: 'https://viewerawarestreaming.vercel.app/' },
        { label: 'VIEW REPOSITORY', url: 'https://github.com/shridhar-1/Viewer-Aware-Streaming-Personalized-Quality-per-Megabyte' }
      ]
    },
    'cert-embedded': {
      kicker: 'VERIFIED CREDENTIAL // EMERTXE INFORMATION TECHNOLOGIES',
      title: 'Online Internship on Embedded Systems & EV Architecture',
      summary: 'Completed intensive hands-on training in embedded systems design, microcontroller peripheral programming, and Electric Vehicle (EV) control sub-systems (Issued Jul 2026).',
      specs: ['Embedded C', 'Microcontroller Architecture', 'EV Sub-Systems', 'Interrupts & Timers', 'PicSimLab Simulation', 'Issued: Jul 2026'],
      details: 'Validated practical firmware engineering workflow from register-level peripheral configuration to simulated EV subsystem telemetry.',
      links: []
    },
    'cert-iot': {
      kicker: 'VERIFIED CREDENTIAL // EMERTXE INFORMATION TECHNOLOGIES',
      title: 'Internship on Internet of Things (IoT)',
      summary: 'Completed foundational and applied IoT engineering internship covering C programming, microcontroller interfacing, and connected sensor workflows (Issued Apr 2026).',
      specs: ['C Programming', 'Microcontrollers', 'IoT Sensor Nodes', 'Arduino IDE', 'Serial Protocols', 'Issued: Apr 2026'],
      details: 'Built end-to-end embedded sensor acquisition and actuator control loops.',
      links: []
    },
    'cert-buildathon': {
      kicker: 'HACKATHON RECOGNITION // TECH4HACK',
      title: 'Buildathon 2026 — AI & Team Leadership',
      summary: 'Recognized at Tech4Hack Buildathon 2026 for leading rapid AI system prototyping and cross-functional engineering execution under tight competition deadlines (Issued Aug 2026).',
      specs: ['Artificial Intelligence', 'Team Leadership', 'Rapid Prototyping', 'System Architecture', 'Tech4Hack', 'Issued: Aug 2026'],
      details: 'Demonstrated end-to-end problem framing, task delegation, and working deployment.',
      links: []
    },
    'cert-cyber': {
      kicker: 'VERIFIED CREDENTIAL // UDEMY SECURITY',
      title: 'Cybersecurity: Password Hacking & Malware Security',
      summary: 'Practical certification covering authentication security auditing, malware behavior analysis, Kali Linux security tooling, and defensive hardening (Issued Aug 2026).',
      specs: ['Cybersecurity', 'Malware Analysis', 'Ethical Hacking', 'Kali Linux', 'Auth Hardening', 'Issued: Aug 2026'],
      details: 'Supports Shridhar’s focus on building resilient embedded and web systems with security-by-design principles.',
      links: []
    },
    'cert-gsa': {
      kicker: 'COMMUNITY RECOGNITION // GOOGLE STUDENT AMBASSADOR INDIA',
      title: 'Google Student Ambassador — Pitch Night & Music Night Editions',
      summary: 'Awarded dual participation credentials across Pitch Night Edition (May 2026 — Public Speaking & Technical Pitching) and Music Night Edition (Jun 2026 — Creative Expression).',
      specs: ['Technical Pitching', 'Public Speaking', 'Presentation Design', 'Creative Engineering', 'GSA India', 'May – Jun 2026'],
      details: 'Recognizes clear technical storytelling and creative community engagement.',
      links: []
    }
  };

  const caseBackdrop = document.getElementById('case-modal-backdrop');
  const caseContent = document.getElementById('case-modal-content');
  const caseCloseBtn = document.getElementById('case-modal-close');
  let lastFocusedEl = null;

  function openCaseModal(key) {
    const item = CASE_STUDIES[key];
    if (!item || !caseBackdrop || !caseContent) return;
    lastFocusedEl = document.activeElement;

    const specsHtml = item.specs.map((s) => `<div class="modal-spec-item">${s}</div>`).join('');
    const radarHtml = item.radar
      ? `<div class="mini-radar-stage">
           <div class="mini-radar-disc" aria-hidden="true"><div class="mini-radar-beam"></div><div class="mini-radar-blip"></div></div>
           <div class="modal-body-copy">
             <strong style="color: var(--primary); font-family: var(--font-display);">LIVE LORA TELEMETRY TOPOLOGY</strong><br/>
             Long-range sub-GHz distress packets relay vessel coordinates &amp; SOS state to coastal receivers without requiring cellular towers.
           </div>
         </div>`
      : '';
    const diagHtml = item.diagram
      ? `<img src="${item.diagram}" alt="${item.title} schematic block diagram" class="modal-diagram-img" />`
      : '';
    const linksHtml = item.links.length
      ? `<div style="display:flex; flex-wrap:wrap; gap: var(--space-6); margin-top: var(--space-9);">
           ${item.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="outline-action-link outline-action-link--cyan">${l.label} <i class="fas fa-external-link-alt"></i></a>`).join('')}
         </div>`
      : '';

    caseContent.innerHTML = `
      <p class="modal-kicker">// ${item.kicker}</p>
      <h3 class="modal-title" id="case-modal-heading">${item.title}</h3>
      <p class="modal-body-copy">${item.summary}</p>
      ${radarHtml}
      ${diagHtml}
      <div class="modal-spec-grid">${specsHtml}</div>
      <p class="modal-body-copy">${item.details}</p>
      ${linksHtml}
    `;

    caseBackdrop.classList.add('open');
    caseBackdrop.setAttribute('aria-hidden', 'false');
    if (caseCloseBtn) caseCloseBtn.focus();
  }

  function closeCaseModal() {
    if (!caseBackdrop) return;
    caseBackdrop.classList.remove('open');
    caseBackdrop.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-case]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openCaseModal(trigger.getAttribute('data-case'));
    });
  });

  if (caseCloseBtn) caseCloseBtn.addEventListener('click', closeCaseModal);
  if (caseBackdrop) {
    caseBackdrop.addEventListener('click', (e) => {
      if (e.target === caseBackdrop) closeCaseModal();
    });
  }

  /* ------------------------------------------------------------------------
     12. FLOATING SYSTEM FEEDBACK MODAL + FORMSPREE CONTACT SUBMISSION
     ------------------------------------------------------------------------ */
  const feedbackOpenBtn = document.getElementById('feedback-open-btn');
  const feedbackBackdrop = document.getElementById('feedback-modal-backdrop');
  const feedbackCloseBtn = document.getElementById('feedback-modal-close');

  function setFeedbackModal(open) {
    if (!feedbackBackdrop) return;
    if (open) lastFocusedEl = document.activeElement;
    feedbackBackdrop.classList.toggle('open', open);
    feedbackBackdrop.setAttribute('aria-hidden', String(!open));
    if (open && feedbackCloseBtn) feedbackCloseBtn.focus();
    else if (!open && lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  if (feedbackOpenBtn) feedbackOpenBtn.addEventListener('click', () => setFeedbackModal(true));
  if (feedbackCloseBtn) feedbackCloseBtn.addEventListener('click', () => setFeedbackModal(false));
  if (feedbackBackdrop) {
    feedbackBackdrop.addEventListener('click', (e) => {
      if (e.target === feedbackBackdrop) setFeedbackModal(false);
    });
  }

  // Global Escape handler for modals, splash & mobile nav
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dismissWelcome();
      if (caseBackdrop && caseBackdrop.classList.contains('open')) closeCaseModal();
      if (feedbackBackdrop && feedbackBackdrop.classList.contains('open')) setFeedbackModal(false);
      if (mobileDrawer && mobileDrawer.classList.contains('open')) setMobileMenu(false);
    }
  });

  function wireFormspree(formId, btnTextId, statusBannerId, afterSuccess) {
    const form = document.getElementById(formId);
    const btnText = document.getElementById(btnTextId);
    const banner = document.getElementById(statusBannerId);
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = btnText ? btnText.textContent : 'TRANSMIT MESSAGE';
      if (banner) {
        banner.className = 'form-status-banner';
        banner.textContent = '';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (btnText) btnText.textContent = 'ENCRYPTING & TRANSMITTING...';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          form.reset();
          if (banner) {
            banner.className = 'form-status-banner form-status-banner--success show';
            banner.textContent = '✓ TRANSMISSION COMPLETE — Signal received by Shridhar Madival. Expect a response shortly.';
          }
          if (afterSuccess) afterSuccess();
        } else {
          throw new Error('Non-200 response');
        }
      } catch (_err) {
        if (banner) {
          banner.className = 'form-status-banner form-status-banner--error show';
          banner.innerHTML = '⚠ Direct relay offline in sandboxed view — reach Shridhar directly at <a href="mailto:madivalshridhar1@gmail.com" style="color:var(--primary);">madivalshridhar1@gmail.com</a>.';
        }
      } finally {
        if (btnText) btnText.textContent = originalLabel;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
      }
    });
  }

  wireFormspree('contactForm', 'contactBtnText', 'contactStatusBanner');
  wireFormspree('feedbackForm', 'feedbackBtnText', 'feedbackStatusBanner', () => {
    setTimeout(() => setFeedbackModal(false), 2200);
  });

  /* ------------------------------------------------------------------------
     13. PROCEDURAL WEB AUDIO CYBER-AMBIENT SYNTHESIZER (#music-toggle)
     ------------------------------------------------------------------------ */
  const musicBtn = document.getElementById('music-toggle');
  let audioCtx = null;
  let isPlayingAudio = false;
  let arpTimer = null;
  let masterGain = null;

  function startCyberSynth() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.8);
    masterGain.connect(audioCtx.destination);

    // Subtle warm drone pad (D2 + A2)
    [73.42, 110.0].forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 260;
      g.gain.value = 0.28;
      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      osc.start();
      osc._linked = true;
      if (!audioCtx._drones) audioCtx._drones = [];
      audioCtx._drones.push(osc);
    });

    // Gentle sci-fi pentatonic arpeggio notes (Hz)
    const notes = [293.66, 349.23, 440.0, 523.25, 587.33, 440.0, 349.23, 329.63];
    let step = 0;
    arpTimer = setInterval(() => {
      if (!isPlayingAudio || !audioCtx) return;
      const t0 = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(notes[step % notes.length], t0);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
      o.connect(g);
      g.connect(masterGain);
      o.start(t0);
      o.stop(t0 + 0.45);
      step++;
    }, 480);
  }

  function stopCyberSynth() {
    if (arpTimer) {
      clearInterval(arpTimer);
      arpTimer = null;
    }
    if (audioCtx && audioCtx._drones) {
      audioCtx._drones.forEach((d) => {
        try { d.stop(); } catch (_e) {}
      });
      audioCtx._drones = [];
    }
    if (masterGain && audioCtx) {
      try { masterGain.disconnect(); } catch (_e) {}
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      isPlayingAudio = !isPlayingAudio;
      musicBtn.classList.toggle('playing', isPlayingAudio);
      musicBtn.setAttribute('aria-pressed', String(isPlayingAudio));
      if (isPlayingAudio) startCyberSynth();
      else stopCyberSynth();
    });
  }

  /* ------------------------------------------------------------------------
     14. SYSTEM ACCESS TELEMETRY COUNTER & FOOTER YEAR
     ------------------------------------------------------------------------ */
  const visitorEl = document.getElementById('visitor-count');
  if (visitorEl) {
    let count = 4820;
    try {
      const saved = localStorage.getItem('sm_ece_access_log');
      count = saved ? parseInt(saved, 10) + 1 : 4812 + Math.floor(Math.random() * 90);
      localStorage.setItem('sm_ece_access_log', String(count));
    } catch (_e) {}
    visitorEl.textContent = count.toLocaleString();
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
