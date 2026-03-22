// Lazy Loading for Demo Iframes
(function () {
  function initLazyLoad() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const iframe = card.querySelector('.effect-card__iframe');
          const src = iframe?.dataset.src;
          if (iframe && src && !iframe.src) {
            iframe.src = src;
            const placeholder = card.querySelector('.effect-card__placeholder');
            if (placeholder) {
              iframe.addEventListener('load', () => {
                placeholder.style.display = 'none';
              }, { once: true });
            }
          }
          observer.unobserve(card);
        }
      });
    }, {
      rootMargin: '200px',
      threshold: 0
    });

    document.querySelectorAll('.effect-card').forEach(card => {
      observer.observe(card);
    });
  }

  // Fullscreen
  const overlay = document.getElementById('fullscreenOverlay');
  const overlayIframe = document.getElementById('fullscreenIframe');
  const overlayTitle = document.getElementById('fullscreenTitle');
  const overlayClose = document.getElementById('fullscreenClose');

  window.openFullscreen = function (src, title) {
    overlayIframe.src = src;
    overlayTitle.textContent = title;
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  };

  function closeFullscreen() {
    overlay.classList.remove('visible');
    overlayIframe.src = '';
    document.body.style.overflow = '';
  }

  overlayClose.addEventListener('click', closeFullscreen);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeFullscreen();
  });

  // Code Panel
  const codePanel = document.getElementById('codePanel');
  const codePanelCode = document.getElementById('codePanelCode');
  const codePanelClose = document.getElementById('codePanelClose');

  window.openCodePanel = async function (src) {
    try {
      const res = await fetch(src);
      const text = await res.text();
      codePanelCode.textContent = text;
      codePanel.classList.add('visible');
    } catch {
      codePanelCode.textContent = '// 코드를 불러올 수 없습니다.';
      codePanel.classList.add('visible');
    }
  };

  codePanelClose.addEventListener('click', () => {
    codePanel.classList.remove('visible');
  });

  // Escape key handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFullscreen();
      codePanel.classList.remove('visible');
    }
  });

  // Expose init for app.js to call after rendering
  window.initLazyLoad = initLazyLoad;
})();
