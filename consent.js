document.addEventListener('DOMContentLoaded', () => {
  const banner = document.getElementById('cookieBanner');
  const dialog = document.getElementById('cookieDialog');
  const acceptBtn = document.getElementById('acceptCookies');
  const saveBtn = document.getElementById('saveCookiePrefs');
  const openBtns = document.querySelectorAll('[data-open-cookie="true"]');
  const storageKey = 'gs_cookie_notice_ack';

  const showBanner = () => {
    if (banner) banner.hidden = false;
  };

  const hideBanner = () => {
    if (banner) banner.hidden = true;
  };

  const savePreference = () => {
    localStorage.setItem(storageKey, 'accepted');
    hideBanner();
  };

  if (!localStorage.getItem(storageKey)) {
    showBanner();
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', savePreference);
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', (event) => {
      event.preventDefault();
      savePreference();
      dialog?.close();
    });
  }

  openBtns.forEach(button => {
    button.addEventListener('click', () => {
      if (dialog?.showModal) {
        dialog.showModal();
      }
    });
  });
});
