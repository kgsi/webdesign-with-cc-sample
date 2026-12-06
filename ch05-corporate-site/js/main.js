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

// ニュース一覧：カテゴリ絞り込み
(() => {
  const tabs = document.querySelectorAll('.filter-tab');
  const items = document.querySelectorAll('#news-list .news-item');
  const status = document.getElementById('filter-status');
  const pagination = document.querySelector('.pagination');
  if (!tabs.length || !items.length) return;

  const apply = (filter) => {
    let count = 0;
    items.forEach((item) => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.hidden = !show;
      if (show) count += 1;
    });
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.filter === filter)));
    if (status) status.textContent = count ? `${count}件を表示` : '該当する記事はありません';
    if (pagination) pagination.hidden = filter !== 'all';
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => apply(tab.dataset.filter)));
})();
