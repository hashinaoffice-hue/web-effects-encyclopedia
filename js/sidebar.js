// Sidebar Navigation
(function () {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  // Mobile toggle
  function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
    hamburger.classList.toggle('active');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.classList.remove('active');
  }

  hamburger.addEventListener('click', toggleSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Scroll spy - highlight active category
  const navItems = () => document.querySelectorAll('.sidebar__nav-item');

  function updateActiveNav() {
    const categories = document.querySelectorAll('.category');
    const scrollY = window.scrollY + 150;

    let activeId = null;
    categories.forEach(cat => {
      if (cat.offsetTop <= scrollY) {
        activeId = cat.id;
      }
    });

    navItems().forEach(item => {
      item.classList.toggle('active', item.dataset.category === activeId);
    });
  }

  // Nav click handler
  document.getElementById('sidebarNav').addEventListener('click', (e) => {
    const item = e.target.closest('.sidebar__nav-item');
    if (!item) return;

    const target = document.getElementById(item.dataset.category);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeSidebar();
    }
  });

  // Back to top
  const backToTop = document.getElementById('backToTop');
  function updateBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Throttled scroll handler
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateActiveNav();
        updateBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });
})();
