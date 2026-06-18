/* COMPONENTS — общие JS-компоненты
   (шапка, подвал, бургер-меню) */

/* --- Рендер шапки --- */
function renderHeader(activePage) {
  const pages = [
    { href: 'index.html', label: 'Главная' },
    { href: 'catalog.html', label: 'Наша продукция' },
    { href: 'news.html', label: 'Новости' },
    { href: 'about.html', label: 'О магазине' },
    { href: 'reviews.html', label: 'Отзывы' },
    { href: 'contacts.html', label: 'Контакты' },
  ];
  const navItems = pages.map(p =>
    `<li class="nav__item">
       <a href="${p.href}" class="nav__link${activePage === p.href ? ' nav__link--active' : ''}">${p.label}</a>
     </li>`
  ).join('');

  return `
  <header class="header">
    <div class="container">
      <div class="header__inner">
        <a href="index.html" class="header__logo">
          <div class="header__logo-icon">
          <img src="images/Group 8.svg" alt="logo">
          </div>
        </a>
        <nav class="nav" id="mainNav">
          <ul class="nav__list">${navItems}</ul>
        </nav>
        <button class="header__burger" id="burgerBtn" aria-label="Меню">
          <span class="header__burger-line"></span>
          <span class="header__burger-line"></span>
          <span class="header__burger-line"></span>
        </button>
      </div>
    </div>
  </header>`;
}

/* --- Рендер подвала --- */
function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <div class="footer__brand">
          <a href="index.html" class="footer__logo">
            <div class="footer__logo-icon">
            <img src="images/Group 8.svg" alt="logo">
            </div>
        
          </a>
          <p class="footer__desc">Магазин разливного пива и закусок. Работаем с лучшими пивоварнями России, чтобы вы всегда могли насладиться свежим качественным пивом.</p>
          <a href="tel:+79189236074" class="footer__phone">+7 (918) 923-60-74</a>
        </div>
        <div class="footer__nav">
          <div class="footer__nav-title">Разделы сайта</div>
          <ul class="footer__nav-list">
            <li><a href="index.html" class="footer__nav-link">Главная</a></li>
            <li><a href="catalog.html" class="footer__nav-link">Наша продукция</a></li>
            <li><a href="news.html" class="footer__nav-link">Новости и акции</a></li>
            <li><a href="about.html" class="footer__nav-link">О магазине</a></li>
            <li><a href="reviews.html" class="footer__nav-link">Отзывы</a></li>
            <li><a href="contacts.html" class="footer__nav-link">Контакты</a></li>
          </ul>
        </div>
      <div class="footer__bottom">
        <span class="footer__copy">© 2026 «Свежесть». Все права защищены.</span>
        <span class="footer__dev">Сайт разработан для магазина «Свежесть»</span>
      </div>
    </div>
  </footer>`;
}

/* --- Инициализация бургер-меню --- */
function initBurger() {
  const btn = document.getElementById('burgerBtn');
  const nav = document.getElementById('mainNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('header__burger--open');
    nav.classList.toggle('nav--open');
  });
}

/* --- Авто-вставка шапки/подвала --- */
document.addEventListener('DOMContentLoaded', () => {
  const active = location.pathname.split('/').pop() || 'index.html';
  const headerEl = document.getElementById('header-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (headerEl) headerEl.outerHTML = renderHeader(active);
  if (footerEl) footerEl.outerHTML = renderFooter();
  initBurger();
});
