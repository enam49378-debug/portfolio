// ═══════════════════════════════════════════
// STATS EN VIVO — lee stats.json (actualizado por GitHub Actions)
// y calcula automáticamente el tiempo creando desde 2023-09-24
// ═══════════════════════════════════════════
(function () {
  const yearsEl = document.getElementById('statYears');
  const yearsSubEl = document.getElementById('statYearsSub');
  const animsEl = document.getElementById('statAnimations');
  const animsSubEl = document.getElementById('statAnimationsSub');
  const viewsEl = document.getElementById('statViews');
  const viewsSubEl = document.getElementById('statViewsSub');
  const platformsEl = document.getElementById('statsPlatforms');
  const updatedEl = document.getElementById('statsUpdated');
  const heroStatsInline = document.getElementById('heroStatsInline');

  if (!yearsEl || !animsEl || !viewsEl) return;

  function formatCompact(n) {
    if (!Number.isFinite(n) || n <= 0) return '0';
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1_000) return (n / 1_000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return String(n);
  }

  function animateValue(el, target, formatter, duration = 1100) {
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatter(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = formatter(target);
    }
    requestAnimationFrame(tick);
  }

  function calcYearsSince(dateStr) {
    const start = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const diffMs = Math.max(0, now - start);
    const totalMonths = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.4375));
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    return { years, months };
  }

  function renderPlatforms(data) {
    if (!platformsEl || !data.platforms) return;
    const order = ['youtube', 'tiktok', 'instagram', 'x'];
    platformsEl.innerHTML = '';

    order.forEach((key) => {
      const p = data.platforms[key];
      if (!p) return;

      const a = document.createElement('a');
      a.className = 'platform-stat-pill';
      a.href = p.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const metrics = [];
      if (p.videos > 0) metrics.push(`${p.videos} videos`);
      if (p.views > 0) metrics.push(`${formatCompact(p.views)} vistas`);
      if (p.followers > 0) metrics.push(`${formatCompact(p.followers)} ${key === 'youtube' ? 'subs' : 'seg.'}`);

      const metricsText = metrics.length ? metrics.join(' · ') : p.handle;
      const syncBadge = p.autoSynced
        ? '<span class="platform-live-dot" title="Sincronizado automáticamente"></span>'
        : '';

      a.innerHTML = `
        <div class="platform-pill-top">
          <span class="platform-pill-name">${p.label} ${syncBadge}</span>
          <span class="platform-pill-handle">${p.handle} ↗</span>
        </div>
        <div class="platform-pill-metrics">${metricsText}</div>
      `;
      platformsEl.appendChild(a);
    });
  }

  function applyStats(data) {
    const earliest = (data.startDates && data.startDates.earliest) || '2023-09-24';
    const ytStart = (data.startDates && data.startDates.youtube) || '2024-01-24';
    const tkDiff = calcYearsSince(earliest);
    const ytDiff = calcYearsSince(ytStart);

    const yearsDisplay = tkDiff.years + (tkDiff.months >= 3 ? '+' : '');
    const totalAnims = (data.totals && data.totals.animations) || 148;
    const totalViews = (data.totals && data.totals.views) || 100000;

    if (yearsSubEl) {
      yearsSubEl.textContent = `TikTok desde sep 2023 · YouTube (${ytDiff.years}+ años) desde ene 2024`;
    }
    if (animsSubEl && data.platforms) {
      const ytV = data.platforms.youtube?.videos || 0;
      const tkV = data.platforms.tiktok?.videos || 0;
      animsSubEl.textContent = `${ytV} en YouTube · ${tkV}+ en TikTok`;
    }
    if (viewsSubEl && data.platforms) {
      const ytViews = data.platforms.youtube?.views || 0;
      viewsSubEl.textContent = `${formatCompact(ytViews)} en YouTube + TikTok`;
    }

    if (heroStatsInline) {
      heroStatsInline.textContent = `Más de ${totalAnims} animaciones y ${formatCompact(totalViews)}+ vistas acumuladas entre YouTube, TikTok, Instagram y X.`;
    }

    // Animar contadores cuando entren en pantalla
    const statsWrap = yearsEl.closest('.about-stats');
    const runAnim = () => {
      yearsEl.textContent = yearsDisplay;
      animateValue(animsEl, totalAnims, (v) => v + '+');
      animateValue(viewsEl, totalViews, (v) => formatCompact(v) + '+');
    };

    if (statsWrap && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, o) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnim();
          o.disconnect();
        }
      }, { threshold: 0.25 });
      obs.observe(statsWrap);
    } else {
      runAnim();
    }

    renderPlatforms(data);

    if (updatedEl && data.updatedAt) {
      const d = new Date(data.updatedAt);
      if (!isNaN(d)) {
        const formatted = d.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
        updatedEl.textContent = `Datos sincronizados automáticamente · Última actualización: ${formatted}`;
      }
    }
  }

  fetch('stats.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(applyStats)
    .catch(() => {
      // Fallback silencioso si se abre como file:// local sin servidor
      const tkDiff = calcYearsSince('2023-09-24');
      yearsEl.textContent = tkDiff.years + (tkDiff.months >= 3 ? '+' : '');
    });
})();
