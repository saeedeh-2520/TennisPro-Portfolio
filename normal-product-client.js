function useNormalProductImage() {
  const model = document.querySelector('#product .model');
  if (!model) return;
  const label = model.querySelector('.label');
  const note = model.querySelector('.local-render');
  const name = document.querySelector('#product h1')?.textContent.trim();
  const image = model.querySelector('img');
  if (label) label.textContent = 'تصویر محصول';
  if (note) note.textContent = 'تصویر اختصاصی محصول';
  if (name && image && typeof productPhoto === 'function' && productSpritePositions[name]) image.outerHTML = productPhoto(name, 'detail-product-photo');
  model.dataset.angle = '0';
}
document.addEventListener('DOMContentLoaded', () => {
  useNormalProductImage();
  document.addEventListener('click', event => {
    if (event.target.closest('#shop .product [data-go="product"]')) setTimeout(useNormalProductImage, 400);
  });
});
