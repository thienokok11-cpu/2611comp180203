/* Dữ liệu minh họa. Mỗi chỗ nghỉ đại diện cho một phòng hoặc một căn cho thuê. */
const stays = [
  {
    id: 'an-nhien', name: 'An Nhiên Homestay', city: 'Đà Lạt', area: 'Đà Lạt, Lâm Đồng',
    type: 'Homestay', image: 'homestay.jpg', price: 650000, rating: '4,9', capacity: 4,
    description: 'Một căn nhà gỗ giữa vườn cây. Buổi sáng, bạn có thể ngồi ngoài hiên cùng tách cà phê và tận hưởng khí trời mát lành.',
    amenity: 'Hiên riêng'
  },
  {
    id: 'maison-pho-hoi', name: 'Maison Phố Hội', city: 'Hội An', area: 'Phố cổ, Hội An',
    type: 'Khách sạn', image: 'hotel-room.jpg', price: 890000, rating: '4,8', capacity: 2,
    description: 'Phòng nghỉ ấm áp với nội thất gỗ và góc đọc sách. Từ đây bạn có thể dành buổi chiều dạo phố cổ và ghé những quán nhỏ ven sông.',
    amenity: 'Bữa sáng'
  },
  {
    id: 'nang-phu-quoc', name: 'Nắng Phú Quốc Resort', city: 'Phú Quốc', area: 'Bãi Trường, Phú Quốc',
    type: 'Resort', image: 'beach-resort.jpg', price: 1450000, rating: '4,9', capacity: 6,
    description: 'Khu nghỉ dưỡng giữa vườn cây nhiệt đới với hồ bơi ngoài trời. Một lựa chọn cho gia đình muốn dành trọn ngày thư giãn bên nhau.',
    amenity: 'Hồ bơi'
  },
  {
    id: 'nha-ben-doi', name: 'Nhà Bên Đồi Sa Pa', city: 'Sa Pa', area: 'Sa Pa, Lào Cai',
    type: 'Homestay', image: 'hillside.jpg', price: 720000, rating: '4,8', capacity: 3,
    description: 'Căn nhà nhỏ cho những ngày muốn ở gần núi. Bạn có thể thức dậy sớm, mở cửa đón gió và lên đường khám phá bản làng.',
    amenity: 'Góc ngắm núi'
  },
  {
    id: 'tam-coc', name: 'Tam Cốc Garden Stay', city: 'Ninh Bình', area: 'Tam Cốc, Ninh Bình',
    type: 'Homestay', image: 'garden-villa.jpg', price: 790000, rating: '4,7', capacity: 4,
    description: 'Một nơi nghỉ chân giữa khu vườn yên tĩnh ở Tam Cốc. Sân vườn thoáng đãng thích hợp cho bữa sáng chậm rãi trước khi đi thăm đồng lúa.',
    amenity: 'Sân vườn'
  },
  {
    id: 'bien-xanh', name: 'Biển Xanh Boutique', city: 'Đà Nẵng', area: 'Mỹ Khê, Đà Nẵng',
    type: 'Khách sạn', image: 'boutique.jpg', price: 950000, rating: '4,8', capacity: 2,
    description: 'Phòng nghỉ nhẹ nhàng cho hai người trong chuyến khám phá Đà Nẵng. Buổi tối là lúc thích hợp để tản bộ và thưởng thức ẩm thực miền biển.',
    amenity: 'Bữa sáng'
  }
];

