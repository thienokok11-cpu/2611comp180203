// Tài khoản của đồ án chỉ hoạt động trong trình duyệt hiện tại.
$(function () {
  const accountsKey = 'moc-accounts';
  const currentKey = 'moc-current-user';

  function accounts() {
    return JSON.parse(localStorage.getItem(accountsKey) || '[]');
  }

  function currentUser() {
    try {
      return JSON.parse(localStorage.getItem(currentKey));
    } catch {
      return null;
    }
  }

  function showMessage(text, isError = false) {
    $('#account-message').text(text).toggleClass('is-error', isError).prop('hidden', false);
  }

  function showView() {
    const user = currentUser();
    const hash = location.hash;
    let panel = '#login-form';
    let title = 'Đăng nhập';
    let intro = 'Chào bạn trở lại với Mộc Stay.';

    if (user && hash === '#doi-mat-khau') {
      panel = '#password-form';
      title = 'Đổi mật khẩu';
      intro = 'Nhập mật khẩu hiện tại và chọn mật khẩu mới.';
    } else if (user) {
      panel = '#account-details';
      title = 'Tài khoản của bạn';
      intro = 'Chào ' + user.name + '!';
      $('#profile-name').text(user.name);
      $('#profile-email').text(user.email);
    } else if (hash === '#dang-ky') {
      panel = '#register-form';
      title = 'Đăng ký';
      intro = 'Tạo tài khoản dùng thử trên trình duyệt của bạn.';
    } else if (hash === '#doi-mat-khau') {
      intro = 'Đăng nhập để đổi mật khẩu của bạn.';
    }

    $('#account-title').text(title);
    $('#account-intro').text(intro);
    $('#guest-options').prop('hidden', Boolean(user));
    $('.account-tabs a').removeAttr('aria-current');
    $(panel === '#register-form' ? '#register-tab' : '#login-tab').attr('aria-current', 'page');
    $('#login-form, #register-form, #password-form, #account-details, #account-message').prop('hidden', true);
    $(panel).prop('hidden', false);
  }

  // Mỗi tài khoản có một salt riêng. Chỉ lưu giá trị băm, không lưu mật khẩu đã nhập.
  async function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('Hãy mở website bằng HTTPS hoặc localhost để dùng chức năng tài khoản.');
    }
    const bytes = new TextEncoder().encode(password);
    const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, ['deriveBits']);
    const options = { name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(salt), iterations: 210000 };
    const hash = await crypto.subtle.deriveBits(options, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(hash)));
  }

  function signIn(user) {
    localStorage.setItem(currentKey, JSON.stringify({ name: user.name, email: user.email }));
    if (location.hash !== '#doi-mat-khau') location.hash = 'tai-khoan';
    location.reload();
  }

  async function register() {
    const name = $('#register-name').val().trim();
    const email = $('#register-email').val().trim().toLowerCase();
    const password = $('#register-password').val();
    if (!name) return showMessage('Bạn cần nhập tên hiển thị.', true);
    if (password !== $('#register-confirm').val()) {
      return showMessage('Hai mật khẩu chưa trùng nhau. Bạn hãy nhập lại.', true);
    }
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await hashPassword(password, salt);
    const users = accounts();
    if (users.some(user => user.email === email)) {
      return showMessage('Email này đã được đăng ký trên trình duyệt. Bạn có thể đăng nhập.', true);
    }
    const user = { name, email, salt, hash };
    users.push(user);
    localStorage.setItem(accountsKey, JSON.stringify(users));
    signIn(user);
  }

  async function login() {
    const email = $('#login-email').val().trim().toLowerCase();
    const user = accounts().find(item => item.email === email);
    if (!user || await hashPassword($('#login-password').val(), user.salt) !== user.hash) {
      return showMessage('Email hoặc mật khẩu chưa đúng.', true);
    }
    signIn(user);
  }

  async function changePassword() {
    const signedIn = currentUser();
    const user = signedIn && accounts().find(item => item.email === signedIn.email);
    if (!user) return showMessage('Bạn cần đăng nhập lại.', true);
    const oldHash = await hashPassword($('#old-password').val(), user.salt);
    if (oldHash !== user.hash) return showMessage('Mật khẩu hiện tại chưa đúng.', true);

    const password = $('#new-password').val();
    if (password !== $('#confirm-password').val()) {
      return showMessage('Hai mật khẩu mới chưa trùng nhau.', true);
    }
    if (password === $('#old-password').val()) {
      return showMessage('Bạn hãy chọn mật khẩu khác với mật khẩu hiện tại.', true);
    }

    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await hashPassword(password, salt);
    const users = accounts();
    const record = users.find(item => item.email === user.email);
    if (!record || record.hash !== oldHash || currentUser()?.email !== user.email) {
      return showMessage('Tài khoản vừa thay đổi. Bạn hãy đăng nhập lại để tiếp tục.', true);
    }
    record.salt = salt;
    record.hash = hash;
    localStorage.setItem(accountsKey, JSON.stringify(users));
    document.getElementById('password-form').reset();
    showMessage('Đã đổi mật khẩu. Bạn có thể dùng mật khẩu mới cho lần đăng nhập tiếp theo.');
  }

  async function submitForm(event, action) {
    event.preventDefault();
    const button = $(event.currentTarget).find('button[type="submit"]');
    button.prop('disabled', true);
    try {
      await action();
    } catch (error) {
      const message = error.message.startsWith('Hãy mở website')
        ? error.message
        : 'Không thể lưu hoặc đọc tài khoản. Bạn hãy kiểm tra quyền lưu dữ liệu của trình duyệt.';
      showMessage(message, true);
    } finally {
      button.prop('disabled', false);
    }
  }

  $('#login-form').on('submit', event => submitForm(event, login));
  $('#register-form').on('submit', event => submitForm(event, register));
  $('#password-form').on('submit', event => submitForm(event, changePassword));
  $('#logout-button').on('click', function () {
    localStorage.removeItem(currentKey);
    location.hash = 'dang-nhap';
    location.reload();
  });
  $(window).on('hashchange', showView);
  $(window).on('storage', function (event) {
    if (event.originalEvent.key === currentKey) location.reload();
  });
  showView();
});
