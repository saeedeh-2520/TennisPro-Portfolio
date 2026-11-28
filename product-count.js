document.addEventListener('DOMContentLoaded', () => {
  const update = () => {
    const shop = document.querySelector('#shop');
    if (!shop) return;
    const label = Array.from(shop.querySelectorAll('*')).find((element) => element.children.length === 0 && /[۰-۹0-9]+\s*محصول موجود/.test(element.textContent || ''));
    if (label) label.textContent = '۳۸ محصول موجود';
  };
  update();
  setTimeout(update, 500);
  setTimeout(update, 1500);
});
