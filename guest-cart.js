(() => {
  const itemName = () => [...document.querySelectorAll('h1')].map(x => x.textContent.trim()).find(Boolean);
  const cartKey = () => { try { const s=JSON.parse(localStorage.getItem('tennispro_session')||'{}'); return 'tennispro_cart_'+encodeURIComponent(String(s?.user?.email||'guest')); } catch (_) { return 'tennispro_cart_guest'; } };
  const show = (message) => { let n=document.querySelector('#guest-cart-note'); if(!n){ n=document.createElement('div'); n.id='guest-cart-note'; n.style.cssText='margin-top:10px;color:#16733d;font-size:13px'; } n.textContent=message; return n; };
  async function add(button) {
    const name=itemName(); if(!name) return;
    button.disabled=true; button.textContent='در حال افزودن…';
    try {
      const r=await fetch('/api/products'); const body=await r.json(); const products=Array.isArray(body)?body:(body.products||body.items||[]);
      const product=products.find(p=>String(p.name||p.title||'').trim()===name);
      if(!product) throw new Error('محصول پیدا نشد');
      const id=product.id||product.product_id;
      const key=cartKey(); let cart=[]; try{cart=JSON.parse(localStorage.getItem(key)||'[]')}catch(_){}
      const old=cart.find(x=>String(x.id||x.product_id)===String(id));
      if(old){ old.quantity=Number(old.quantity||old.qty||1)+1; old.qty=old.quantity; }
      else { cart.push({...product,id,product_id:id,quantity:1,qty:1}); }
      localStorage.setItem(key,JSON.stringify(cart));
      button.textContent='به سبد اضافه شد ✓'; button.parentElement.append(show('محصول به سبد خرید اضافه شد. برای پرداخت، ابتدا وارد حساب کاربری شوید.'));
      setTimeout(()=>{button.disabled=false;button.textContent='افزودن به سبد خرید ←'},1400);
    } catch(e) { button.disabled=false; button.textContent='افزودن به سبد خرید ←'; button.parentElement.append(show('افزودن به سبد انجام نشد؛ دوباره تلاش کنید.')); }
  }
  function mount(){
    if(location.hash!=='#product') return;
    if([...document.querySelectorAll('button')].some(b=>b.textContent.includes('افزودن به سبد'))) return;
    const h=[...document.querySelectorAll('h1')].find(x=>x.textContent.trim()); if(!h) return;
    const host=h.parentElement; if(!host) return;
    const b=document.createElement('button'); b.type='button'; b.className='primary'; b.dataset.guestCart='true'; b.textContent='افزودن به سبد خرید ←';
    b.style.marginTop='16px'; b.addEventListener('click',()=>add(b)); host.append(b);
  }
  new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('hashchange',()=>setTimeout(mount,0)); setTimeout(mount,0);
})();

// guest-checkout-login-message-20261011
(() => {
  const isLoggedIn = () => {
    try {
      return Boolean(JSON.parse(localStorage.getItem("tennispro_session") || "null"));
    } catch (_) {
      return false;
    }
  };

  const showLoginMessage = () => {
    let box = document.getElementById("guest-checkout-login-message");
    if (!box) {
      box = document.createElement("div");
      box.id = "guest-checkout-login-message";
      box.setAttribute("role", "alert");
      Object.assign(box.style, {
        position: "fixed",
        left: "50%",
        bottom: "28px",
        transform: "translateX(-50%)",
        zIndex: "9999",
        maxWidth: "calc(100% - 32px)",
        padding: "14px 18px",
        borderRadius: "12px",
        background: "#102a43",
        color: "#fff",
        textAlign: "center",
        boxShadow: "0 12px 30px rgba(0,0,0,.22)",
        fontSize: "14px",
        lineHeight: "1.9"
      });
      document.body.append(box);
    }
    box.textContent = "برای ادامه و پرداخت، لطفاً وارد حساب کاربری شوید یا حساب جدید بسازید.";
    clearTimeout(box._hideTimer);
    box._hideTimer = setTimeout(() => box.remove(), 5000);
  };

  document.addEventListener("click", event => {
    const target = event.target.closest("button, a");
    if (!target || isLoggedIn()) return;

    const label = String(target.textContent || "").replace(/\s+/g, " ").trim();
    if (!label.includes("ادامه") || !label.includes("پرداخت")) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    showLoginMessage();
  }, true);
})();

