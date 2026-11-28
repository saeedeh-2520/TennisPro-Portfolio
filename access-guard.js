(() => {
  const session = JSON.parse(localStorage.getItem('tennispro_session') || 'null');
  const page = location.pathname.split('/').pop();
  const role = session?.user?.role;
  const categoryPages = {
    'admin-rackets.html': 'راکت',
    'admin-shoes.html': 'کفش',
    'admin-balls.html': 'توپ تنیس',
    'admin-apparel.html': 'پوشاک',
    'admin-bags.html': 'کیف',
    'admin-training.html': 'تجهیزات تمرین',
    'admin-accessories.html': 'لوازم جانبی'
  };
  const allowed = page === 'manager.html' || page === 'product-admin.html'
    ? ['super_admin']
    : page === 'admin-content.html'
      ? ['super_admin', 'content_manager']
      : ['super_admin', 'category_admin'];
  const wrongCategory = role === 'category_admin' && categoryPages[page] !== session?.user?.assigned_category;
  if (!session || !allowed.includes(role) || wrongCategory) {
    location.replace(wrongCategory ? 'customer.html#home' : `login.html?return=${encodeURIComponent(page + location.hash)}`);
    return;
  }
  const badge = document.querySelector('.top .badge');
  if (badge) badge.textContent = session.user.name;
})();
