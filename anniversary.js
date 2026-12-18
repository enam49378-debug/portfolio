// ═══════════════════════════════════════════
// MODO ANIVERSARIO — Fiesta Minecraft + Chibi Bailarín
// Se activa automáticamente cada:
//   - 24 de septiembre (Aniversario animador, desde 2023)
//   - 24 de enero (Aniversario YouTube, desde 2024)
// Para probarlo cualquier día, abre: ?aniversario=1  o  ?aniversario=yt
// ═══════════════════════════════════════════
(function () {
  const params = new URLSearchParams(window.location.search);
  const previewParam = params.get('aniversario');
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();

  let mode = null;
  if (previewParam === 'yt' || previewParam === 'youtube') {
    mode = 'youtube';
  } else if (previewParam !== null) {
    mode = 'animator';
  } else if (month === 9 && day === 24) {
    mode = 'animator';
  } else if (month === 1 && day === 24) {
    mode = 'youtube';
  }

  if (!mode) return;

  const startYear = mode === 'youtube' ? 2024 : 2023;
  const years = Math.max(1, now.getFullYear() - startYear);
  const labelText = mode === 'youtube'
    ? `¡Feliz ${years}.º aniversario en YouTube! (desde 24 ene 2024)`
    : `¡Hoy cumplo ${years} ${years === 1 ? 'año' : 'años'} animando en Minecraft!`;

  document.body.classList.add('anniversary-mode');

  // ── 1. Banner de aniversario ──
  const banner = document.createElement('div');
  banner.className = 'anniv-banner';
  banner.id = 'annivBanner';
  banner.innerHTML = `
    <div class="anniv-banner-inner">
      <span class="anniv-banner-text">🎉 <strong>${labelText}</strong> Gracias por todo el apoyo</span>
      <div class="anniv-banner-actions">
        <button type="button" class="anniv-btn" id="annivCelebrateBtn">🎆 Celebrar</button>
        <button type="button" class="anniv-close" id="annivCloseBtn" aria-label="Cerrar aviso">✕</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);

  // ── 2. Gorrito de fiesta pixelado en el Chibi del Hero ──
  const PARTY_HAT_SVG = `
    <svg class="anniv-party-hat" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="1" width="2" height="2" fill="#fff7b2"/>
      <rect x="6" y="3" width="4" height="2" fill="#f5c842"/>
      <rect x="5" y="5" width="6" height="2" fill="#6fcf4a"/>
      <rect x="4" y="7" width="8" height="2" fill="#f5c842"/>
      <rect x="3" y="9" width="10" height="2" fill="#a855f7"/>
      <rect x="2" y="11" width="12" height="2" fill="#f5c842"/>
      <rect x="1" y="13" width="14" height="2" fill="#ff5e5b"/>
      <rect x="7" y="7" width="2" height="2" fill="#ffffff"/>
      <rect x="5" y="11" width="2" height="2" fill="#6fcf4a"/>
      <rect x="10" y="9" width="2" height="2" fill="#fff7b2"/>
    </svg>
  `;

  const chibiFlyWrap = document.querySelector('.chibi-fly-wrap');
  if (chibiFlyWrap) {
    const hatWrap = document.createElement('div');
    hatWrap.className = 'chibi-hero-hat-wrap';
    hatWrap.innerHTML = PARTY_HAT_SVG;
    chibiFlyWrap.prepend(hatWrap);
  }

  // ── 3. Canvas de confeti pixelado + fuegos artificiales Minecraft ──
  const canvas = document.createElement('canvas');
  canvas.id = 'annivCanvas';
  canvas.className = 'anniv-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const COLORS = ['#f5c842', '#6fcf4a', '#a855f7', '#38bdf8', '#ff5e5b', '#ffffff'];
  const confetti = [];
  const sparks = [];
  const rockets = [];

  for (let i = 0; i < 42; i++) {
    confetti.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() < 0.5 ? 5 : 7,
      vy: 0.6 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.08,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 0.45 + Math.random() * 0.45,
    });
  }

  function spawnBurst(x, y, count = 28) {
    const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2 + Math.random() * 4.5;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() < 0.5 ? 4 : 6,
        color: Math.random() < 0.65 ? baseColor : COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1,
        decay: 0.015 + Math.random() * 0.015,
      });
    }
  }

  function launchRocket(targetX) {
    const x = targetX !== undefined ? targetX : (0.15 + Math.random() * 0.7) * canvas.width;
    rockets.push({
      x,
      y: canvas.height + 10,
      targetY: (0.15 + Math.random() * 0.35) * canvas.height,
      vy: -(9 + Math.random() * 4),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Confeti cayendo
    for (const c of confetti) {
      c.y += c.vy;
      c.x += c.vx + Math.sin(c.y * 0.02) * 0.35;
      c.rot += c.vrot;
      if (c.y > canvas.height + 12) {
        c.y = -12;
        c.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.globalAlpha = c.alpha;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
      ctx.restore();
    }

    // Cohetes subiendo
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(r.x - 2, r.y - 6, 4, 10);
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 2, r.y + 4, 4, 6);
      if (r.y <= r.targetY) {
        spawnBurst(r.x, r.y, 32);
        rockets.splice(i, 1);
      }
    }

    // Chispas de explosión
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.08;
      s.vx *= 0.98;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  // ── 4. Chibi bailarín saliendo por la pantalla ──
  let dancerActive = false;

  function playChibiPartyDance() {
    if (dancerActive) {
      launchRocket();
      return;
    }
    dancerActive = true;

    const stage = document.createElement('div');
    stage.className = 'chibi-party-stage';
    stage.innerHTML = `
      <div class="chibi-party-mover">
        <div class="chibi-party-bubble">¡GRACIAS POR ESTOS ${years} ${years === 1 ? 'AÑO' : 'AÑOS'}! 🎉</div>
        <div class="chibi-party-notes" aria-hidden="true">
          <span>♪</span><span>♫</span><span>★</span>
        </div>
        <div class="chibi-party-dancer">
          ${PARTY_HAT_SVG}
          <img src="Imagenes/Frame/Jesuluto Chibi/Chibi.webp" alt="Chibi bailando" class="chibi-party-img">
        </div>
      </div>
    `;
    document.body.appendChild(stage);

    const dancerImg = stage.querySelector('.chibi-party-dancer');
    if (dancerImg) {
      dancerImg.addEventListener('click', (e) => {
        spawnBurst(e.clientX, e.clientY, 26);
      });
    }

    // Lanzar cohetes mientras baila
    setTimeout(() => launchRocket(canvas.width * 0.25), 500);
    setTimeout(() => launchRocket(canvas.width * 0.75), 1100);
    setTimeout(() => launchRocket(canvas.width * 0.5), 2400);
    setTimeout(() => launchRocket(canvas.width * 0.35), 3600);

    // Retirar al terminar la coreografía (8.5s)
    setTimeout(() => {
      stage.remove();
      dancerActive = false;
    }, 8600);
  }

  // Botones del banner
  const celebrateBtn = document.getElementById('annivCelebrateBtn');
  const closeBtn = document.getElementById('annivCloseBtn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      launchRocket();
      playChibiPartyDance();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => banner.remove());
  }

  // Click en el Chibi del Hero también lanza fuegos artificiales
  const chibiHero = document.getElementById('chibiHero');
  if (chibiHero) {
    chibiHero.addEventListener('click', (e) => {
      spawnBurst(e.clientX, e.clientY, 24);
    });
  }

  // Saludo automático al entrar
  setTimeout(() => {
    launchRocket(canvas.width * 0.3);
    setTimeout(() => launchRocket(canvas.width * 0.7), 350);
    playChibiPartyDance();
  }, 1200);
})();
