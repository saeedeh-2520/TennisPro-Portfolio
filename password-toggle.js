document.addEventListener('DOMContentLoaded', function () {
  const input = document.querySelector('#password');
  if (!input) return;
  const label = input.closest('label');
  if (!label) return;
  label.style.position = 'relative';
  input.style.paddingInlineStart = '46px';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'نمایش رمز عبور');
  toggle.textContent = '👁';
  toggle.style.cssText = 'position:absolute;inset-inline-start:10px;bottom:9px;border:0;background:transparent;cursor:pointer;font-size:19px;line-height:1;padding:4px;';
  toggle.addEventListener('click', function () {
    const visible = input.type === 'text';
    input.type = visible ? 'password' : 'text';
    toggle.textContent = visible ? '👁' : '🙈';
    toggle.setAttribute('aria-label', visible ? 'نمایش رمز عبور' : 'پنهان‌کردن رمز عبور');
    input.focus();
  });
  label.appendChild(toggle);
});