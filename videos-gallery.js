// ═══════════════════════════════════════════
// GALERÍA DE ANIMACIONES — Secciones + Paginación
// Categorías: Videos Largos | Shorts | Emotes
// ═══════════════════════════════════════════
(function () {
  const VIDEOS_DATA = {
    long: {
      label: 'Videos Largos',
      perPage: 4,
      isVertical: false,
      items: [
        {
          id: 'xfeZ78o4UWc',
          title: 'MmmM Milo J | Minecraft',
          tag: 'Animación · Minecraft · Historia',
          badge: 'Cap. 02 · Continuación',
          desc: 'Continuación directa de A1RE: seguimos la historia del protagonista tras perder a su novia y atravesar una depresión profunda, con nueva puesta en escena y dirección visual.',
          url: 'https://www.youtube.com/watch?v=xfeZ78o4UWc'
        },
        {
          id: 'X1Ck3ApC9uc',
          title: 'A1RE Milo J | Minecraft',
          tag: 'Animación · Minecraft · Historia',
          badge: 'Cap. 01 · Origen',
          desc: 'La historia que dio inicio a todo. Un chico que pierde a su novia y cae en una depresión profunda — el origen del universo narrativo de MmmM.',
          url: 'https://www.youtube.com/watch?v=X1Ck3ApC9uc'
        },
        {
          id: 'leP9BZ-6PJk',
          title: 'Forget | Minecraft Animation',
          tag: 'Animación · Musical · BBS Mod',
          badge: 'Video Largo',
          desc: 'Animación musical de Minecraft con atmósfera cinematográfica, cámaras dinámicas e iluminación cuidada hecha en BBS Mod.',
          url: 'https://www.youtube.com/watch?v=leP9BZ-6PJk'
        },
        {
          id: 'TshKFQo4xLQ',
          title: 'Doma — Josean Log (Extended) | Minecraft Animation',
          tag: 'Animación · Musical · Extended',
          badge: 'Versión Extendida',
          desc: 'Versión extendida animada al ritmo de Doma de Josean Log, combinando narrativa visual fluida y dirección de cámara dentro de Minecraft.',
          url: 'https://www.youtube.com/watch?v=TshKFQo4xLQ'
        },
        {
          id: 'cXd6Ar2MpZ0',
          title: 'Cactus — Nasa Histoires | Minecraft Animation',
          tag: 'Animación · Musical · Historia',
          badge: 'Video Largo',
          desc: 'Corto animado inspirado en Cactus de Nasa Histoires, explorando expresiones, iluminación y puesta en escena emocional.',
          url: 'https://www.youtube.com/watch?v=cXd6Ar2MpZ0'
        },
        {
          id: 'vEk_17ogLE0',
          title: 'Carta a mi papá — Akriila | Minecraft Animation',
          tag: 'Animación · Historia · Emotiva',
          badge: 'Video Largo',
          desc: 'Animación cargada de sentimiento y narrativa visual basada en Carta a mi papá de Akriila, animada frame a frame en Minecraft.',
          url: 'https://www.youtube.com/watch?v=vEk_17ogLE0'
        },
        {
          id: 'wjl6wx7DDfI',
          title: 'Gil — Milo J, Trueno | Minecraft Animation',
          tag: 'Animación · Musical · Acción',
          badge: 'Video Largo',
          desc: 'Animación dinámica al ritmo de Gil (Milo J & Trueno) con cortes rápidos, ritmo marcado y estilo cinematográfico en BBS Mod.',
          url: 'https://www.youtube.com/watch?v=wjl6wx7DDfI'
        }
      ]
    },
    short: {
      label: 'Shorts',
      perPage: 6,
      isVertical: true,
      items: [
        {
          id: 'DC6cmaU9EXo',
          title: 'Rompiendo el hielo Good 🔥🔥👀',
          tag: 'Short · Anime · Tendencia',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/DC6cmaU9EXo'
        },
        {
          id: 'AHIiAiD1kx8',
          title: 'Amigitos :3 (De la vida real)',
          tag: 'Short · Minecraft · Trend',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/AHIiAiD1kx8'
        },
        {
          id: 'nAw7BPAfH-4',
          title: 'No verity que te echo',
          tag: 'Short · Meme · Comedia',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/nAw7BPAfH-4'
        },
        {
          id: 'nYYwIHKB0PQ',
          title: 'Oc x Creator 👀',
          tag: 'Short · OC · Animación',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/nYYwIHKB0PQ'
        },
        {
          id: 'NxGn4hPZLsw',
          title: 'Miyabi no!!?',
          tag: 'Short · Minecraft · Sketch',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/NxGn4hPZLsw'
        },
        {
          id: 'zFRouVDAW3M',
          title: 'Pobre Redbirdy 😔',
          tag: 'Short · Minecraft · Sketch',
          badge: 'Short',
          url: 'https://www.youtube.com/shorts/zFRouVDAW3M'
        }
      ]
    },
    emote: {
      label: 'Emotes',
      perPage: 6,
      isVertical: true,
      items: [
        {
          id: 'ex06Pwx43S4',
          title: 'Solo quiero el token, nada más 🥀',
          tag: 'Emote · Dance · Animación',
          badge: 'Emote',
          url: 'https://www.youtube.com/shorts/ex06Pwx43S4'
        }
      ]
    }
  };

  const tabsEl = document.getElementById('workTabs');
  const gridEl = document.getElementById('workGrid');
  const paginationEl = document.getElementById('workPagination');
  if (!tabsEl || !gridEl || !paginationEl) return;

  let activeCat = 'long';
  let currentPage = 1;

  function updateTabCounts() {
    tabsEl.querySelectorAll('.work-tab').forEach((btn) => {
      const cat = btn.dataset.cat;
      const countEl = btn.querySelector('.work-tab-count');
      if (countEl && VIDEOS_DATA[cat]) {
        countEl.textContent = VIDEOS_DATA[cat].items.length;
      }
      const isActive = cat === activeCat;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function createCard(item, isVertical) {
    const card = document.createElement('article');
    card.className = 'work-card tilt-card work-card-enter' + (isVertical ? ' work-card-vertical' : '');

    const thumbUrl = isVertical
      ? `https://i.ytimg.com/vi/${item.id}/oar2.jpg`
      : `https://img.youtube.com/vi/${item.id}/maxresdefault.jpg`;
    const fallbackUrl = `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`;

    card.innerHTML = `
      <a class="work-thumb yt-thumb${isVertical ? ' yt-thumb-vertical' : ''}" href="${item.url}" data-yt-id="${item.id}" data-yt-title="${item.title.replace(/"/g, '&quot;')}" data-yt-short="${isVertical ? '1' : '0'}" aria-label="Reproducir ${item.title.replace(/"/g, '&quot;')}">
        <img src="${thumbUrl}" alt="${item.title.replace(/"/g, '&quot;')}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackUrl}'">
        <span class="work-ep-badge">${item.badge}</span>
        <div class="yt-play-btn">
          <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74 0 13.05 0 24 0 24s0 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C68 34.95 68 24 68 24s0-10.95-1.48-16.26z" fill="#FF0000"/>
            <path d="M45 24 27 14v20" fill="#fff"/>
          </svg>
        </div>
        <div class="yt-badge">
          <svg viewBox="0 0 90 20" xmlns="http://www.w3.org/2000/svg" width="56" height="13">
            <path d="M27.9727 3.12324C27.6435 1.89323 26.6768 0.926623 25.4468 0.597366C23.2197 2.24288e-07 14.285 0 14.285 0C14.285 0 5.35042 2.24288e-07 3.12323 0.597366C1.89323 0.926623 0.926623 1.89323 0.597366 3.12324C2.24288e-07 5.35042 0 10 0 10C0 10 2.24288e-07 14.6496 0.597366 16.8768C0.926623 18.1068 1.89323 19.0734 3.12323 19.4026C5.35042 20 14.285 20 14.285 20C14.285 20 23.2197 20 25.4468 19.4026C26.6768 19.0734 27.6435 18.1068 27.9727 16.8768C28.5701 14.6496 28.5701 10 28.5701 10C28.5701 10 28.5677 5.35042 27.9727 3.12324Z" fill="#FF0000"/>
            <path d="M11.4253 14.2854L18.8477 10.0004L11.4253 5.71533V14.2854Z" fill="white"/>
            <text x="32" y="14" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="white">${isVertical ? 'Shorts' : 'YouTube'}</text>
          </svg>
        </div>
      </a>
      <div class="work-info">
        <div class="work-tag">${item.tag}</div>
        <h3 class="work-title">${item.title}</h3>
        ${item.desc ? `<p class="work-desc">${item.desc}</p>` : ''}
        <div class="work-actions">
          <button type="button" class="work-link work-watch-btn" data-yt-id="${item.id}" data-yt-title="${item.title.replace(/"/g, '&quot;')}" data-yt-short="${isVertical ? '1' : '0'}">▶ Ver aquí</button>
          <a href="${item.url}" class="work-link work-link-muted" target="_blank" rel="noopener noreferrer">YouTube →</a>
        </div>
      </div>
    `;
    return card;
  }

  function renderPagination(totalItems, perPage) {
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      paginationEl.style.display = 'none';
      return;
    }

    paginationEl.style.display = 'flex';
    paginationEl.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'work-page-btn';
    prevBtn.textContent = '← Anterior';
    prevBtn.disabled = currentPage <= 1;
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        render(true);
      }
    });
    paginationEl.appendChild(prevBtn);

    const numsWrap = document.createElement('div');
    numsWrap.className = 'work-page-nums';
    for (let i = 1; i <= totalPages; i++) {
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'work-page-num' + (i === currentPage ? ' active' : '');
      pBtn.textContent = String(i);
      pBtn.addEventListener('click', () => {
        if (currentPage !== i) {
          currentPage = i;
          render(true);
        }
      });
      numsWrap.appendChild(pBtn);
    }
    paginationEl.appendChild(numsWrap);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'work-page-btn';
    nextBtn.textContent = 'Siguiente →';
    nextBtn.disabled = currentPage >= totalPages;
    nextBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        render(true);
      }
    });
    paginationEl.appendChild(nextBtn);
  }

  function render(scrollToSection = false) {
    const cat = VIDEOS_DATA[activeCat];
    if (!cat) return;

    updateTabCounts();

    const start = (currentPage - 1) * cat.perPage;
    const pageItems = cat.items.slice(start, start + cat.perPage);

    gridEl.classList.toggle('work-grid-vertical', cat.isVertical);
    gridEl.innerHTML = '';

    pageItems.forEach((item, idx) => {
      const card = createCard(item, cat.isVertical);
      card.style.animationDelay = `${idx * 60}ms`;
      gridEl.appendChild(card);
    });

    // Si es la sección Emotes y hay pocos, añadir una tarjeta de encargo/próximamente
    if (activeCat === 'emote' && pageItems.length < 3) {
      const ctaCard = document.createElement('article');
      ctaCard.className = 'work-card work-card-vertical work-card-cta work-card-enter';
      ctaCard.style.animationDelay = `${pageItems.length * 60}ms`;
      ctaCard.innerHTML = `
        <div class="work-cta-inner">
          <span class="work-tag">Emotes R6 &amp; R15</span>
          <h3 class="work-title">¿Quieres tu propio Emote?</h3>
          <p class="work-desc">Loops y animaciones cortas de 3 a 8 segundos desde $10 USD. Más muestras próximamente.</p>
          <a href="#commissions" class="btn btn-primary btn-sm btn-shine">Ver precios →</a>
        </div>
      `;
      gridEl.appendChild(ctaCard);
    }

    renderPagination(cat.items.length, cat.perPage);

    // Notificar a script.js para reconectar modal, tilt y cursor en las tarjetas nuevas
    document.dispatchEvent(new CustomEvent('workgalleryrendered'));

    if (scrollToSection) {
      const sec = document.getElementById('work');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  tabsEl.querySelectorAll('.work-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      if (cat && cat !== activeCat) {
        activeCat = cat;
        currentPage = 1;
        render(false);
      }
    });
  });

  render(false);
})();
