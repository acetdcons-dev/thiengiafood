/* Menu mobile cho các trang con (dịch vụ, bài viết, tin tức). */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  if (!nav || !burger) return;
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    link.closest('details')?.removeAttribute('open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }));
});
