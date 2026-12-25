document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const items = Array.from(document.querySelectorAll('.nav-item'));
  const closeItems = () => items.forEach(item => {
    item.classList.remove('open');
    const btn = item.querySelector('.mobile-expand');
    if (btn) btn.setAttribute('aria-expanded','false');
  });
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    if (!open) closeItems();
  });
  items.forEach(item => {
    const btn = item.querySelector('.mobile-expand');
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      closeItems();
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded','true');
      }
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeItems();
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded','false');
        menuToggle.focus();
      } else if (document.activeElement.closest('.nav-item')) {
        document.activeElement.blur();
      }
    }
  });
});
