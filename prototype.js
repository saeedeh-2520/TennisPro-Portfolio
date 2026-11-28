const views=document.querySelectorAll('.view'),toast=document.querySelector('.toast');function go(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('.side-btn').forEach(b=>b.classList.toggle('active',b.dataset.go===id));history.replaceState(null,'','#'+id);window.scrollTo({top:0,behavior:'smooth'})}function msg(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)}document.addEventListener('click',e=>{const nav=e.target.closest('[data-go]');if(nav){e.preventDefault();go(nav.dataset.go);return}const notice=e.target.closest('[data-msg]');if(notice)msg(notice.dataset.msg)});if(location.pathname.endsWith('customer.html')||location.pathname==='/'){const nav=document.querySelector('.top nav'),main=document.querySelector('main.content'),cart=document.querySelector('.top .outline');nav.innerHTML='<button data-go="home">خانه</button><button data-go="shop">محصولات</button><button data-go="tennis">درباره تنیس</button><button data-go="about">درباره ما</button><button data-go="contact">تماس با ما</button>';cart.insertAdjacentHTML('beforebegin','<button class="outline" data-go="profile">حساب کاربری</button>');main.insertAdjacentHTML('afterbegin',`<section id="home" class="view"><div class="home-hero"><div><span class="tag">فروشگاه تخصصی تنیس</span><h1>هر ضربه، حرفه‌ای‌تر از قبل</h1><p>راکت، کفش و تجهیزات اصل تنیس را با مشاوره تخصصی و نمایش سه‌بعدی انتخاب کنید.</p><div class="actions"><button class="primary" data-go="shop">مشاهده محصولات</button><button class="outline light" data-go="tennis">درباره تنیس</button></div></div><img src="hero-tennis.png" alt="بازیکن حرفه‌ای تنیس"></div><div class="section-title"><div><span class="eyebrow">انتخاب هوشمند</span><h2>تنیس‌پرو چه چیزی ارائه می‌دهد؟</h2></div></div><div class="grid three"><article class="card"><b>نمایش سه‌بعدی محصول</b><p>جزئیات راکت و کفش را پیش از خرید، از هر زاویه بررسی کنید.</p></article><article class="card"><b>ارسال سریع و مطمئن</b><p>بسته‌بندی ایمن و تحویل در سراسر ایران.</p></article><article class="card"><b>مشاوره تخصصی</b><p>انتخاب مناسب برای سطح بازی، سبک و بودجه شما.</p></article></div></section><section id="tennis" class="view"><div class="section-title"><div><span class="eyebrow">مجله تنیس‌پرو</span><h2>درباره تنیس</h2><p>راهنمای کوتاه برای انتخاب تجهیزات و شروع حرفه‌ای‌تر.</p></div></div><div class="grid three"><article class="card"><span class="tag">راکت</span><h3>راکت مناسب خود را پیدا کنید</h3><p>وزن، اندازه گریپ و سایز صفحه را با سطح بازی خود هماهنگ کنید.</p><button class="outline" data-go="shop">مشاهده راکت‌ها</button></article><article class="card"><span class="tag">کفش</span><h3>زمین بازی تعیین‌کننده است</h3><p>برای زمین هارد، خاکی و چمن، زیره مناسب عملکرد و ایمنی شما را بهتر می‌کند.</p></article><article class="card"><span class="tag">آموزش</span><h3>سه نکته برای شروع</h3><p>گرم‌کردن درست، تمرین منظم و انتخاب تجهیزات استاندارد، پایه پیشرفت شما هستند.</p></article></div></section><section id="about" class="view"><div class="section-title"><div><span class="eyebrow">داستان ما</span><h2>درباره تنیس‌پرو</h2></div></div><div class="card about-card"><div><h3>فروشگاه تخصصی برای عاشقان تنیس</h3><p>تنیس‌پرو با هدف ساده‌کردن خرید حرفه‌ای تجهیزات تنیس شکل گرفت؛ از بازیکنان تازه‌کار تا ورزشکاران رقابتی.</p><p>تمام محصولات با اطلاعات فنی شفاف، کنترل موجودی و پشتیبانی واقعی ارائه می‌شوند.</p></div><div class="stats"><b>+۵۰۰</b><span>محصول تخصصی</span><b>۴.۹ از ۵</b><span>رضایت مشتریان</span><b>۲۴/۷</b><span>پاسخ‌گویی آنلاین</span></div></div></section><section id="contact" class="view"><div class="section-title"><div><span class="eyebrow">همراه شما هستیم</span><h2>تماس با ما</h2><p>برای مشاوره خرید یا پیگیری سفارش با تیم تنیس‌پرو در ارتباط باشید.</p></div></div><div class="contact-grid"><article class="card"><h3>راه‌های ارتباطی</h3><p>۰۲۱-۸۸۸۸-۲۲۱۱</p><p>support@tennispro.ir</p><p>تهران، ونک، خیابان ملاصدرا</p><button class="primary" data-msg="این دکمه نمایشی است؛ درخواستی ارسال یا ذخیره نمی‌شود.">درخواست تماس</button></article><article class="card"><h3>ارسال پیام</h3><label>نام و نام خانوادگی<input placeholder="مثلاً: نگار رضایی"></label><label>پیام شما<textarea placeholder="چطور می‌توانیم کمک کنیم؟"></textarea></label><button class="primary" data-msg="این فرم نمایشی است؛ پیام شما ارسال یا ذخیره نمی‌شود.">ارسال پیام</button></article></div></section>`);const style=document.createElement('style');style.textContent='.home-hero{min-height:390px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:20px;padding:36px 42px;background:linear-gradient(115deg,#071b40 0%,#0d2e63 60%,#133f7a 100%);border-radius:26px;color:#fff;overflow:hidden}.home-hero h1{font-size:clamp(30px,4vw,52px);line-height:1.18;margin:16px 0}.home-hero p{font-size:17px;line-height:2;color:#d9e6ff;max-width:540px}.home-hero img{width:100%;height:315px;object-fit:contain}.light{background:transparent;border:1px solid #d9ff35;color:#fff}.about-card{display:grid;grid-template-columns:1.4fr .6fr;gap:35px;line-height:2}.stats{display:grid;grid-template-columns:1fr 1fr;align-content:center;gap:7px}.stats b{font-size:24px;color:#a7d600}.stats span{color:#64748b;margin-bottom:12px}.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.contact-grid label{display:grid;gap:7px;margin:14px 0;font-size:13px;font-weight:700}.contact-grid input,.contact-grid textarea{border:1px solid #d9e1ee;border-radius:10px;padding:12px;font:inherit}.contact-grid textarea{min-height:105px;resize:vertical}@media(max-width:700px){.home-hero,.about-card,.contact-grid{grid-template-columns:1fr}.home-hero{padding:28px 22px}.home-hero img{height:220px}.top nav{overflow:auto;max-width:100%}}';document.head.append(style)}if(location.hash&&document.getElementById(location.hash.slice(1)))go(location.hash.slice(1));else if(document.getElementById('home'))go('home');
;(()=>{document.querySelectorAll('.top nav').forEach(nav=>{if(nav.dataset.mobileReady)return;nav.dataset.mobileReady='1';const b=document.createElement('button');b.type='button';b.className='mobile-menu-btn';b.setAttribute('aria-label','باز کردن منو');b.innerHTML='';nav.parentElement.insertBefore(b,nav);b.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');b.classList.toggle('is-open',open);nav.style.setProperty('display',open?'flex':'none','important');b.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('button')){nav.classList.remove('mobile-open');b.classList.remove('is-open');}});});})();
;(()=>{const sync=()=>document.querySelectorAll('.top nav').forEach(n=>{if(innerWidth<=700&&!n.classList.contains('mobile-open'))n.style.setProperty('display','none','important');else if(innerWidth>700)n.style.removeProperty('display')});sync();addEventListener('resize',sync)})();

document.addEventListener('click', function (event) {
  const item = event.target.closest('.top nav [data-go]');
  if (!item || window.innerWidth > 700) return;
  const nav = item.closest('nav');
  if (!nav) return;
  nav.classList.remove('mobile-open');
  nav.style.setProperty('display', 'none', 'important');
  const toggle = nav.parentElement && nav.parentElement.querySelector('.mobile-menu-btn');
  if (toggle) { toggle.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
}, true);



(function () {
  if (document.getElementById("readable-persian-font")) return;
  const s = document.createElement("style");
  s.id = "readable-persian-font";
  s.textContent =
    "body,button,input,select,textarea,table{font-family:Tahoma,'Segoe UI',Arial,sans-serif!important;line-height:1.8}" +
    "body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}" +
    "button,input,select,textarea{font-size:14px}" +
    ".card,.notice,.sub,.stat,td,th{line-height:1.9}";
  document.head.appendChild(s);
})();

/* TennisPro customer chatbot */
(function () {
  if (!/customer\.html$/i.test(location.pathname)) return;
  if (document.getElementById("tp-chat-button")) return;

  const style = document.createElement("style");
  style.textContent = `
    #tp-chat-button{position:fixed;bottom:22px;left:22px;z-index:9999;border:0;border-radius:50%;width:58px;height:58px;background:#0b2942;color:#fff;font-size:25px;cursor:pointer;box-shadow:0 4px 14px #0004}
    #tp-chat-box{display:none;position:fixed;bottom:90px;left:22px;z-index:9999;width:330px;max-width:calc(100vw - 44px);height:430px;background:#fff;border:1px solid #dbe3ea;border-radius:16px;box-shadow:0 8px 30px #0003;overflow:hidden;direction:rtl;font-family:Tahoma,'Segoe UI',Arial,sans-serif}
    #tp-chat-head{background:#0b2942;color:#fff;padding:14px;font-weight:bold;display:flex;justify-content:space-between}
    #tp-chat-close{cursor:pointer;font-size:20px}
    #tp-chat-messages{height:320px;overflow:auto;padding:12px;background:#f7fafc}
    .tp-chat-msg{padding:9px 11px;border-radius:11px;margin:7px 0;line-height:1.8;font-size:13px;white-space:pre-wrap}
    .tp-chat-user{background:#dff3df;margin-right:30px}
    .tp-chat-ai{background:#fff;border:1px solid #e2e8f0;margin-left:30px}
    #tp-chat-form{display:flex;gap:6px;padding:9px;border-top:1px solid #e5e7eb}
    #tp-chat-input{flex:1;border:1px solid #ccd6df;border-radius:8px;padding:8px;direction:rtl}
    #tp-chat-send{border:0;border-radius:8px;background:#0b2942;color:#fff;padding:0 13px;cursor:pointer}
  `;
  document.head.appendChild(style);

  document.body.insertAdjacentHTML("beforeend", `
    <button id="tp-chat-button" aria-label="چت با پشتیبانی">����</button>
    <section id="tp-chat-box" aria-label="��دستیار هوشمند">
      <header id="tp-chat-head"><span>پشتیبان هوشمند TennisPro</span><span id="tp-chat-close">×</span></header>
      <div id="tp-chat-messages"><div class="tp-chat-msg tp-chat-ai">سلام! چطور می‌توانم کمکتان کنم؟</div></div>
      <form id="tp-chat-form">
        <input id="tp-chat-input" placeholder="سؤال خود را بنویسید..." autocomplete="off">
        <button id="tp-chat-send" type="submit">ارسال</button>
      </form>
    </section>
  `);

  const box = document.getElementById("tp-chat-box");
  const messages = document.getElementById("tp-chat-messages");
  const input = document.getElementById("tp-chat-input");

  document.getElementById("tp-chat-button").onclick = () => {
    box.style.display = box.style.display === "block" ? "none" : "block";
    if (box.style.display === "block") input.focus();
  };
  document.getElementById("tp-chat-close").onclick = () => box.style.display = "none";

  document.getElementById("tp-chat-form").onsubmit = async (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) return;

    messages.insertAdjacentHTML("beforeend", `<div class="tp-chat-msg tp-chat-user">${message.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</div>`);
    input.value = "";
    messages.insertAdjacentHTML("beforeend", `<div id="tp-chat-loading" class="tp-chat-msg tp-chat-ai">در حال پاسخ‌گویی...</div>`);
    messages.scrollTop = messages.scrollHeight;

    const normalized = message.toLocaleLowerCase("fa");
    let reply = "این دستیار در نسخهٔ نمونه‌کار به‌صورت آفلاین کار می‌کند. برای دیدن کالاها از بخش محصولات استفاده کنید؛ هیچ پیامی به سرور ارسال نمی‌شود.";
    if (/قیمت|هزینه|ارزان/.test(normalized)) reply = "قیمت هر محصول در کارت همان محصول نمایش داده شده است. می‌توانید محصولات را بر اساس قیمت مرتب کنید.";
    else if (/راکت/.test(normalized)) reply = "برای انتخاب راکت، وزن، اندازه صفحه و سطح بازی را در توضیحات محصول بررسی کنید.";
    else if (/کفش/.test(normalized)) reply = "در دسته‌بندی کفش‌ها می‌توانید مدل‌های موجود در کاتالوگ نمایشی را ببینید.";
    else if (/سبد|خرید/.test(normalized)) reply = "محصول را باز کنید و دکمه افزودن به سبد خرید را بزنید. سبد خرید فقط در همین مرورگر ذخیره می‌شود.";
    document.getElementById("tp-chat-loading")?.remove();
    messages.insertAdjacentHTML("beforeend", `<div class="tp-chat-msg tp-chat-ai">${reply.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</div>`);
    messages.scrollTop = messages.scrollHeight;
  };
})();

/* TennisPro chatbot visual polish */
(function () {
  if (!/customer\.html$/i.test(location.pathname)) return;
  if (document.getElementById("tp-chat-polish")) return;

  const style = document.createElement("style");
  style.id = "tp-chat-polish";
  style.textContent = `
    #tp-chat-button{
      width:62px!important;height:62px!important;
      bottom:24px!important;left:24px!important;
      background:linear-gradient(135deg,#b8ff21,#75c900)!important;
      color:#09243b!important;font-size:28px!important;
      border:4px solid #fff!important;
      box-shadow:0 7px 22px #09243b55!important;
      transition:transform .2s,box-shadow .2s!important;
    }
    #tp-chat-button:hover{
      transform:scale(1.08)!important;
      box-shadow:0 10px 28px #09243b66!important;
    }
    #tp-chat-box{
      width:370px!important;height:500px!important;
      bottom:100px!important;left:24px!important;
      border:0!important;border-radius:20px!important;
      box-shadow:0 18px 50px #09243b38!important;
      overflow:hidden!important;
    }
    #tp-chat-head{
      padding:17px 18px!important;
      background:linear-gradient(135deg,#09243b,#174c70)!important;
      font-size:15px!important;
    }
    #tp-chat-messages{
      height:370px!important;
      padding:16px!important;
      background:#f4f8fb!important;
    }
    .tp-chat-msg{
      padding:10px 13px!important;
      border-radius:14px!important;
      margin:9px 0!important;
      line-height:1.9!important;
      font-size:14px!important;
    }
    .tp-chat-user{
      background:#dfffa5!important;
      color:#183000!important;
      margin-right:25px!important;
    }
    .tp-chat-ai{
      background:#fff!important;
      color:#17324a!important;
      border:1px solid #dce8ef!important;
      margin-left:25px!important;
    }
    #tp-chat-form{
      padding:12px!important;
      background:#fff!important;
      gap:8px!important;
    }
    #tp-chat-input{
      border:1px solid #cbd9e2!important;
      border-radius:11px!important;
      padding:10px 12px!important;
      outline:0!important;
    }
    #tp-chat-input:focus{
      border-color:#7fcf12!important;
      box-shadow:0 0 0 3px #b8ff2133!important;
    }
    #tp-chat-send{
      border-radius:11px!important;
      background:#0b2942!important;
      padding:0 15px!important;
      font-weight:bold!important;
    }
    @media(max-width:520px){
      #tp-chat-box{
        left:12px!important;right:12px!important;
        bottom:88px!important;width:auto!important;
      }
      #tp-chat-button{left:16px!important;bottom:16px!important}
    }
  `;
  document.head.appendChild(style);
})();


/* TennisPro chatbot visual style v10 */
(function () {
  if (!/customer\.html$/i.test(location.pathname)) return;

  function addStyle() {
    if (document.getElementById("tp-chat-style-v10")) return;

    var style = document.createElement("style");
    style.id = "tp-chat-style-v10";
    style.textContent = `
      #tp-chat-button {
        width: 62px !important;
        height: 62px !important;
        border-radius: 50% !important;
        background: linear-gradient(135deg, #0b2942, #16735f) !important;
        border: 3px solid #d6f52c !important;
        box-shadow: 0 8px 24px rgba(0,0,0,.28) !important;
        transition: transform .2s ease, box-shadow .2s ease !important;
      }

      #tp-chat-button:hover {
        transform: scale(1.08) !important;
        box-shadow: 0 10px 30px rgba(0,0,0,.36) !important;
      }

      #tp-chat-box {
        border: 1px solid #d6f52c !important;
        border-radius: 18px !important;
        box-shadow: 0 18px 45px rgba(0,0,0,.28) !important;
        overflow: hidden !important;
        background: #f8fbfc !important;
      }

      #tp-chat-box input,
      #tp-chat-box textarea {
        border: 1px solid #cbd8df !important;
        border-radius: 12px !important;
        padding: 10px 12px !important;
      }

      #tp-chat-box button[type="submit"] {
        border: 0 !important;
        border-radius: 10px !important;
        background: #0b2942 !important;
        color: white !important;
        font-weight: 700 !important;
      }
    `;
    document.head.appendChild(style);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", addStyle, { once: true });
  else
    addStyle();
})();

/* chatbot icon fix v11 */
(function () {
  if (!/customer\.html$/i.test(location.pathname)) return;

  var tries = 0;
  var timer = setInterval(function () {
    var b = document.getElementById("tp-chat-button");
    if (b) {
      b.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h2v5H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z"/><path d="M20 14h-2v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2Z"/><path d="M18 19c0 1.1-.9 2-2 2h-2"/></svg>';
      clearInterval(timer);
    }
    if (++tries > 50) clearInterval(timer);
  }, 100);
})();
