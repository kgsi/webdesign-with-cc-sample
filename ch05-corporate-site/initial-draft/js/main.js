// モバイルメニューの開閉
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('global-nav');
  if (!toggle || !nav) return;

  const label = toggle.querySelector('.visually-hidden');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (label) label.textContent = open ? 'メニューを閉じる' : 'メニューを開く';
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // リンクを押したら閉じる
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Esc で閉じてボタンにフォーカスを戻す
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // PC幅に広がったら状態をリセット
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
})();
