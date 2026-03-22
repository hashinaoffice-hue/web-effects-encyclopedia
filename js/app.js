// Main App - Renders categories and effect cards from effects.json
(function () {
  const CATEGORY_ICONS = {
    'css-transitions': '✨',
    'hover-effects': '👆',
    'scroll-effects': '📜',
    'text-effects': '🔤',
    'background-effects': '🎨',
    '3d-effects': '🧊',
    'cursor-effects': '🖱️',
    'loading-progress': '⏳',
    'card-effects': '🃏',
    'navigation-layout': '🧭',
    'image-effects': '🖼️',
    'svg-animations': '〰️',
    'canvas-effects': '🎆',
    'interaction-gesture': '🤏',
    'page-transitions': '📄',
    'applied-effects': '🚀'
  };

  function createEffectCard(effect) {
    const tags = (effect.tags || []).map(t =>
      `<span class="tag tag--${t}">${t.toUpperCase()}</span>`
    ).join('');

    return `
      <div class="effect-card"
           data-tags="${(effect.tags || []).join(',')}"
           data-name-ko="${effect.nameKo}"
           data-name-en="${effect.nameEn}"
           data-desc="${effect.descriptionKo || effect.description}">
        <div class="effect-card__demo">
          <iframe class="effect-card__iframe"
                  data-src="${effect.demo}"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin"
                  title="${effect.nameKo}"></iframe>
          <div class="effect-card__placeholder">로딩 중...</div>
          <div class="effect-card__actions">
            <button class="effect-card__action-btn"
                    onclick="openFullscreen('${effect.demo}', '${effect.nameKo}')"
                    title="전체 화면">⛶</button>
            <button class="effect-card__action-btn"
                    onclick="openCodePanel('${effect.demo}')"
                    title="코드 보기">{ }</button>
          </div>
        </div>
        <div class="effect-card__info">
          <div class="effect-card__name">
            ${effect.nameKo}
            <span class="effect-card__name-en">${effect.nameEn}</span>
          </div>
          <div class="effect-card__desc">${effect.descriptionKo || effect.description}</div>
          <div class="effect-card__tags">${tags}</div>
        </div>
      </div>
    `;
  }

  function createCategorySection(category) {
    const icon = CATEGORY_ICONS[category.id] || '✦';
    const cards = category.effects.map(createEffectCard).join('');

    return `
      <section class="category" id="${category.id}">
        <div class="category__header">
          <span class="category__icon">${icon}</span>
          <h2 class="category__title">
            ${category.nameKo}
            <span class="category__title-en">${category.nameEn}</span>
          </h2>
          <span class="category__count">${category.effects.length}개</span>
        </div>
        <div class="effects-grid">
          ${cards}
        </div>
      </section>
    `;
  }

  function createSidebarNav(categories) {
    return categories.map(cat => {
      const icon = CATEGORY_ICONS[cat.id] || '✦';
      return `
        <div class="sidebar__nav-item" data-category="${cat.id}">
          <span class="sidebar__nav-icon">${icon}</span>
          <span class="sidebar__nav-label">${cat.nameKo}</span>
          <span class="sidebar__nav-count">${cat.effects.length}</span>
        </div>
      `;
    }).join('');
  }

  async function loadData() {
    // 1) Try inline data (works with file:// protocol)
    if (window.EFFECTS_DATA) return window.EFFECTS_DATA;
    // 2) Fallback to fetch (works with web server)
    const res = await fetch('data/effects.json');
    return res.json();
  }

  async function init() {
    try {
      const data = await loadData();

      // Render sidebar
      document.getElementById('sidebarNav').innerHTML = createSidebarNav(data.categories);

      // Render content
      document.getElementById('content').innerHTML = data.categories.map(createCategorySection).join('');

      // Update stats
      const totalEffects = data.categories.reduce((sum, cat) => sum + cat.effects.length, 0);
      document.getElementById('totalEffects').textContent = totalEffects;
      document.getElementById('totalCategories').textContent = data.categories.length;

      // Init lazy loading after DOM is ready
      if (window.initLazyLoad) window.initLazyLoad();
    } catch (err) {
      console.error('Failed to load effects data:', err);
      document.getElementById('content').innerHTML = `
        <div class="no-results">
          <div class="no-results__icon">⚠️</div>
          <div class="no-results__text">데이터를 불러올 수 없습니다.</div>
        </div>
      `;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
