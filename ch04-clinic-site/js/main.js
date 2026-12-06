// FAQ アコーディオン
// JS が動く場合だけ .is-enhanced を付けて閉じた状態にする（JS無効時は回答が常に見える）
(function () {
  var faq = document.querySelector('.faq');
  if (!faq) return;
  faq.classList.add('is-enhanced');

  faq.querySelectorAll('.faq-q').forEach(function (button) {
    var panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;

    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('is-open', !open);
    });
  });
})();

// ドロワーメニュー（1100px以下）
// JS が動く場合だけ .is-enhanced を付けて開閉式にする（JS無効時はメニューが常時表示）
(function () {
  var header = document.querySelector('.site-header');
  var toggle = header && header.querySelector('.menu-toggle');
  var menu = document.getElementById('site-menu');
  if (!header || !toggle || !menu) return;

  header.classList.add('is-enhanced');
  var desktop = window.matchMedia('(min-width: 1101px)');

  function setOpen(open, returnFocus) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    header.classList.toggle('is-menu-open', open);
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // メニュー内のリンクをクリックしたら閉じる
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // ESC で閉じてボタンにフォーカスを戻す
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });

  // メニュー外クリックで閉じる
  document.addEventListener('click', function (e) {
    if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) {
      setOpen(false);
    }
  });

  // PC幅に戻ったら状態をリセット
  desktop.addEventListener('change', function (e) {
    if (e.matches) setOpen(false);
  });
})();
