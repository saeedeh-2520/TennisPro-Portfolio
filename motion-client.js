// Internal 3D-render motion: scroll over the product image to rotate its view.
document.addEventListener('wheel', event => {
  const viewer = event.target.closest('#product .model');
  const render = viewer?.querySelector('img');
  if (!viewer || !render) return;
  event.preventDefault();
  const angle = (Number(viewer.dataset.angle || 0) + (event.deltaY > 0 ? 14 : -14) + 360) % 360;
  viewer.dataset.angle = angle;
  const tilt = Math.sin(angle * Math.PI / 180) * 7;
  render.style.transform = `perspective(850px) rotateY(${angle}deg) rotateX(${tilt}deg) scale(1.04)`;
  render.style.transition = 'transform 260ms cubic-bezier(.2,.8,.2,1)';
}, { passive: false });
