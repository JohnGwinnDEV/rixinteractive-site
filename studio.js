(() => {
  const button = document.querySelector('.mast button');
  const nav = document.getElementById('site-menu');
  const compact = matchMedia('(max-width: 920px)');
  function expand(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close ×' : 'Menu ☰';
  }
  function layout() {
    button.hidden = !compact.matches;
    expand(false);
  }
  layout();
  compact.addEventListener('change', layout);
  button.onclick = () => expand(button.getAttribute('aria-expanded') !== 'true');
  nav.onclick = () => expand(false);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      expand(false);
      button.focus();
    }
  });
})();
