// モバイル用ハンバーガーメニューの開閉
const toggle = document.querySelector('.nav-toggle');
const gnav = document.getElementById('gnav');

toggle.addEventListener('click', () => {
  const open = gnav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

// メニュー内リンクをクリックしたら閉じる
gnav.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    gnav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});
