(() => {
  const variants = [
    { match: 'Pure Aero 98', photo: 'real-racket-1-hq.png', model: 'models/racket-3d-studio-natural.glb?v=20261017-studio-natural' },
    { match: 'Blade 98 V9', photo: 'real-racket-3-hq.png', model: 'models/racket-3d-blade-variant.glb?v=20261017-blade' },
    { match: 'Pure Drive 98', photo: 'real-racket-2-hq.png', model: 'models/racket-3d-pure-drive-variant.glb?v=20261017-pure-drive' },
  ];
  const initialOrbit = '-4deg 78deg 140%';
  const initialTarget = '0m -0.165m 0m';

  const style = document.createElement('style');
  style.textContent = `
    #product .model.is-racket-3d { background: radial-gradient(circle at 42% 28%, #fff 0%, #f5f8fb 48%, #e8eef4 100%); }
    #product .model.is-racket-3d .real-racket-photo { width:100%; height:100%; padding:22px; object-fit:contain; }
    #product .model.is-racket-3d model-viewer { display:none; width:100%; height:100%; min-height:420px; }
    #product .model.is-racket-3d.is-3d-view .real-racket-photo { display:none; }
    #product .model.is-racket-3d.is-3d-view model-viewer { display:block; }
    #product .model.is-racket-3d .viewer-toggle, #product .model.is-racket-3d .reset-racket-view { position:absolute; bottom:15px; z-index:1; border:1px solid #b8c8d8; border-radius:7px; padding:8px 10px; background:#fff; color:#10263a; font:inherit; font-size:11px; font-weight:800; cursor:pointer; }
    #product .model.is-racket-3d .viewer-toggle { right:15px; background:#d9ff35; border-color:#a9c61c; }
    #product .model.is-racket-3d .reset-racket-view { left:15px; display:none; }
    #product .model.is-racket-3d.is-3d-view .reset-racket-view { display:block; }
    @media (max-width:700px) {
      #product .model.is-racket-3d { height:min(94vw, 430px); min-height:330px; }
      #product .model.is-racket-3d model-viewer { min-height:330px; }
      #product .model.is-racket-3d .real-racket-photo { padding:14px 28px; }
      #product .model.is-racket-3d .viewer-toggle, #product .model.is-racket-3d .reset-racket-view { bottom:10px; padding:7px 9px; font-size:10px; }
      #product .model.is-racket-3d .local-render { bottom:10px; left:10px; font-size:10px; }
    }
  `;
  document.head.appendChild(style);

  function enhanceRacketDetail() {
    const detail = document.querySelector('#product .detail');
    const name = detail?.querySelector('h1')?.textContent?.trim() || '';
    const panel = detail?.querySelector('.model');
    const variant = variants.find(item => name.includes(item.match));
    if (!panel || !variant || panel.dataset.racket3d === 'ready') return;

    panel.dataset.racket3d = 'ready';
    panel.classList.add('is-racket-3d');
    panel.innerHTML = `
      <span class="label">عکس واقعی محصول</span>
      <img class="real-racket-photo" src="${variant.photo}" alt="عکس واقعی ${name}">
      <model-viewer src="${variant.model}" alt="مدل سه‌بعدی ${name}" camera-controls touch-action="pan-y" environment-image="neutral" shadow-intensity="0.55" shadow-softness="1" exposure="1.05" tone-mapping="commerce" camera-target="${initialTarget}" camera-orbit="${initialOrbit}" field-of-view="35deg" min-camera-orbit="auto auto 132%" max-camera-orbit="auto auto 180%"></model-viewer>
      <button class="viewer-toggle" type="button">نمای سه‌بعدی</button>
      <button class="reset-racket-view" type="button">بازگردانی نما</button>
      <span class="local-render">برای مشاهدهٔ مدل تعاملی، «نمای سه‌بعدی» را بزنید</span>`;

    const viewer = panel.querySelector('model-viewer');
    panel.querySelector('.reset-racket-view').addEventListener('click', () => {
      viewer.cameraTarget = initialTarget;
      viewer.cameraOrbit = initialOrbit;
      viewer.fieldOfView = '35deg';
      viewer.jumpCameraToGoal();
    });
    panel.querySelector('.viewer-toggle').addEventListener('click', event => {
      const is3d = panel.classList.toggle('is-3d-view');
      event.currentTarget.textContent = is3d ? 'عکس واقعی' : 'نمای سه‌بعدی';
      panel.querySelector('.label').textContent = is3d ? 'نمای سه‌بعدی آزمایشی' : 'عکس واقعی محصول';
      panel.querySelector('.local-render').textContent = is3d ? 'برای چرخش، روی راکت کلیک و بکشید' : 'برای مشاهدهٔ مدل تعاملی، «نمای سه‌بعدی» را بزنید';
      if (is3d) viewer.jumpCameraToGoal();
    });
  }

  document.addEventListener('DOMContentLoaded', enhanceRacketDetail);
  document.addEventListener('click', () => setTimeout(enhanceRacketDetail, 80), true);
  new MutationObserver(enhanceRacketDetail).observe(document.body, { childList: true, subtree: true });
})();
