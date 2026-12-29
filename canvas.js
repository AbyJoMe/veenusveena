/* =====================================================================
   Ambient Interactive Coordinate Mesh & Flowing Signal Arcs
   Lightweight DPR-scaled 60fps Canvas · Respects prefers-reduced-motion
   ===================================================================== */
(function () {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let mx = -9999;
  let my = -9999;
  let t = 0;
  let rafId = null;

  function getAccentHex() {
    const style = getComputedStyle(document.documentElement);
    return style.getPropertyValue('--accent').trim() || '#22d3ee';
  }

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const light = isLight();
    const accent = getAccentHex();
    const gap = W < 700 ? 44 : 52;
    const cols = Math.ceil(W / gap) + 1;
    const rows = Math.ceil(H / gap) + 1;

    // 1. Subtle interactive dot grid
    ctx.fillStyle = light ? 'rgba(15, 23, 42, 0.14)' : 'rgba(148, 163, 184, 0.18)';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = c * gap;
        const by = r * gap;
        const dx = bx - mx;
        const dy = by - my;
        const distSq = dx * dx + dy * dy;
        let radius = 1.15;
        let px = bx;
        let py = by;

        if (distSq < 25600 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const pull = (160 - dist) / 160;
          px += (dx / dist) * pull * 7;
          py += (dy / dist) * pull * 7;
          radius = 1.15 + pull * 1.4;
          ctx.fillStyle = accent;
          ctx.globalAlpha = (light ? 0.45 : 0.65) * pull + 0.15;
        } else {
          ctx.fillStyle = light ? 'rgba(15, 23, 42, 0.14)' : 'rgba(148, 163, 184, 0.2)';
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Flowing signal arcs suggesting connected UI / API data flow
    ctx.globalAlpha = light ? 0.14 : 0.18;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.2;
    const scrollShift = (window.scrollY || 0) * 0.08;

    for (let i = 0; i < 3; i++) {
      const yBase = H * (0.24 + i * 0.27);
      const wave = Math.sin(t * (0.6 + i * 0.2) + i) * 34;
      ctx.beginPath();
      ctx.moveTo(-20, yBase + wave);
      ctx.bezierCurveTo(
        W * 0.28,
        yBase - 65 + Math.cos(t * 0.5 + i) * 40 - (scrollShift % 90),
        W * 0.68,
        yBase + 75 + Math.sin(t * 0.45 + i * 2) * 38,
        W + 20,
        yBase - wave * 0.7
      );
      ctx.stroke();

      // Traveling signal node along curve approximation
      const u = (t * (0.11 + i * 0.025) + i * 0.33) % 1;
      const sx = u * W;
      const sy =
        yBase +
        Math.sin(u * Math.PI * 2 + t * 0.5 + i) * 32 -
        (1 - u) * wave * 0.2;
      ctx.save();
      ctx.globalAlpha = light ? 0.5 : 0.75;
      ctx.fillStyle = i === 1 ? '#818cf8' : i === 2 ? '#34d399' : accent;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.globalAlpha = 1;
  }

  function loop() {
    t += 0.014;
    draw();
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    resize();
    if (reduced) draw();
  });
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });
  window.addEventListener('pointerleave', () => {
    mx = -9999;
    my = -9999;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !reduced && !rafId) {
      loop();
    }
  });

  resize();
  if (reduced) {
    draw();
  } else {
    loop();
  }
})();
