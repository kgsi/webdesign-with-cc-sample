# さくら台内科クリニック 制作ルール

## 構成・技術
- 静的HTML（`index.html`）、CSS（`css/style.css`）、JavaScript（`js/main.js`）で構成する
- ビルドツールや外部CSSフレームワークは使わない
- 外部依存は Google Fonts（Plus Jakarta Sans / Noto Sans JP）のみ。画像・地図は外部URLに依存しない（地図は静的SVG）
- 画像は `images/` の4点のみ（hero / message / doctor / clinic-care）
- 構造は `docs/wireframe.md`（top-wireframe-v2）、仕様は `docs/requirements.md`、進捗は `docs/progress.md`

## 色・書体（`docs/rules.md` が正。`:root` 変数を使い、色の直書きは避ける）
- `--color-primary #1F5E88` / `--color-primary-light #D9E8F2` / `--color-mint #3B7D6A` / `--color-pale #EBF2F5` / `--color-bg #F6F8F7` / `--color-line #DCE4E8` / `--color-white #FFFFFF` / `--color-ink #162B3A`
- `--color-muted #556B7A`（旧 #6F8697 は WCAG AA 未達のため更新済み。戻さない）
- 和欧混植：font-family は Plus Jakarta Sans を先、Noto Sans JP を後に指定
- `font-feature-settings: "palt"` と `letter-spacing: -0.02em` は h1〜h3 のみ。本文には付けない
- 見出しは `.line`（display:block）で意味の切れ目に改行し、単語途中で折らない

## レスポンシブ
- ブレイクポイントは 1100px（ドロワー切替）/ 1024px（タブレット）/ 768px（CSS は `max-width: 1100px`・`1024px`・`767px`）
- 1100px以下：グローバルナビと電話はJSドロワー（aria-expanded、開くと×、ESCとリンククリックで閉じる）。ヘッダーはロゴ・WEB予約・44px開閉ボタンの1行
- 767px以下：画面下部に固定CTA（`.mobile-fixed-cta`「電話する」「WEB予約」）。フッター下部に固定バー分の余白を確保する
- FAQ折りたたみ・ドロワーは `<html class="js">`（head のインラインscript）が付く場合のみ有効。JS無効時は全表示

## モーション・アクセシビリティ
- ホバーは `180ms cubic-bezier(0.22, 1, 0.36, 1)`。必ず `prefers-reduced-motion: reduce` で抑制する
- 小さい文字でも AA（4.5:1）を満たす色の組み合わせにする

## 開発上の注意
- クラス名に `.env` で始まる語（例：`.environment`）を使わない（環境変数保護フックが誤検知する）。院内環境は `.facility`
