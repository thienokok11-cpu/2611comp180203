// Hai loại lời nhắn dùng chung biểu mẫu và được lưu trên máy người dùng.
$(function () {
  const form = document.getElementById('contact-form');
  const message = document.getElementById('contact-status');

  function fillFromAccount() {
    try {
      const user = JSON.parse(localStorage.getItem('moc-current-user'));
      if (user) {
        $('#contact-name').val(user.name);
        $('#contact-email').val(user.email);
      }
    } catch {
      // Khách vẫn có thể tự điền nếu trình duyệt chặn dữ liệu tài khoản.
    }
  }

  function setSubject() {
    if (location.hash === '#gop-y') $('#contact-subject').val('gop-y');
  }

  fillFromAccount();
  setSubject();
  $(window).on('hashchange', setSubject);

  $(form).on('submit', function (event) {
    event.preventDefault();
    const name = $('#contact-name').val().trim();
    const email = $('#contact-email').val().trim();
    const subject = $('#contact-subject').val();
    const content = $('#contact-content').val().trim();
    message.hidden = false;
    message.classList.remove('is-error');

    if (!name || !content) {
      message.classList.add('is-error');
      message.textContent = 'Bạn cần điền tên và nội dung lời nhắn.';
      document.getElementById(!name ? 'contact-name' : 'contact-content').focus();
      return;
    }

    try {
      const messages = JSON.parse(localStorage.getItem('moc-messages') || '[]');
      messages.push({ name, email, subject, content, createdAt: new Date().toISOString() });
      localStorage.setItem('moc-messages', JSON.stringify(messages));
      message.textContent = subject === 'gop-y'
        ? 'Cảm ơn bạn! Góp ý đã được lưu trên trình duyệt này.'
        : 'Lời nhắn của bạn đã được lưu trên trình duyệt này.';
      form.reset();
      fillFromAccount();
      setSubject();
    } catch {
      message.classList.add('is-error');
      message.textContent = 'Chưa thể lưu lời nhắn. Bạn hãy kiểm tra quyền lưu dữ liệu của trình duyệt rồi thử lại.';
    }
  });
});
