// ═══════════════════════════════════════════
// MOTOR DE TEMÁTICAS Y FESTIVIDADES — JesulutoXD
// Cambia colores, fondos, divisores, decoraciones, partículas,
// accesorio del Chibi y baile por pantalla automáticamente:
//
//   - 15 al 20 de septiembre : 🇨🇱 Fiestas Patrias Chile (18 de sep)
//   - 24 de septiembre       : 🎉 Aniversario Animador (desde 2023)
//   - Todo octubre           : 🎃 Halloween
//   - Todo diciembre         : 🎄 Navidad
//   - 31 dic al 3 enero      : 🎆 Año Nuevo
//   - 24 de enero            : 🎉 Aniversario YouTube (desde 2024)
//   - 12 al 16 de febrero    : 💘 San Valentín
//
// Modo prueba en URL:
//   ?tema=chile | ?tema=halloween | ?tema=navidad | ?tema=anonuevo
//   ?tema=sanvalentin | ?tema=aniversario | ?aniversario=1 | ?tema=normal
// ═══════════════════════════════════════════
(function () {
  const params = new URLSearchParams(window.location.search);
  const temaParam = (params.get('tema') || '').toLowerCase();
  const annivParam = params.get('aniversario');

  if (temaParam === 'normal' || temaParam === 'off') return;

  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();
  const year = now.getFullYear();

  function detectTheme() {
    if (['chile', 'halloween', 'navidad', 'anonuevo', 'sanvalentin', 'aniversario', 'aniversario-yt'].includes(temaParam)) {
      return temaParam;
    }
    if (annivParam === 'yt' || annivParam === 'youtube') return 'aniversario-yt';
    if (annivParam !== null) return 'aniversario';

    // Fechas exactas prioritarias
    if (month === 9 && day === 24) return 'aniversario';
    if (month === 1 && day === 24) return 'aniversario-yt';
    if (month === 9 && day >= 15 && day <= 20) return 'chile';
    if ((month === 12 && day === 31) || (month === 1 && day <= 3)) return 'anonuevo';
    if (month === 2 && day >= 12 && day <= 16) return 'sanvalentin';

    // Meses festivos
    if (month === 10) return 'halloween';
    if (month === 12) return 'navidad';

    return null;
  }

  const themeKey = detectTheme();
  if (!themeKey) return;

  // ── SVGs pixel-art de accesorios para el Chibi ──
  const HATS = {
    party: `<svg class="season-hat" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="1" width="2" height="2" fill="#fff7b2"/><rect x="6" y="3" width="4" height="2" fill="#f5c842"/><rect x="5" y="5" width="6" height="2" fill="#6fcf4a"/><rect x="4" y="7" width="8" height="2" fill="#f5c842"/><rect x="3" y="9" width="10" height="2" fill="#a855f7"/><rect x="2" y="11" width="12" height="2" fill="#f5c842"/><rect x="1" y="13" width="14" height="2" fill="#ff5e5b"/></svg>`,
    chupalla: `<svg class="season-hat" viewBox="0 0 18 14" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="2" width="8" height="2" fill="#e9c46a"/><rect x="4" y="4" width="10" height="3" fill="#d4a34a"/><rect x="4" y="7" width="3" height="2" fill="#1d4ed8"/><rect x="7" y="7" width="4" height="2" fill="#ffffff"/><rect x="11" y="7" width="3" height="2" fill="#e63946"/><rect x="1" y="9" width="16" height="2" fill="#e9c46a"/><rect x="0" y="11" width="18" height="2" fill="#c9973e"/></svg>`,
    witch: `<svg class="season-hat" viewBox="0 0 18 16" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="1" width="3" height="2" fill="#2d1441"/><rect x="8" y="3" width="4" height="2" fill="#3b1854"/><rect x="6" y="5" width="6" height="3" fill="#2d1441"/><rect x="5" y="8" width="8" height="2" fill="#ff7b1c"/><rect x="8" y="8" width="2" height="2" fill="#f5c842"/><rect x="4" y="10" width="10" height="2" fill="#2d1441"/><rect x="1" y="12" width="16" height="2" fill="#3b1854"/><rect x="0" y="14" width="18" height="1" fill="#1b0b28"/></svg>`,
    santa: `<svg class="season-hat" viewBox="0 0 18 16" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="3" width="3" height="3" fill="#ffffff"/><rect x="7" y="2" width="6" height="2" fill="#ef4444"/><rect x="5" y="4" width="8" height="3" fill="#dc2626"/><rect x="4" y="7" width="10" height="3" fill="#ef4444"/><rect x="2" y="10" width="14" height="3" fill="#ffffff"/><rect x="1" y="13" width="16" height="2" fill="#e2e8f0"/></svg>`,
    crown: `<svg class="season-hat" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="3" width="2" height="4" fill="#f5c842"/><rect x="7" y="1" width="2" height="6" fill="#ffe074"/><rect x="12" y="3" width="2" height="4" fill="#f5c842"/><rect x="2" y="7" width="12" height="4" fill="#f5c842"/><rect x="4" y="8" width="2" height="2" fill="#38bdf8"/><rect x="7" y="8" width="2" height="2" fill="#ff5e5b"/><rect x="10" y="8" width="2" height="2" fill="#38bdf8"/><rect x="2" y="11" width="12" height="2" fill="#c99a1e"/></svg>`,
    heart: `<svg class="season-hat" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="2" width="3" height="2" fill="#ff4d8d"/><rect x="10" y="2" width="3" height="2" fill="#ff4d8d"/><rect x="2" y="4" width="12" height="3" fill="#ff4d8d"/><rect x="4" y="4" width="2" height="2" fill="#ffb3cf"/><rect x="3" y="7" width="10" height="2" fill="#e11d68"/><rect x="5" y="9" width="6" height="2" fill="#e11d68"/><rect x="7" y="11" width="2" height="2" fill="#be123c"/></svg>`,
  };

  const annivYears = Math.max(1, year - (themeKey === 'aniversario-yt' ? 2024 : 2023));

  const THEMES = {
    chile: {
      className: 'season-chile',
      bannerIcon: '🇨🇱',
      bannerTitle: '¡Felices Fiestas Patrias! · 18 de Septiembre',
      bannerSub: 'Viva Chile — Tiki Tiki Ti en modo Minecraft',
      btnLabel: '🇨🇱 Zapatear',
      bubble: '¡TIKI TIKI TI! ¡VIVA CHILE! 🇨🇱✨',
      notes: ['🇨🇱', '★', '♪'],
      hat: null,
      chibiSrc: 'Imagenes/Frame/Jesuluto Chibi/Chibi_chile.webp',
      particleType: 'chile',
      colors: ['#e63946', '#ffffff', '#1d4ed8', '#f5c842'],
      garland: 'chile',
      rockets: true,
    },
    halloween: {
      className: 'season-halloween',
      bannerIcon: '🎃',
      bannerTitle: '¡Especial de Halloween!',
      bannerSub: 'Modo embrujado activado todo octubre',
      btnLabel: '👻 Sustos',
      bubble: '¡BOO! 🎃 ¡FELIZ HALLOWEEN!',
      notes: ['🦇', '👻', '🎃'],
      hat: null,
      chibiSrc: 'Imagenes/Frame/Jesuluto Chibi/Chibi_halloween.webp',
      particleType: 'halloween',
      colors: ['#ff7b1c', '#a855f7', '#facc15', '#ffffff'],
      garland: 'halloween',
      rockets: false,
    },
    navidad: {
      className: 'season-navidad',
      bannerIcon: '🎄',
      bannerTitle: '¡Feliz Navidad y Felices Fiestas!',
      bannerSub: 'Modo navideño activado todo diciembre',
      btnLabel: '❄️ Nevar',
      bubble: '¡FELIZ NAVIDAD! 🎄❄️ HO HO HO',
      notes: ['❄', '★', '♪'],
      hat: null,
      chibiSrc: 'Imagenes/Frame/Jesuluto Chibi/Chibi_navidad.webp',
      particleType: 'snow',
      colors: ['#ffffff', '#bae6fd', '#ef4444', '#22c55e', '#f5c842'],
      garland: 'lights',
      rockets: false,
    },
    anonuevo: {
      className: 'season-anonuevo',
      bannerIcon: '🎆',
      bannerTitle: `¡Feliz Año Nuevo ${year}!`,
      bannerSub: 'Nuevas animaciones e historias en camino',
      btnLabel: '🎆 Fuegos',
      bubble: `¡FELIZ AÑO NUEVO ${year}! 🎆✨`,
      notes: ['✨', '★', '♪'],
      hat: HATS.crown,
      particleType: 'confetti',
      colors: ['#38bdf8', '#f5c842', '#ffffff', '#a855f7', '#6fcf4a'],
      garland: 'stars',
      rockets: true,
    },
    sanvalentin: {
      className: 'season-sanvalentin',
      bannerIcon: '💘',
      bannerTitle: '¡Feliz Día de San Valentín!',
      bannerSub: 'Gracias por todo el cariño a mis animaciones',
      btnLabel: '💖 Corazones',
      bubble: '¡FELIZ SAN VALENTÍN! 💘✨',
      notes: ['♥', '✦', '♥'],
      hat: HATS.heart,
      particleType: 'hearts',
      colors: ['#ff4d8d', '#ff85b3', '#ffffff', '#f43f5e'],
      garland: null,
      rockets: false,
    },
    aniversario: {
      className: 'season-aniversario',
      bannerIcon: '🎉',
      bannerTitle: `¡Hoy cumplo ${annivYears} ${annivYears === 1 ? 'año' : 'años'} animando en Minecraft!`,
      bannerSub: 'Desde el 24 de septiembre de 2023',
      btnLabel: '🎆 Celebrar',
      bubble: `¡GRACIAS POR ESTOS ${annivYears} ${annivYears === 1 ? 'AÑO' : 'AÑOS'}! 🎉`,
      notes: ['♪', '♫', '★'],
      hat: HATS.party,
      particleType: 'confetti',
      colors: ['#f5c842', '#6fcf4a', '#a855f7', '#38bdf8', '#ff5e5b', '#ffffff'],
      garland: 'stars',
      rockets: true,
    },
    'aniversario-yt': {
      className: 'season-aniversario',
      bannerIcon: '🎉',
      bannerTitle: `¡Feliz ${annivYears}.º aniversario en YouTube!`,
      bannerSub: 'Primera animación en YouTube: 24 de enero de 2024',
      btnLabel: '🎆 Celebrar',
      bubble: `¡${annivYears} ${annivYears === 1 ? 'AÑO' : 'AÑOS'} EN YOUTUBE! 🎉`,
      notes: ['♪', '♫', '★'],
      hat: HATS.party,
      particleType: 'confetti',
      colors: ['#f5c842', '#ef4444', '#6fcf4a', '#ffffff'],
      garland: 'stars',
      rockets: true,
    },
  };

  const T = THEMES[themeKey];
  if (!T) return;

  document.body.classList.add('season-active', T.className);

  // ── 1. Guirnalda / Luces decorativas arriba ──
  if (T.garland) {
    const garland = document.createElement('div');
    garland.className = `season-garland season-garland-${T.garland}`;
    garland.setAttribute('aria-hidden', 'true');
    const count = 18;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.style.animationDelay = `${(i % 4) * 0.35}s`;
      garland.appendChild(piece);
    }
    document.body.appendChild(garland);
  }

  // ── 2. Banner festivo ──
  const banner = document.createElement('div');
  banner.className = 'season-banner';
  banner.id = 'seasonBanner';
  banner.innerHTML = `
    <div class="season-banner-inner">
      <span class="season-banner-text">${T.bannerIcon} <strong>${T.bannerTitle}</strong> · ${T.bannerSub}</span>
      <div class="season-banner-actions">
        <button type="button" class="season-btn" id="seasonActionBtn">${T.btnLabel}</button>
        <button type="button" class="season-close" id="seasonCloseBtn" aria-label="Cerrar aviso">✕</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);

  // ── 3. Sprite temático o accesorio pixelado en el Chibi del Hero ──
  const chibiSrc = T.chibiSrc || 'Imagenes/Frame/Jesuluto Chibi/Chibi.webp';
  const chibiHeroEl = document.getElementById('chibiHero');
  if (chibiHeroEl && T.chibiSrc) {
    chibiHeroEl.src = T.chibiSrc;
  }
  const chibiFlyWrap = document.querySelector('.chibi-fly-wrap');
  if (chibiFlyWrap && T.hat) {
    const hatWrap = document.createElement('div');
    hatWrap.className = 'chibi-hero-hat-wrap';
    hatWrap.innerHTML = T.hat;
    chibiFlyWrap.prepend(hatWrap);
  }

  // ── 4. Canvas de partículas temáticas + cohetes pixelados ──
  const canvas = document.createElement('canvas');
  canvas.id = 'seasonCanvas';
  canvas.className = 'season-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const items = [];
  const sparks = [];
  const rockets = [];

  const particleCount = T.particleType === 'snow' ? 65 : T.particleType === 'halloween' ? 28 : 42;
  for (let i = 0; i < particleCount; i++) {
    items.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: T.particleType === 'snow' ? (3 + Math.random() * 4) : (5 + Math.random() * 4),
      vy: T.particleType === 'hearts'
        ? -(0.5 + Math.random() * 0.9)
        : T.particleType === 'halloween'
          ? (Math.random() - 0.5) * 0.5
          : (0.5 + Math.random() * 1.1),
      vx: T.particleType === 'halloween'
        ? (Math.random() < 0.5 ? 1 : -1) * (0.7 + Math.random() * 1.1)
        : (Math.random() - 0.5) * 0.5,
      phase: Math.random() * Math.PI * 2,
      color: T.colors[Math.floor(Math.random() * T.colors.length)],
      alpha: 0.4 + Math.random() * 0.5,
    });
  }

  function drawPixelHeart(x, y, s, color) {
    ctx.fillStyle = color;
    const p = Math.max(2, Math.round(s / 3));
    ctx.fillRect(x - p * 2, y - p, p, p);
    ctx.fillRect(x - p, y - p * 2, p, p * 2);
    ctx.fillRect(x, y - p, p, p * 2);
    ctx.fillRect(x + p, y - p * 2, p, p * 2);
    ctx.fillRect(x + p * 2, y - p, p, p);
    ctx.fillRect(x - p, y, p * 3, p);
    ctx.fillRect(x, y + p, p, p);
  }

  function drawPixelBat(x, y, s, phase, color) {
    ctx.fillStyle = color;
    const wing = Math.sin(phase) > 0 ? -3 : 2;
    ctx.fillRect(x - 3, y - 2, 6, 4);
    ctx.fillRect(x - 9, y + wing - 2, 6, 3);
    ctx.fillRect(x + 3, y + wing - 2, 6, 3);
    ctx.fillStyle = '#ff7b1c';
    ctx.fillRect(x - 2, y - 1, 1, 1);
    ctx.fillRect(x + 1, y - 1, 1, 1);
  }

  function drawPixelStar(x, y, s, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - s / 2, y - 1, s, 2);
    ctx.fillRect(x - 1, y - s / 2, 2, s);
  }

  function spawnBurst(x, y, count = 28) {
    const baseColor = T.colors[Math.floor(Math.random() * T.colors.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2 + Math.random() * 4.5;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() < 0.5 ? 4 : 6,
        color: Math.random() < 0.6 ? baseColor : T.colors[Math.floor(Math.random() * T.colors.length)],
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
      targetY: (0.14 + Math.random() * 0.34) * canvas.height,
      vy: -(9 + Math.random() * 4),
      color: T.colors[Math.floor(Math.random() * T.colors.length)],
    });
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const it of items) {
      it.phase += 0.08;
      it.x += it.vx + (T.particleType === 'snow' || T.particleType === 'hearts' ? Math.sin(it.phase * 0.4) * 0.35 : 0);
      it.y += it.vy + (T.particleType === 'halloween' ? Math.sin(it.phase) * 0.6 : 0);

      if (it.y > canvas.height + 20) { it.y = -15; it.x = Math.random() * canvas.width; }
      if (it.y < -20) { it.y = canvas.height + 15; it.x = Math.random() * canvas.width; }
      if (it.x > canvas.width + 20) it.x = -15;
      if (it.x < -20) it.x = canvas.width + 15;

      ctx.globalAlpha = it.alpha;
      if (T.particleType === 'hearts') {
        drawPixelHeart(it.x, it.y, it.size, it.color);
      } else if (T.particleType === 'halloween') {
        drawPixelBat(it.x, it.y, it.size, it.phase, '#c084fc');
      } else if (T.particleType === 'chile' && it.color === '#ffffff') {
        drawPixelStar(it.x, it.y, it.size + 2, '#ffffff');
      } else {
        ctx.fillStyle = it.color;
        ctx.fillRect(it.x - it.size / 2, it.y - it.size / 2, it.size, it.size);
      }
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(r.x - 2, r.y - 6, 4, 10);
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 2, r.y + 4, 4, 6);
      if (r.y <= r.targetY) {
        spawnBurst(r.x, r.y, 32);
        rockets.splice(i, 1);
      }
    }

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
      if (T.particleType === 'hearts') {
        drawPixelHeart(s.x, s.y, s.size, s.color);
      } else {
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
      }
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  // ── 5. Chibi bailarín temático saliendo por la pantalla ──
  let dancerActive = false;

  function playChibiSeasonDance() {
    if (dancerActive) {
      if (T.rockets) launchRocket();
      else spawnBurst(canvas.width * (0.2 + Math.random() * 0.6), canvas.height * 0.35, 30);
      return;
    }
    dancerActive = true;

    const stage = document.createElement('div');
    stage.className = 'chibi-party-stage';
    stage.innerHTML = `
      <div class="chibi-party-mover">
        <div class="chibi-party-bubble">${T.bubble}</div>
        <div class="chibi-party-notes" aria-hidden="true">
          <span>${T.notes[0]}</span><span>${T.notes[1]}</span><span>${T.notes[2]}</span>
        </div>
        <div class="chibi-party-dancer">
          ${T.hat || ''}
          <img src="${chibiSrc}" alt="Chibi festivo bailando" class="chibi-party-img">
        </div>
      </div>
    `;
    document.body.appendChild(stage);

    const dancerEl = stage.querySelector('.chibi-party-dancer');
    if (dancerEl) {
      dancerEl.addEventListener('click', (e) => {
        spawnBurst(e.clientX, e.clientY, 28);
      });
    }

    if (T.rockets) {
      setTimeout(() => launchRocket(canvas.width * 0.25), 500);
      setTimeout(() => launchRocket(canvas.width * 0.75), 1100);
      setTimeout(() => launchRocket(canvas.width * 0.5), 2500);
    } else {
      setTimeout(() => spawnBurst(canvas.width * 0.3, canvas.height * 0.35, 28), 600);
      setTimeout(() => spawnBurst(canvas.width * 0.7, canvas.height * 0.3, 28), 1400);
    }

    setTimeout(() => {
      stage.remove();
      dancerActive = false;
    }, 8600);
  }

  const actionBtn = document.getElementById('seasonActionBtn');
  const closeBtn = document.getElementById('seasonCloseBtn');
  if (actionBtn) {
    actionBtn.addEventListener('click', () => {
      if (T.rockets) launchRocket();
      else spawnBurst(canvas.width * 0.5, canvas.height * 0.35, 34);
      playChibiSeasonDance();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => banner.remove());
  }

  const chibiHero = document.getElementById('chibiHero');
  if (chibiHero) {
    chibiHero.addEventListener('click', (e) => {
      spawnBurst(e.clientX, e.clientY, 26);
    });
  }

  // Saludo automático al cargar
  setTimeout(() => {
    if (T.rockets) {
      launchRocket(canvas.width * 0.3);
      setTimeout(() => launchRocket(canvas.width * 0.7), 350);
    }
    playChibiSeasonDance();
  }, 1200);

  // ── 6. Transformar Juego 3 en la tarjeta de #games según el evento ──
  const SEASON_GAMES = {
    chile: {
      badge: '🇨🇱 18 SEP',
      tag: 'Vuelo · Especial Fiestas Patrias',
      title: 'Volantín Chibi 🇨🇱',
      desc: '¡Juego especial del 18! Haz volar a Chibi Chileno entre pilares tricolores sin chocar y junta estrellas chilenas.',
      controls: '🪁 Espacio / Clic / Táctil para volar',
      mode: 'chile'
    },
    halloween: {
      badge: '🎃 HALLOWEEN',
      tag: 'Shooter · Especial Octubre',
      title: 'Chibi Cazafantasmas 🎃',
      desc: '¡Juego especial de Halloween! Defiende a Chibi Brujo lanzando magia de calabaza contra oleadas de fantasmas y murciélagos.',
      controls: '🪄 Clic / Táctil sobre enemigos',
      mode: 'halloween'
    },
    navidad: {
      badge: '🎄 NAVIDAD',
      tag: 'Runner · Especial Diciembre',
      title: 'Trineo Chibi 🎄',
      desc: '¡Juego especial de Navidad! Corre por tejados nevados, haz doble salto sobre chimeneas de hielo y junta regalos.',
      controls: '🎁 Espacio / Clic (doble salto)',
      mode: 'navidad'
    },
    anonuevo: {
      badge: '🎆 AÑO NUEVO',
      tag: 'Frenzy 30s · Especial Fiesta',
      title: 'Fiesta Piñata Chibi 🎆',
      desc: '¡Especial Año Nuevo! Tienes 30 segundos para reventar globos y piñatas doradas evitando las bombas.',
      controls: '🎉 Clic / Táctil rápido (30s)',
      mode: 'fiesta'
    },
    sanvalentin: {
      badge: '💘 SAN VALENTÍN',
      tag: 'Frenzy 30s · Especial Febrero',
      title: 'Fiesta Piñata Chibi 💘',
      desc: '¡Especial San Valentín! Revienta globos y piñatas de fiesta en 30 segundos para lograr el mayor combo.',
      controls: '💖 Clic / Táctil rápido (30s)',
      mode: 'fiesta'
    },
    aniversario: {
      badge: '🎉 ANIVERSARIO',
      tag: 'Frenzy 30s · Especial Aniversario',
      title: 'Fiesta Piñata Chibi 🎉',
      desc: '¡Especial Aniversario! Tienes 30 segundos para reventar piñatas doradas y globos con Chibi de fiesta.',
      controls: '🎉 Clic / Táctil rápido (30s)',
      mode: 'fiesta'
    },
    'aniversario-yt': {
      badge: '🎉 ANIVERSARIO',
      tag: 'Frenzy 30s · Especial YouTube',
      title: 'Fiesta Piñata Chibi 🎉',
      desc: '¡Especial Aniversario de YouTube! Tienes 30 segundos para reventar piñatas doradas y globos con Chibi de fiesta.',
      controls: '🎉 Clic / Táctil rápido (30s)',
      mode: 'fiesta'
    }
  };

  const sg = SEASON_GAMES[themeKey];
  if (sg) {
    const gImg = document.getElementById('seasonalGameImg');
    const gBadge = document.getElementById('seasonalGameBadge');
    const gTag = document.getElementById('seasonalGameTag');
    const gTitle = document.getElementById('seasonalGameTitle');
    const gDesc = document.getElementById('seasonalGameDesc');
    const gCtrl = document.getElementById('seasonalGameControls');
    const gLink = document.getElementById('seasonalGameLink');
    if (gImg) gImg.src = chibiSrc;
    if (gBadge) gBadge.textContent = sg.badge;
    if (gTag) gTag.textContent = sg.tag;
    if (gTitle) gTitle.textContent = sg.title;
    if (gDesc) gDesc.textContent = sg.desc;
    if (gCtrl) gCtrl.textContent = sg.controls;
    if (gLink) gLink.href = `chibi-dash.html?tema=${sg.mode}`;
  }
})();
