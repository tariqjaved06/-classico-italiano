document.addEventListener('DOMContentLoaded', () => {
  // --- Gallery Tabs Filtering ---
  const tabs = document.querySelectorAll('.gallery-tab');
  const items = document.querySelectorAll('.gallery-item');

  function filterGallery(category) {
    // Update tab active styles
    tabs.forEach(t => {
      const isCurrent = t.id === `tab-${category}`;
      if (isCurrent) {
        t.classList.remove('border-transparent', 'text-espresso/60');
        t.classList.add('border-tomato', 'text-tomato');
      } else {
        t.classList.remove('border-tomato', 'text-tomato');
        t.classList.add('border-transparent', 'text-espresso/60');
      }
    });

    // Toggle items visibility
    items.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.id.replace('tab-', '');
      filterGallery(category);
    });
  });

  // --- Lightbox Functionality ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(imgSrc, imgAlt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = imgSrc;
    lightboxImg.alt = imgAlt || 'Gallery Photo';
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightboxImg.src = '';
    document.body.classList.remove('overflow-hidden');
  }

  // Attach click listener to gallery items
  // Since items can be filtered/hidden, we delegate to document or listen directly
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('gallery-img')) {
      openLightbox(e.target.src, e.target.alt);
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  // --- Hash Routing for Locations tab ---
  function handleHash() {
    if (window.location.hash === '#gallery') {
      filterGallery('locations');
    }
  }

  // Run on initial load and hash change
  handleHash();
  window.addEventListener('hashchange', handleHash);
});
