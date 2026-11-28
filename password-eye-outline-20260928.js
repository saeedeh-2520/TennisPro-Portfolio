function installPasswordEye() {
  const input = document.querySelector('#password');
  if (!input) return;
  const label = input.closest('label');
  if (!label) return;
  label.querySelectorAll('[data-password-toggle]').forEach(function (node) { node.remove(); });
  label.style.position = 'relative';
  input.style.paddingInlineStart = '46px';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.dataset.passwordToggle = 'outline';
  toggle.setAttribute('aria-label', 'نمایش رمز عبور');
  toggle.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>';
  toggle.style.cssText = 'position:absolute;inset-inline-start:10px;bottom:9px;border:0;background:transparent;cursor:pointer;color:#101820;line-height:1;padding:4px;display:flex;align-items:center;';
  toggle.addEventListener('click', function () {
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    toggle.setAttribute('aria-label', hidden ? 'پنهان‌کردن رمز عبور' : 'نمایش رمز عبور');
    input.focus();
  });
  label.appendChild(toggle);
}
if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", installPasswordEye); } else { installPasswordEye(); }
