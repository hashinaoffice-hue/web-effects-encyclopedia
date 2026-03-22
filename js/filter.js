// Search and Filter
(function () {
  const searchInput = document.getElementById('searchInput');
  const filterTags = document.querySelectorAll('.filter-tag');
  const noResults = document.getElementById('noResults');
  const content = document.getElementById('content');

  let activeFilter = 'all';
  let searchQuery = '';

  function normalize(str) {
    return str.toLowerCase().replace(/\s+/g, '');
  }

  function applyFilters() {
    const cards = document.querySelectorAll('.effect-card');
    const categories = document.querySelectorAll('.category');
    let totalVisible = 0;

    cards.forEach(card => {
      const tags = card.dataset.tags || '';
      const nameKo = card.dataset.nameKo || '';
      const nameEn = card.dataset.nameEn || '';
      const desc = card.dataset.desc || '';

      // Tag filter
      const tagMatch = activeFilter === 'all' || tags.includes(activeFilter);

      // Search filter
      const query = normalize(searchQuery);
      const searchMatch = !query ||
        normalize(nameKo).includes(query) ||
        normalize(nameEn).includes(query) ||
        normalize(desc).includes(query) ||
        normalize(tags).includes(query);

      const visible = tagMatch && searchMatch;
      card.style.display = visible ? '' : 'none';
      if (visible) totalVisible++;
    });

    // Hide empty categories
    categories.forEach(cat => {
      const visibleCards = cat.querySelectorAll('.effect-card:not([style*="display: none"])');
      cat.style.display = visibleCards.length > 0 ? '' : 'none';
    });

    // Show/hide no results
    noResults.style.display = totalVisible === 0 ? '' : 'none';
    content.style.display = totalVisible === 0 ? 'none' : '';
  }

  // Search input
  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value;
      applyFilters();
    }, 200);
  });

  // Filter tag clicks
  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      activeFilter = tag.dataset.filter;
      applyFilters();
    });
  });

  // Set default active
  document.querySelector('.filter-tag[data-filter="all"]').classList.add('active');
})();
