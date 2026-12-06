// ===== ドロワー（≤1080px のナビ） =====
const header = document.querySelector('.header');
const toggle = document.querySelector('.nav-toggle');
const gnav = document.getElementById('gnav');

function setMenu(open) {
  gnav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
gnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
// PC 幅に戻ったら閉じた状態に戻す
window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// ===== スクロールでヘッダーに影 =====
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== 事例の業種フィルタ（ARIA tablist） =====
const tabs = [...document.querySelectorAll('.tab')];
const cases = [...document.querySelectorAll('.case')];
const panel = document.getElementById('cases-panel');

function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
  const f = tab.dataset.filter;
  cases.forEach((c) => { c.hidden = !(f === 'all' || c.dataset.category === f); });
  panel.setAttribute('aria-labelledby', tab.id);
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab, false));
  tab.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    selectTab(tabs[(keys[e.key] + tabs.length) % tabs.length], true);
  });
});

// ===== スクロールリビール（動きを減らす設定ではスキップ） =====
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('.card, .case, .plan__box');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      el.classList.add('is-visible');
      // 終わったらクラスを外し、ホバーの transform と競合させない
      setTimeout(() => {
        el.classList.remove('reveal', 'is-visible');
        el.style.transitionDelay = '';
      }, 500);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 3) * 60}ms`;
    io.observe(el);
  });
}
