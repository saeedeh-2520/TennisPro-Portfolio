document.addEventListener('click',function(e){var back=e.target.closest('[data-go="shop"]');if(back){var sh=document.querySelector('#shop'),pr=document.querySelector('#product');if(pr){pr.classList.remove('active');pr.style.display='none';}if(sh){sh.classList.add('active');sh.style.display='block';}return;}var b=e.target.closest('#shop .product [data-go="product"]');if(!b)return;var c=b.closest('.product');if(!c)return;var n=(c.querySelector('h3')||{}).textContent||'';var im=c.querySelector('img');var sh=document.querySelector('#shop'),pr=document.querySelector('#product');if(sh){sh.classList.remove('active');sh.style.display='none';}if(pr){pr.classList.add('active');pr.style.display='block';var d=pr.querySelector('.detail');if(d)d.innerHTML='<div class="model"><div class="label">Product image</div><img src="'+(im?im.src:'')+'" alt="'+n+'"><h1>'+n+'</h1><p>Product details</p></div>';location.hash='product';}},false);

// guest-checkout-message-on-live-button-20261011
(() => {
  const hasRealLogin = () => {
    try {
      const session = JSON.parse(localStorage.getItem("tennispro_session") || "null");
      const user = session && (session.user || session);
      return Boolean(user && (user.email || user.id || user.username || user.name));
    } catch (_) {
      return false;
    }
  };

  document.addEventListener("click", event => {
    const checkoutButton = event.target.closest('[data-go="checkout"]');
    if (!checkoutButton || hasRealLogin()) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    alert("برای ادامه و پرداخت، لطفاً وارد حساب کاربری شوید یا حساب جدید بسازید.");
  }, true);
})();

