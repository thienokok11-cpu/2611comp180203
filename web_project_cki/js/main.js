// Biểu tượng nét dùng chung cho thanh điều hướng, bộ lọc và thẻ chỗ ở.
const mocIcons = {
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  heart: '<path d="M20.7 4.9a5.4 5.4 0 0 0-7.7 0l-1 1-1-1a5.4 5.4 0 0 0-7.7 7.6L12 21l8.7-8.5a5.4 5.4 0 0 0 0-7.6Z"/>',
  star: '<path d="m12 2.5 3 6.3 7 .9-5.1 4.9 1.2 7-6.1-3.3-6.1 3.3 1.2-7L2 9.7l7-.9Z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 2.8v4.5m9-4.5v4.5M4 10.5h16"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M2.8 20v-2a6.2 6.2 0 0 1 12.4 0v2m1-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v1"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 21v-1a7.2 7.2 0 0 1 14.4 0v1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 4.6 4.6"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  bed: '<path d="M3 20V6m0 8h18v6M3 11h4V8h3a3 3 0 0 1 3 3m0-1h5a3 3 0 0 1 3 3v1"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 5 7 7-7 7"/>',
  house: '<path d="m2.5 10 9.5-7.5 9.5 7.5M5 9v11h14V9m-9 11v-6h4v6"/>',
  hotel: '<path d="M3 21h18M5 21V4h12v17m0-11h3v11M8.5 7h1m3 0h1m-5 4h1m3 0h1M10 21v-5h3v5"/>',
  palm: '<path d="M11 21c4-4 5-9 3-14M4 21h15M14 7c-2-5-6-4-9-1 4-1 6-1 9 1Zm0 0c2-5 6-5 8-1-3-1-5-1-8 1Zm0 0c-5-1-8 2-8 6 2-3 4-5 8-6Zm0 0c4-1 7 2 7 6-2-3-4-4-7-6Z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.4 5-5 2.4 2.4-5Z"/>',
  grid: '<rect x="3.5" y="3.5" width="6.3" height="6.3" rx="1.2"/><rect x="14.2" y="3.5" width="6.3" height="6.3" rx="1.2"/><rect x="3.5" y="14.2" width="6.3" height="6.3" rx="1.2"/><rect x="14.2" y="14.2" width="6.3" height="6.3" rx="1.2"/>',
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',
  leaf: '<path d="M20 3C6 3 2 8 5 16c6 7 16 1 15-13Zm-17 18 12-12"/>',
  sliders: '<path d="M3 6h5m4 0h9M3 18h9m5 0h4"/><circle cx="10" cy="6" r="2"/><circle cx="15" cy="18" r="2"/>',
  bookmark: '<path d="M5 3h14v18l-7-5-7 5Z"/>',
  plus: '<path d="M12 4v16M4 12h16"/>', minus: '<path d="M4 12h16"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  mountain: '<path d="m2 20 9-16 9 16Zm5-8 4 2 3-3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  waves: '<path d="M2 8q3 4 6 0 3 4 7 0 3 4 7 0M2 15q3 4 6 0 3 4 7 0 3 4 7 0"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="3"/>',
  play: '<path d="m7 4 12 8-12 8Z" fill="currentColor" stroke="none"/>'
};

window.icon = function (name, size = 20) {
  return '<svg aria-hidden="true" width="' + size + '" height="' + size
    + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'
    + (mocIcons[name] || '') + '</svg>';
};

function showHeader() {
  const brand = '<a class="brand" href="index.html"><img src="images/leaf.svg" alt=""><span class="brand-name">Mộc Stay</span></a>';
  const pages = [
    ['home', 'index.html', 'Trang chủ'], ['products', 'products.html', 'Chỗ ở'],
    ['about', 'about.html', 'Giới thiệu'], ['contact', 'contact.html', 'Liên hệ']
  ];
  const nav = pages.map(function (page) {
    const current = document.body.dataset.page === page[0] ? ' class="active" aria-current="page"' : '';
    return '<a href="' + page[1] + '"' + current + '>' + page[2] + '</a>';
  }).join('');
  $('#site-header').html(
    '<div class="wrap site-bar">' + brand + '<nav class="site-nav" id="site-nav" aria-label="Điều hướng chính">' + nav + '</nav>'
    + '<div class="nav-actions"><a class="nav-heart" href="products.html?saved=1" aria-label="Chỗ ở yêu thích" title="Chỗ ở yêu thích">' + icon('heart', 19) + '</a>'
    + '<a class="nav-login" href="account.html">' + icon('user', 17) + ' <span class="account-name">Đăng nhập</span></a>'
    + '<button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Mở menu">' + icon('menu', 19) + '</button></div></div>'
  );
  try {
    const current = JSON.parse(localStorage.getItem('moc-current-user'));
    if (current && current.name) $('.account-name').text(current.name);
  } catch { /* Chưa có tài khoản được lưu trên trình duyệt này. */ }

  $('.menu-toggle').on('click', function () {
    const open = this.getAttribute('aria-expanded') === 'true';
    $(this).attr('aria-expanded', String(!open)).attr('aria-label', open ? 'Mở menu' : 'Đóng menu');
    $('#site-nav').toggleClass('is-open', !open);
  });
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && $('#site-nav').hasClass('is-open')) $('.menu-toggle').trigger('click').focus();
  });
}

