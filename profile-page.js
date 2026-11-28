document.addEventListener('DOMContentLoaded',()=>{
  const session=()=>{try{return JSON.parse(localStorage.getItem('tennispro_session')||'null')}catch(_){return null}};
  if(document.getElementById('profile'))return;
  const page=document.createElement('section');
  page.id='profile'; page.className='view';
  page.innerHTML='<div class="page detail"><p class="eyebrow">ACCOUNT</p><h1>حساب کاربری</h1><div class="card"><h2 id="profile-name"></h2><p id="profile-email"></p><p>اطلاعات این صفحه مربوط به حساب واردشده است.</p><button class="outline" data-go="shop">مشاهده فروشگاه</button></div></div>';
  (document.querySelector('main')||document.body).append(page);
  const render=()=>{const s=session();const n=page.querySelector('#profile-name');const e=page.querySelector('#profile-email');if(s&&s.user){n.textContent=s.user.name||'کاربر TennisPro';e.textContent=s.user.email||'';}else{n.textContent='ابتدا وارد شوید';e.textContent='';}};
  render(); window.addEventListener('hashchange',render);
  document.addEventListener('click',event=>{const button=event.target.closest('.top .outline[data-go="profile"]');if(button){const s=session();if(!s||!s.user){event.preventDefault();location.href='login.html';}else{setTimeout(render,0);}}});
});
