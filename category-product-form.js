const initCategoryProductForm = () => {
  const addButton = document.querySelector('#products .title-row .primary.lime');
  const category = document.body.dataset.category;
  if (!addButton || !category) return;
  document.body.insertAdjacentHTML('beforeend', `<div class="product-modal" hidden><div class="product-modal__backdrop"></div><form class="product-modal__card" id="new-product-form"><button type="button" class="modal-close" aria-label="بستن">×</button><p class="eyebrow">NEW PRODUCT</p><h2>افزودن محصول جدید</h2><p class="sub">محصول در دسته «${category}» ثبت و برای تأیید مدیرکل ارسال می‌شود.</p><label>نام محصول<input name="name" required minlength="3" placeholder="مثلاً: توپ تنیس حرفه‌ای بسته ۳ عددی"></label><label>برند<input name="brand" required placeholder="مثلاً: Wilson"></label><div class="form-pair"><label>قیمت (تومان)<input name="price" type="number" min="1" required placeholder="890000"></label><label>موجودی اولیه<input name="stock" type="number" min="0" required placeholder="20"></label></div><label>توضیحات کوتاه<textarea name="description" placeholder="ویژگی اصلی محصول را بنویسید."></textarea></label><label>تصویر محصول<input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label><p class="form-error" aria-live="polite"></p><button class="primary lime" type="submit">ثبت و ارسال برای تأیید</button></form></div>`);
  const modal = document.querySelector('.product-modal'), form = modal.querySelector('form'), close = () => { modal.hidden = true; };
  addButton.removeAttribute('data-msg');
  addButton.addEventListener('click', () => { form.reset(); modal.hidden = false; form.elements.name.focus(); });
  modal.querySelector('.product-modal__backdrop').addEventListener('click', close);
  modal.querySelector('.modal-close').addEventListener('click', close);
  form.addEventListener('submit', async event => {
    event.preventDefault(); const error = form.querySelector('.form-error'); error.textContent = '';
    const session = JSON.parse(localStorage.getItem('tennispro_session') || 'null');
    try {
      const response = await fetch('/api/admin/products', {method:'POST', headers:{'Content-Type':'application/json', Authorization:`Bearer ${session?.token || ''}`}, body:JSON.stringify({...Object.fromEntries(new FormData(form)),category})});
      const result = await response.json(); if (!response.ok) throw new Error(result.error || 'ثبت محصول انجام نشد.');
      const image=form.elements.image?.files?.[0]; if(image && result.product_id){const reader=await new Promise((resolve,reject)=>{const fr=new FileReader(); fr.onload=()=>resolve(fr.result); fr.onerror=reject; fr.readAsDataURL(image)}); const upload=await fetch('/api/admin/upload-render',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(session?.token||'')},body:JSON.stringify({product_id:result.product_id,image_base64:reader})}); if(!upload.ok) throw new Error('Image upload failed')} close(); location.hash = 'products'; location.reload();
    } catch (failure) { error.textContent = failure.message; }
  });
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCategoryProductForm); else initCategoryProductForm();