// Đọc thông tin trực tiếp từ chân trang để chỉ cần sửa một lần trong index.html.
function setupFooterContact() {
  const emailLink = document.querySelector('#site-footer [data-contact="email"]');
  const phoneLink = document.querySelector('#site-footer [data-contact="phone"]');
  emailLink.href = 'mailto:' + emailLink.textContent.trim();
  const number = phoneLink.textContent.replace(/[\s().-]/g, '');
  if (/^\+?\d{6,15}$/.test(number)) phoneLink.href = 'tel:' + number;
}

function setupScenery() {
  const hero = document.querySelector('.hero');
  const film = document.getElementById('scenic-film');
  const motion = window.matchMedia?.('(prefers-reduced-motion: no-preference)');
  const places = ['Sa Pa, Lào Cai', 'Đà Lạt, Lâm Đồng', 'Phú Quốc, Việt Nam'];
  let scene = 0;
  let paused = false;
  let inView = hero.getBoundingClientRect().bottom > 0;

  function updatePlayback() {
    const shouldMove = motion?.matches && !paused && inView && !document.hidden;
    hero.classList.toggle('has-motion', !!motion?.matches);
    hero.classList.toggle('motion-paused', !shouldMove);
    const label = paused ? 'Phát chuyển động phong cảnh' : 'Tạm dừng chuyển động phong cảnh';
    $('.photo-motion').attr({ 'aria-label': label, title: label }).html(icon(paused ? 'play' : 'pause', 14));
    if (scene === 0 && shouldMove && film.paused) {
      film.play().catch(function (error) {
        // Một số thiết bị cần người xem nhấn phát trước khi chạy video.
        if (error.name === 'NotAllowedError' && scene === 0) {
          paused = true;
          updatePlayback();
        }
      });
    } else if ((scene !== 0 || !shouldMove) && !film.paused) {
      film.pause();
    }
  }

  $('.photo-dot').on('click', function () {
    scene = $('.photo-dot').index(this);
    $('.scenic-photo').removeClass('is-shown').eq(scene).addClass('is-shown');
    $('#photo-place').text(places[scene]);
    $('.photo-dot').removeClass('selected').attr('aria-pressed', 'false');
    $(this).addClass('selected').attr('aria-pressed', 'true');
    updatePlayback();
  });
  $('.photo-motion').on('click', function () {
    paused = !paused;
    updatePlayback();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function ([entry]) {
      inView = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(hero);
  }
  motion?.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
}

function setupRoomReveal() {
  if (!('IntersectionObserver' in window)) return;
  const threshold = 0.45;
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.intersectionRatio >= threshold) {
        entry.target.classList.add('room-arrives');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold });
  // Thẻ đã hiện đủ trong khung nhìn giữ nguyên, kể cả khi dùng nút Quay lại.
  document.querySelectorAll('#featured .section-title-row, #featured .filter-row, #featured .stay-card').forEach(function (item) {
    const bounds = item.getBoundingClientRect();
    if (bounds.top >= 0 && bounds.top + bounds.height * threshold > window.innerHeight) {
      observer.observe(item);
    }
  });
}

function setupHome() {
  setupFooterContact();
  setupScenery();
  // Chờ danh sách phòng từ stays.js xuất hiện trước khi theo dõi vị trí thẻ.
  if (document.readyState === 'complete') setTimeout(setupRoomReveal, 0);
  else window.addEventListener('load', setupRoomReveal, { once: true });

  const form = document.getElementById('home-search');
  const checkin = form.elements.checkin;
  const checkout = form.elements.checkout;
  function dateString(date) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
  }
  const now = new Date();
  checkin.min = dateString(now);
  function updateDates() {
    const nextDay = checkin.value ? new Date(checkin.value + 'T12:00:00') : new Date();
    nextDay.setDate(nextDay.getDate() + 1);
    checkout.min = dateString(nextDay);
    if (checkout.value && checkout.value < checkout.min) checkout.value = '';
    [checkin, checkout].forEach(function (field) {
      field.previousElementSibling.textContent = field.value
        ? field.value.split('-').reverse().join('/') : 'Chọn ngày';
    });
  }
  updateDates();
  $(checkin).add(checkout).on('change', updateDates);
  $('.date-field').on('click', function (event) {
    const field = this.querySelector('input');
    if (event.target !== field && field.showPicker) field.showPicker();
  });
  $(form).on('submit', function (event) {
    if (Boolean(checkin.value) !== Boolean(checkout.value)) {
      event.preventDefault();
      const missing = checkin.value ? checkout : checkin;
      missing.setCustomValidity('Hãy chọn đủ ngày nhận phòng và ngày trả phòng.');
      missing.reportValidity();
      missing.setCustomValidity('');
    }
  });
}

$(function () {
  showHeader();
  $('[data-icon]').each(function () { this.innerHTML = icon(this.dataset.icon); });
  if (document.body.dataset.page === 'home') setupHome();
});
