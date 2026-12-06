# さくら台内科クリニック 制作ルール

- ビルドツールや外部CSSフレームワークは使わず、静的HTML（`index.html`）、CSS（`css/style.css`）、必要に応じた最小限のJavaScript（`js/main.js`）で構成する
- 外部URLの画像や地図には依存せず、写真は `images/` の4点のみを使う
- 色は `docs/rules.md` のCSSカスタムプロパティ（`:root` 変数）を使い、カラーコードの直書きは避ける
- 構造は `docs/wireframe.md`、要件は `docs/requirements.md` を参照する
- 構造は `docs/wireframe.md`（Figma `top-wireframe-v2`）に従う。ヒーロー直下に診療時間の早見帯（`#hours`）がある
- 文字と背景の組み合わせは WCAG AA（4.5:1）を満たす。`--color-muted` は `#556B7A`。mint の文字は white・bg 上のみで、pale 上では primary を使う（詳細は `docs/rules.md`）