$(function () {
  const listingPage = document.body.dataset.page === 'products';
  const query = new URLSearchParams(location.search);
  const savedOnly = listingPage && query.get('saved') === '1';
  const favoritesKey = 'moc-favorites';
  const bookingsKey = 'moc-bookings';
  const priceFormat = new Intl.NumberFormat('vi-VN');
  const dateFormat = new Intl.DateTimeFormat('vi-VN');
  let category = 'Tất cả';
  let selectedStay;
  let modalOpener;

  function readList(key) {
    try {
      const list = JSON.parse(localStorage.getItem(key));
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch {
      alert('Trình duyệt chưa cho phép lưu dữ liệu. Vui lòng bật bộ nhớ cục bộ và thử lại.');
      return false;
    }
  }

  function currentOwner() {
    try {
      const account = JSON.parse(localStorage.getItem('moc-current-user'));
      return account && account.email ? account.email : '';
    } catch {
      return '';
    }
  }

  function price(amount) {
    return priceFormat.format(amount) + ' ₫';
  }

  // Dùng ngày địa phương để tránh lệch một ngày khi người dùng ở múi giờ khác UTC.
  function dateValue(date) {
    const pad = number => String(number).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function nextDay(value) {
    const date = new Date(value + 'T12:00:00');
    date.setDate(date.getDate() + 1);
    return dateValue(date);
  }

  function isDate(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(value || '') &&
      dateValue(new Date(value + 'T12:00:00')) === value;
  }

  function nights(start, end) {
    return Math.round((Date.parse(end) - Date.parse(start)) / 86400000);
  }

  function hasConflict(stayId, start, end) {
    return readList(bookingsKey).some(booking => booking.stayId === stayId &&
      start < booking.checkout && end > booking.checkin);
  }

  function normalizeCity(value) {
    return (value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/[\s_-]+/g, '');
  }

  const today = dateValue(new Date());
  const start = isDate(query.get('checkin')) && query.get('checkin') >= today ? query.get('checkin') : '';
  const end = isDate(query.get('checkout')) && query.get('checkout') > start && start ? query.get('checkout') : '';
  const guests = Math.max(1, Math.min(6, parseInt(query.get('guests'), 10) || 1));
  const destination = normalizeCity(query.get('destination'));

  function heartLabel(stay, saved) {
    return (saved ? 'Bỏ lưu ' : 'Lưu vào yêu thích ') + stay.name;
  }

  function card(stay, favorites) {
    const saved = favorites.includes(stay.id);
    return `<article class="stay-card">
      <div class="stay-photo">
        <button type="button" class="stay-open stay-image-link" data-id="${stay.id}" aria-label="Xem ${stay.name}">
          <img src="images/${stay.image}" alt="${stay.name}" loading="lazy">
        </button>
        <span class="stay-category-tag">${stay.type}</span>
        <button type="button" class="stay-heart" data-id="${stay.id}" aria-pressed="${saved}" aria-label="${heartLabel(stay, saved)}">${icon('heart', 19)}</button>
      </div>
      <div class="stay-card-body">
        <div class="stay-card-top">
          <button type="button" class="stay-title stay-open" data-id="${stay.id}">${stay.name}</button>
          <span class="stay-rating" aria-label="Điểm ${stay.rating} trên 5">${icon('star', 15)} ${stay.rating}</span>
        </div>
        <p class="stay-place">${icon('pin', 15)} ${stay.area}</p>
        <div class="stay-card-bottom"><span class="stay-price"><strong>${price(stay.price)}</strong> / đêm</span></div>
      </div>
    </article>`;
  }

  function renderStays() {
    const favorites = readList(favoritesKey);
    let matches = stays.filter(stay => {
      if (category !== 'Tất cả' && category !== stay.type) return false;
      if (!listingPage) return true;
      return (!savedOnly || favorites.includes(stay.id)) &&
        (!destination || normalizeCity(stay.city) === destination) &&
        stay.capacity >= guests && !(start && end && hasConflict(stay.id, start, end));
    });
    if (!listingPage && category === 'Tất cả') matches = matches.slice(0, 3);
    $('#listing-count').text(matches.length + ' chỗ nghỉ');
    if (matches.length) {
      $('#stay-grid').html(matches.map(stay => card(stay, favorites)).join(''));
    } else {
      const message = savedOnly && !favorites.length
        ? 'Chạm vào biểu tượng trái tim trên chỗ nghỉ bạn thích để lưu lại tại đây.'
        : 'Hãy thử đổi điểm đến, ngày nghỉ hoặc số khách.';
      $('#stay-grid').html(`<div class="stay-empty">${icon('house', 30)}
        <h2>${savedOnly && !favorites.length ? 'Bạn chưa lưu chỗ nghỉ nào' : 'Chưa tìm thấy chỗ nghỉ phù hợp'}</h2>
        <p>${message}</p><a href="products.html" class="listing-action">Xem tất cả chỗ nghỉ</a></div>`);
    }
  }

  $('[data-category]').on('click', function () {
    category = this.dataset.category;
    $('[data-category]').removeClass('active is-active').attr('aria-pressed', 'false');
    $(this).addClass('active is-active').attr('aria-pressed', 'true');
    renderStays();
  });

  $('#stay-grid').on('click', '.stay-heart', function () {
    const stay = stays.find(item => item.id === this.dataset.id);
    const favorites = readList(favoritesKey);
    const saved = !favorites.includes(stay.id);
    const updated = saved ? [...favorites, stay.id] : favorites.filter(id => id !== stay.id);
    if (!saveList(favoritesKey, updated)) return;
    $(this).attr({'aria-pressed': String(saved), 'aria-label': heartLabel(stay, saved)});
    if (savedOnly) renderStays();
  });

  // Chung một hộp thoại cho chi tiết chỗ nghỉ và danh sách đơn đã đặt.
  $('body').append(`<div class="modal fade stay-modal" id="stay-modal" tabindex="-1" aria-labelledby="stay-modal-title">
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content">
        <button type="button" class="stay-modal-close" data-bs-dismiss="modal" aria-label="Đóng">${icon('close', 20)}</button>
        <div class="modal-body" id="stay-modal-body"></div>
      </div>
    </div>
  </div>`);
  const modalElement = document.getElementById('stay-modal');
  const modal = new bootstrap.Modal(modalElement);
  const modalBody = $('#stay-modal-body');
  modalElement.addEventListener('hidden.bs.modal', () => {
    if (modalOpener && modalOpener.isConnected) modalOpener.focus();
  });

  function updateTotal() {
    const arrival = $('#book-in').val();
    const departure = $('#book-out').val();
    $('#book-out').attr('min', nextDay(arrival || today));
    $('#book-error').text('');
    $('#book-in, #book-out').each(function () { this.setCustomValidity(''); });
    if (!arrival || !departure || departure <= arrival || arrival < today) {
      $('#book-total').text('Chọn ngày để xem tổng tiền');
      return;
    }
    if (hasConflict(selectedStay.id, arrival, departure)) {
      const message = 'Chỗ nghỉ đã có người đặt trong thời gian này. Vui lòng chọn ngày khác.';
      $('#book-error').text(message);
      document.getElementById('book-out').setCustomValidity(message);
    }
    const count = nights(arrival, departure);
    $('#book-total').html(`<span>Tổng cộng · ${count} đêm</span><strong>${price(count * selectedStay.price)}</strong>`);
  }

  $('#stay-grid').on('click', '.stay-open', function () {
    modalOpener = this;
    selectedStay = stays.find(stay => stay.id === this.dataset.id);
    const stay = selectedStay;
    const arrival = start || today;
    const departure = end || nextDay(arrival);
    const guestOptions = Array.from({length: stay.capacity}, (_, i) =>
      `<option value="${i + 1}" ${i + 1 === guests ? 'selected' : ''}>${i + 1} khách</option>`).join('');
    modalBody.html(`<img class="stay-modal-photo" src="images/${stay.image}" alt="${stay.name}">
      <div class="stay-modal-info">
        <p class="stay-modal-meta">${icon('pin', 16)} ${stay.area} · ${stay.type}</p>
        <h2 id="stay-modal-title">${stay.name}</h2>
        <p>${stay.description}</p>
        <div class="stay-amenities"><span>${icon('wifi', 16)} Wi-Fi</span><span>${icon('users', 16)} Tối đa ${stay.capacity} khách</span><span>${stay.amenity}</span></div>
        <form class="stay-form" id="booking-form">
          <p class="stay-price"><strong>${price(stay.price)}</strong> / đêm</p>
          <div class="stay-form-grid">
            <label>Nhận phòng<input type="date" id="book-in" min="${today}" value="${arrival}" required></label>
            <label>Trả phòng<input type="date" id="book-out" min="${nextDay(arrival)}" value="${departure}" required></label>
            <label>Số khách<select id="book-guests">${guestOptions}</select></label>
          </div>
          <p class="stay-total" id="book-total" aria-live="polite"></p>
          <p class="stay-error" id="book-error" role="alert"></p>
          <button type="submit" class="stay-primary">Đặt phòng mô phỏng</button>
          <small class="stay-book-note">Đơn đặt thử được lưu trên trình duyệt của bạn.</small>
        </form>
      </div>`);
    modalBody.scrollTop(0);
    updateTotal();
    modal.show();
  });

  modalBody.on('input change', '#book-in, #book-out', function () {
    const arrival = $('#book-in').val();
    if (this.id === 'book-in' && arrival && $('#book-out').val() <= arrival) {
      $('#book-out').val(nextDay(arrival));
    }
    updateTotal();
  });

  modalBody.on('submit', '#booking-form', function (event) {
    event.preventDefault();
    updateTotal();
    if (!this.reportValidity()) return;
    const checkin = $('#book-in').val();
    const checkout = $('#book-out').val();
    const booking = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      stayId: selectedStay.id,
      owner: currentOwner(),
      checkin, checkout,
      guests: Number($('#book-guests').val()),
      total: nights(checkin, checkout) * selectedStay.price
    };
    if (!saveList(bookingsKey, [...readList(bookingsKey), booking])) return;
    modalBody.html(`<div class="stay-success" role="status">${icon('check', 32)}
      <h2 id="stay-modal-title">Đã lưu đơn đặt phòng</h2>
      <p>${selectedStay.name} · ${dateFormat.format(new Date(checkin + 'T12:00:00'))} – ${dateFormat.format(new Date(checkout + 'T12:00:00'))}</p>
      <p>Tổng tiền dự kiến <strong>${price(booking.total)}</strong></p>
      <button class="stay-primary" type="button" id="open-booking-list">Xem đơn đặt phòng</button></div>`);
    $('#open-booking-list').trigger('focus');
    renderStays();
  });

  function showBookings() {
    const owner = currentOwner();
    const mine = readList(bookingsKey).filter(booking => booking.owner === owner);
    const rows = mine.reverse().map(booking => {
      const stay = stays.find(item => item.id === booking.stayId);
      if (!stay || !isDate(booking.checkin) || !isDate(booking.checkout) || !/^[a-z0-9]+$/.test(booking.id)) return '';
      const arrival = dateFormat.format(new Date(booking.checkin + 'T12:00:00'));
      const departure = dateFormat.format(new Date(booking.checkout + 'T12:00:00'));
      return `<article class="booking-row"><img src="images/${stay.image}" alt="">
        <div><h3>${stay.name}</h3><p>${arrival} – ${departure} · ${Number(booking.guests)} khách</p>
        <strong>${price(Number(booking.total))}</strong></div>
        <button type="button" class="booking-cancel" data-id="${booking.id}">Hủy đơn</button></article>`;
    }).join('');
    modalBody.html(`<div class="stay-modal-info booking-list"><h2 id="stay-modal-title">Đơn đặt phòng</h2>
      ${rows || '<p>Bạn chưa có đơn đặt phòng nào.</p>'}</div>`);
    modalBody.scrollTop(0);
    modal.show();
  }

  $('#show-bookings').on('click', function () {
    modalOpener = this;
    showBookings();
  });
  modalBody.on('click', '#open-booking-list', showBookings);
  modalBody.on('click', '.booking-cancel', function () {
    const bookingId = this.dataset.id;
    if (!window.confirm('Bạn muốn hủy đơn đặt phòng này?')) return;
    if (!saveList(bookingsKey, readList(bookingsKey).filter(booking =>
      booking.id !== bookingId || booking.owner !== currentOwner()))) return;
    showBookings();
    renderStays();
  });

  if (listingPage) {
    const city = stays.find(stay => normalizeCity(stay.city) === destination);
    $('#destination').val(city ? city.city : '');
    $('#checkin').val(start).attr('min', today);
    $('#checkout').val(end).attr('min', nextDay(start || today));
    $('#guests').val(guests);
    $('#listing-submit').prepend(icon('search', 17) + ' ');
    $('#show-bookings').prepend(icon('calendar', 17) + ' ');
    if (savedOnly) {
      $('#listing-title').text('Chỗ nghỉ yêu thích');
      $('#saved-link').attr('href', 'products.html').text('Tất cả chỗ nghỉ');
      $('#listing-search').append('<input type="hidden" name="saved" value="1">');
    }
    $('#saved-link').prepend(icon(savedOnly ? 'house' : 'heart', 17) + ' ');

    function checkSearchDates() {
      const arrival = $('#checkin').val();
      const departure = $('#checkout').val();
      $('#checkin').prop('required', Boolean(departure));
      $('#checkout').attr('min', nextDay(arrival || today)).prop('required', Boolean(arrival));
    }
    $('#checkin, #checkout').on('input change', checkSearchDates);
    checkSearchDates();
    if (query.get('bookings') === '1') {
      modalOpener = document.getElementById('show-bookings');
      showBookings();
    }
  }
  renderStays();
});
