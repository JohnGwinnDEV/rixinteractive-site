(() => {
  'use strict';
  const key = 'rix:analytics:v1';
  const id = 'G-R138PHHMTL';
  const panel = document.getElementById('rix-choice');
  const settings = document.getElementById('rix-settings');
  let active = false;

  function readChoice() {
    try { return localStorage.getItem(key); }
    catch { return null; }
  }

  function enable() {
    if (active) return;
    active = true;
    const queue = window.dataLayer = window.dataLayer || [];
    function gtag() { queue.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag = gtag;
    gtag('js', new Date());
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
    document.head.appendChild(tag);
  }

  function apply(choice) {
    if (choice === 'yes') enable();
    else if (active) {
      window['ga-disable-' + id] = true;
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      let cookies = '';
      try { cookies = document.cookie; } catch { /* Cookies blocked. */ }
      for (const item of cookies.split(';')) {
        const name = item.split('=')[0].trim();
        if (!/^_ga($|_)/.test(name)) continue;
        for (const domain of ['', '; Domain=rixinteractive.com']) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
      // Unload previously activated tags, even if preferences cannot be saved.
      location.reload();
      return;
    }
    panel.hidden = choice === 'yes' || choice === 'no';
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    settings.textContent = 'Analytics settings' + (panel.hidden ? (active ? ' (on)' : ' (off)') : '');
  }

  settings.hidden = false;
  settings.onclick = () => {
    panel.hidden = !panel.hidden;
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) panel.focus();
  };
  for (const button of panel.querySelectorAll('button')) {
    button.onclick = () => {
      const choice = button.value;
      try { localStorage.setItem(key, choice); }
      catch { /* Use this page's choice when storage is blocked. */ }
      apply(choice);
      settings.focus({ preventScroll: true });
    };
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(readChoice());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(readChoice());
  });
  apply(readChoice());
})();
