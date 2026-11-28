// Keep storefront cards aligned with the real photos used by the detail viewer.
(() => {
  const photos = {
    'Pure Aero 98': 'real-racket-1-hq.png',
    'Blade 98 V9': 'real-racket-3-hq.png',
    'Pure Drive 98': 'real-racket-2-hq.png'
  };

  function applyRealPhotos() {
    document.querySelectorAll('#shop .product').forEach(card => {
      const name = card.querySelector('h3')?.textContent?.trim() || '';
      const key = Object.keys(photos).find(item => name.includes(item));
      const image = card.querySelector('img');
      if (!key || !image) return;
      const source = photos[key];
      if (image.dataset.realProductPhoto !== source) {
        image.src = source;
        image.removeAttribute('srcset');
        image.dataset.realProductPhoto = source;
      }
      image.alt = `عکس واقعی ${name}`;
      image.style.objectFit = 'contain';
      image.style.backgroundColor = '#fff';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyRealPhotos();
    const shop = document.querySelector('#shop');
    if (shop) new MutationObserver(applyRealPhotos).observe(shop, { childList: true, subtree: true });
    [150, 500, 1200].forEach(delay => setTimeout(applyRealPhotos, delay));
  });
})();
