/* Đồng bộ ngăn kéo menu điện thoại: nút đóng, lớp phủ, khoá cuộn, phím Esc. */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  if (!nav || !burger) return;
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  (document.getElementById("header") || nav.parentElement).appendChild(overlay);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'nav__close';
  close.setAttribute('aria-label', 'Đóng menu');
  close.innerHTML = '&times;';
  nav.prepend(close);
  const sync = () => {
    const open = nav.classList.contains('is-open');
    overlay.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-locked', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'] });
  const shut = () => { nav.classList.remove('is-open'); };
  close.addEventListener('click', shut);
  overlay.addEventListener('click', shut);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1100) shut(); });
  sync();
});
