document.addEventListener('DOMContentLoaded', () => {
  const email = document.querySelector('#email');
  const password = document.querySelector('#password');
  if (!email || !password) return;
  const key = 'tennispro_remembered_emails';
  let emails = [];
  try { emails = JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) {}
  if (!Array.isArray(emails)) emails = [];
  const oldEmail = localStorage.getItem('tennispro_remembered_email');
  if (oldEmail && !emails.includes(oldEmail)) emails.push(oldEmail);
  localStorage.removeItem('tennispro_remembered_email');
  const datalist = document.createElement('datalist');
  datalist.id = 'remembered-email-list';
  emails.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    datalist.appendChild(option);
  });
  document.body.appendChild(datalist);
  email.setAttribute('list', datalist.id);
  email.setAttribute('autocomplete', 'email');
  if (!document.querySelector('#remember-me')) {
    const box = document.createElement('div');
    box.style.cssText = 'margin:10px 0;text-align:right;direction:rtl;font-size:.9rem';
    box.innerHTML = '<label style="display:inline-flex!important;align-items:center;gap:7px;width:auto!important;cursor:pointer"><input id="remember-me" type="checkbox"> مرا به خاطر بسپار</label>';
    (password.closest('label') || password.parentElement).insertAdjacentElement('afterend', box);
  }
  password.closest('form')?.addEventListener('submit', () => {
    const value = email.value.trim();
    if (document.querySelector('#remember-me')?.checked && value) {
      if (!emails.includes(value)) emails.push(value);
      localStorage.setItem(key, JSON.stringify(emails));
    }
  });
});