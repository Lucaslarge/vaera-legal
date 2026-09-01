(function () {
  var cfg = window.VAERA_CONFIG || {};

  document.querySelectorAll('[data-app-store-link]').forEach(function (el) {
    el.setAttribute('href', cfg.APP_STORE_URL || '#');
  });

  document.querySelectorAll('[data-support-email]').forEach(function (el) {
    var email = cfg.SUPPORT_EMAIL || '';
    el.setAttribute('href', 'mailto:' + email);
    if (el.hasAttribute('data-fill-text')) el.textContent = email;
  });
})();
