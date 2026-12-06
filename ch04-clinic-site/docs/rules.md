# 制作ルール（Figma `ルール` ページ変数と同期済み）

4-4節でのコントラスト検証（WCAG AA）とルール昇格を反映した最終値です。

## 色（CSSカスタムプロパティ）

- `--color-primary`: `#1F5E88`（白文字 6.97:1、`--color-pale` 上 6.15:1）
- `--color-primary-light`: `#D9E8F2`（診療案内カードアイコン枠・ラベル背景に使用。枠内アイコンは `--color-primary` `#1F5E88` で 5.56:1）
- `--color-mint`: `#3B7D6A`（白文字 4.85:1、白地・`--color-bg` 上のアクセントに使用。`--color-pale` 上では 4.29:1 で基準未満のため、予約帯の小見出し `.reserve .eyebrow` は `--color-primary` を使用）
- `--color-pale`: `#EBF2F5`
- `--color-bg`: `#F6F8F7`
- `--color-line`: `#DCE4E8`
- `--color-white`: `#FFFFFF`
- `--color-ink`: `#162B3A`（白地 14.58:1）
- `--color-muted`: `#556B7A`（初期値 `#6F8697` は白地 3.80:1・薄青地 3.35:1 で不合格だったため引き上げ。白地 5.57:1、`#F6F8F7` 地 5.22:1、`#EBF2F5` 地 4.92:1）

## 余白・角丸

- 余白：`8 / 16 / 24 / 40 / 64 / 96px`（`--space-1` 〜 `--space-6`）
- 角丸：`12 / 14 / 999px`（`--radius-s` / `--radius-m` / `--radius-pill`）
- コンテナ幅：`max-width: 1120px`（ヘッダー `.site-header .container` のみ `1280px`）

## 書体

- 本文（`--font-base`）：`"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Hiragino Sans", Meiryo, sans-serif`
- 見出し・ロゴ（`--font-heading`）：`"Zen Maru Gothic", "Hiragino Maru Gothic ProN", "Yu Gothic UI", "Noto Sans JP", "Hiragino Sans", Meiryo, sans-serif`（見出しは `letter-spacing: 0.03em〜0.04em`）
- 外部ネットワーク（Google Fontsなど）へ依存させない設計のため、端末にインストール済みの書体を優先し、未導入環境ではOS標準の丸ゴシック／ゴシック体へフォールバックする前提としています

## ブレイクポイント

- `1025px〜1200px`（狭めのPC幅）：ヘッダーの受付時間（`.header-hours`）を非表示にし、ロゴを `18px` へ縮小してナビの折り返しを防ぐ
- `max-width: 1024px`（タブレット幅）：グローバルナビをドロワーメニューへ切替、フッターを2カラム化
- `max-width: 900px`（タブレット縦向き）：写真付き2カラム（ヒーロー・メッセージ・医師紹介・院内環境）、予約2列、診療時間早見帯を1カラム化
- `max-width: 767px`（スマートフォン幅）：診療案内カードを1カラム化、ヘッダーCTAを非表示にし、画面下部に固定の「電話する」「WEB予約」バーを表示
