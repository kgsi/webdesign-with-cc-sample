(() => {
  'use strict';

  /* ---- ヘッダーの開閉メニュー ---- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('gnav');
  if (toggle && nav) {
    const mq = window.matchMedia('(max-width: 960px)');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    };
    // 閉じている間は中のリンクをキーボードで辿れないようにする
    const syncInert = () => { nav.inert = mq.matches && !nav.classList.contains('is-open'); };
    syncInert();

    toggle.addEventListener('click', () => {
      setOpen(!nav.classList.contains('is-open'));
      syncInert();
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) { setOpen(false); syncInert(); }
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !e.target.closest('.header')) { setOpen(false); syncInert(); }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false); syncInert(); toggle.focus();
      }
    });
    mq.addEventListener('change', () => { setOpen(false); syncInert(); });
  }

  /* ---- 導入事例の業種フィルター ---- */
  const buttons = document.querySelectorAll('.filter__btn');
  const cards = document.querySelectorAll('#case-grid [data-category]');
  const status = document.getElementById('filter-status');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      cards.forEach((card) => {
        const match = key === 'all' || card.dataset.category === key;
        card.hidden = !match;
        card.classList.remove('is-entering');
        if (match) {
          shown += 1;
          void card.offsetWidth; // アニメーションを再生し直す
          card.classList.add('is-entering');
        }
      });
      if (status) status.textContent = `${btn.textContent.trim()}：${shown}件の事例を表示しています`;
    });
  });
  cards.forEach((card) => card.addEventListener('animationend', () => card.classList.remove('is-entering')));
})();
