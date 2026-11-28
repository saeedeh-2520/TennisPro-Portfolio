// standalone-guest-checkout-notice-20261011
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

  const clean = value => String(value || "")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const checkoutControl = target => {
    let element = target instanceof Element ? target : target.parentElement;
    while (element && element !== document.body) {
      const label = clean(
        element.value ||
        element.getAttribute("aria-label") ||
        element.textContent
      );
      const isCheckout = /ادامه\s*(?:و|به)?\s*پرداخت|تکمیل\s*سفارش|ثبت\s*سفارش/.test(label);
      if (isCheckout && label.length <= 100) return element;
      element = element.parentElement;
    }
    return null;
  };

  document.addEventListener("click", event => {
    if (hasRealLogin()) return;

    const control = checkoutControl(event.target);
    if (!control) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    alert("برای ادامه و پرداخت، لطفاً وارد حساب کاربری شوید یا حساب جدید بسازید.");
  }, true);
})();
