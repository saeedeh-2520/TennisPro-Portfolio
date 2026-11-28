(() => {
  "use strict";
  const SESSION_KEY = "tennispro_session";
  const readSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (_) { return null; } };
  const writeSession = value => localStorage.setItem(SESSION_KEY, JSON.stringify(value));
  const categoryPages = {"راکت":"admin-rackets.html", "کفش":"admin-shoes.html", "توپ تنیس":"admin-balls.html", "پوشاک":"admin-apparel.html", "کیف":"admin-bags.html", "لوازم جانبی":"admin-accessories.html", "تجهیزات تمرین":"admin-training.html"};
  const destination = user => user.role === "super_admin" ? "manager.html" : user.role === "category_admin" ? (categoryPages[user.assigned_category] || "customer.html#home") : "customer.html#profile";
  async function api(path, body) {
    const response = await fetch(path, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)});
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "درخواست انجام نشد.");
    return data;
  }
  function initLogin() {
    const form = document.getElementById("auth-form"); if (!form) return;
    const nameWrap = document.getElementById("auth-name-wrap"), name = document.getElementById("auth-name"), email = document.getElementById("auth-email"), password = document.getElementById("auth-password"), error = document.getElementById("auth-error"), title = document.getElementById("auth-title"), submit = document.getElementById("auth-submit");
    let mode = "login";
    const setMode = next => { mode=next; const registering=mode==="register"; nameWrap.hidden=!registering; name.required=registering; password.autocomplete=registering?"new-password":"current-password"; title.textContent=registering?"ساخت حساب نمایشی":"ورود به حساب کاربری"; submit.textContent=registering?"ساخت حساب":"ورود"; error.textContent=""; document.querySelectorAll("[data-auth-mode]").forEach(b=>b.classList.toggle("active",b.dataset.authMode===mode)); };
    document.querySelectorAll("[data-auth-mode]").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.authMode)));
    form.addEventListener("submit",async e=>{e.preventDefault();error.textContent="";const cleanEmail=email.value.trim().toLowerCase(),pass=password.value,cleanName=name.value.trim();if(mode==="register"&&cleanName.length<2){error.textContent="نام را حداقل با دو نویسه وارد کنید.";return;}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)){error.textContent="یک نشانی ایمیل معتبر وارد کنید.";return;}if(pass.length<6){error.textContent="رمز عبور باید حداقل ۶ نویسه باشد.";return;}submit.disabled=true;submit.textContent="لطفاً صبر کنید…";try{const result=await api(`/api/auth/${mode==="register"?"register":"login"}`,mode==="register"?{name:cleanName,email:cleanEmail,password:pass}:{email:cleanEmail,password:pass});writeSession(result);const requested=new URLSearchParams(location.search).get("return");if(result.user.role==="customer"&&requested&&/^customer\.html(?:#(?:profile|shop|cart|checkout|orders|home))?$/.test(requested))location.replace(requested);else location.replace(destination(result.user));}catch(err){error.textContent=err.message;submit.disabled=false;submit.textContent=mode==="register"?"ساخت حساب":"ورود";}});
  }
  function initCustomer() {
    if(!/customer\.html$/i.test(location.pathname))return;
    const header=document.querySelector(".top");if(!header)return;
    let entry=document.getElementById("account-entry");if(!entry){entry=document.createElement("button");entry.className="outline";entry.id="account-entry";header.insertBefore(entry,header.querySelector('[data-go="cart"]'));}
    let profile=document.getElementById("profile");if(!profile){profile=document.createElement("section");profile.id="profile";profile.className="view";profile.innerHTML=`<div class="page detail"><p class="eyebrow">DEMO ACCOUNT</p><h1>حساب کاربری</h1><p class="sub">اطلاعات این حساب فقط در همین مرورگر و برای نمایش نمونه‌کار ذخیره می‌شود.</p><div class="card" style="max-width:720px"><form id="demo-profile-form"><label class="auth-field">نام و نام خانوادگی<input id="profile-name" maxlength="80" required></label><label class="auth-field">ایمیل<input id="profile-email" type="email" disabled></label><p id="profile-message" role="status"></p><button class="primary lime" type="submit">ذخیره تغییرات</button></form><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button type="button" class="outline" data-go="orders">مشاهده سفارش‌ها</button><button type="button" class="outline" id="demo-logout">خروج از حساب</button></div><p class="auth-note" style="margin-top:18px">حساب آزمایشی است؛ از رمز واقعی یا اطلاعات حساس استفاده نکنید.</p></div></div>`;document.querySelector("main.content")?.append(profile);}
    const paint=()=>{const current=readSession(),user=current?.user;entry.textContent=user?`حساب کاربری: ${user.name}`:"ورود / ثبت‌نام";entry.dataset.go="profile";const ni=document.getElementById("profile-name"),ei=document.getElementById("profile-email"),form=document.getElementById("demo-profile-form");if(ni)ni.value=user?.name||"";if(ei)ei.value=user?.email||"";if(form)form.hidden=!user;const note=profile.querySelector(".sub");if(note)note.textContent=user?"اطلاعات حساب آزمایشی شما در همین مرورگر ذخیره می‌شود.":"برای مشاهده حساب کاربری ابتدا وارد شوید یا ثبت‌نام کنید.";const logout=document.getElementById("demo-logout");if(logout)logout.hidden=!user;};
    paint();entry.addEventListener("click",e=>{if(!readSession()){e.preventDefault();e.stopImmediatePropagation();location.href="login.html?return=customer.html%23profile";}},true);
    document.getElementById("demo-logout")?.addEventListener("click",()=>{localStorage.removeItem(SESSION_KEY);paint();location.hash="#home";window.go?.("home");});
    document.getElementById("demo-profile-form")?.addEventListener("submit",async e=>{e.preventDefault();const current=readSession();if(!current?.token)return;const message=document.getElementById("profile-message");try{const r=await fetch("/api/profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${current.token}`},body:JSON.stringify({name:document.getElementById("profile-name").value.trim(),phone:""})});const d=await r.json();if(!r.ok)throw new Error(d.error||"ذخیره انجام نشد");current.user=d.user;writeSession(current);paint();message.textContent="تغییرات ذخیره شد.";}catch(err){message.textContent=err.message;}});
    document.addEventListener("click",e=>{if(e.target.closest('[data-go="orders"]')&&!readSession()){e.preventDefault();e.stopImmediatePropagation();location.href="login.html?return=customer.html%23orders";}},true);
  }
  document.addEventListener("DOMContentLoaded",()=>{initLogin();initCustomer();});
})();
