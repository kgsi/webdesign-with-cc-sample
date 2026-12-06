# NOVARC デザインシステム

トップページ（`index.html`）で確定した判断を、下層ページへ引き継ぐための仕様。
値の正は `css/tokens.css`。ここは「なぜその値か」と「どう使うか」の説明。

## トーン

キーワード：信頼 / 先進性 / ミニマル / クール / 知性 / グローバル。
ネイビー基調のダーク面＋アクセント青。暖色は混ぜない。重いドロップシャドウは使わず、1px罫線と小さな角丸（4px）でまとめる。

## 色（8色のみ）

| トークン | 値 | 用途 |
|---|---|---|
| `--color-navy-950` | `#0B1320` | ヘッダー、フッター、ヒーロー暗幕、ネイビーボタン、ダーク面のカード |
| `--color-navy-900` | `#111B27` | TECHNOLOGY帯、ページ見出し帯、ライト面の本文色 |
| `--color-teal-900` | `#1F3537` | INVESTOR RELATIONS 帯（差し色） |
| `--color-slate-700` | `#334155` | ダーク面の罫線・枠線、灰地の英語ラベル |
| `--color-slate-500` | `#64748B` | **白地のみ**のキャプション・日付・英語ラベル |
| `--color-slate-200` | `#E2E8F0` | ダーク面の本文、ライト面の罫線、BUSINESS 等の灰地 |
| `--color-white` | `#FFFFFF` | ダーク面の見出し、ライト面の背景、カード面 |
| `--color-accent` | `#2563EB` | テキストリンク、タグ、矢印、アクティブ状態、主ボタン（ヘッダーのみ） |

### コントラスト（WCAG AA 4.5:1 以上が条件）

| 前景 / 背景 | 比 | 可否 |
|---|---|---|
| white / accent | 5.17 | OK（ボタン文字） |
| accent / white | 5.17 | OK |
| slate-500 / white | 4.76 | OK（白地のみ） |
| slate-700 / slate-200 | 8.40 | OK（灰地のラベル） |
| navy-900 / slate-200 | 14.08 | OK |
| slate-200 / navy-950 | 15.10 | OK |
| slate-200 / teal-900 | 10.50 | OK |
| accent / slate-200 | 4.19 | **NG**（灰地にアクセント文字を置かない） |
| accent / navy-950 | 3.60 | **NG**（ダーク面にアクセント文字を置かない） |
| slate-500 / slate-200 | 3.86 | **NG** |
| slate-500 / navy-950 | 3.91 | **NG** |

## 書体

- `--font-sans`: Inter ＋ Noto Sans JP（Google Fonts、400/500/700、`display=swap`）。各HTMLの `<head>` で同じ `<link>` を読み込む
- 本文 16px / 行間 1.8
- H1（ヒーロー）`clamp(38px, 9vw, 80px)` 太字、行間1.25
- H2（セクション）`clamp(24px, 3.4vw, 34px)`、行間1.4
- H3（カード）20px
- 英語ラベル（eyebrow）13px・太字・字間 .24em・大文字
- 日本語の見出しは文節ごとに `<span>`（`inline-block`）で包み、1文字だけの折り返しを防ぐ

## 余白・形・レイアウト

- 余白スケール：8 / 16 / 24 / 40 / 64 / 96px（`--space-1`〜`--space-6`）
- セクション上下余白：スマホ 64px、768px以上 96px
- コンテナ最大幅 1280px、左右余白とガターは 24px
- 角丸 4px、罫線 1px（ライト面は slate-200、ダーク面は slate-700）
- ブレークポイント：768px（2〜3カラム化）、1100px（ナビを横並び化）。確認幅は 390 / 768 / 1280px

## 部品

| 部品 | クラス | 仕様 |
|---|---|---|
| ネイビーボタン | `.btn.btn--navy` | ライト面の標準ボタン。navy-950 地・白文字。ホバーは slate-700 |
| 主ボタン | `.btn.btn--primary` | accent 地・白文字（ホバーは白地・navy-950 文字）。**ヘッダーの「お問い合わせ」専用** |
| 白ボタン / 白枠ボタン | `.btn--light` / `.btn--outline-light` | ダーク面・ヒーロー・IR 帯用 |
| 小ボタン | `.btn--sm` | 修飾子。カード内、ヘッダー用 |
| テキストリンク | `.link-arrow` | accent・太字・「→」付き。白地のみ |
| タグ | `.tag` | accent の1px枠＋accent文字、文字幅ぴったり（`justify-self: start`）。白地のみ |
| カード（ダーク） | `.card.card--dark` | navy-950 地・slate-700 枠。`.card__num`（01〜）を上に置く |
| カード（ライト） | `.card.card--light` | 白地・slate-200 枠・16:9 写真＋本文 |
| 2カラム | `.split` / `.split--reverse` | 写真4:3＋本文。左右反転は DOM 順で行う |
| 見出しブロック | `.section-head` | eyebrow ＋ H2 ＋ リード |
| ページ見出し帯 | `.page-head` | 下層ページ先頭。navy-900 地・eyebrow ＋ H1 |
| ニュース行 | `.news-item` | 日付・タグ・タイトルを1px罫線で区切る |
| カテゴリタブ | `.filter-tabs` / `.filter-tab` | `<button aria-pressed>`。アクティブは accent の下線。狭い画面では折り返し、横スクロールにしない |
| ページネーション | `.pagination` | 現在ページは navy-950 地・白文字。カテゴリ絞り込み時は非表示 |

## 共通パーツ（全ページで同一）

- `<head>`：favicon（`favicon.svg`）・OGP 一式（公開前に `og:image`/`og:url` を絶対URLへ）・Google Fonts → `css/tokens.css` → `css/style.css` → `js/main.js`（defer）
- ヘッダー・フッターは `index.html` の内容をそのままコピーする。ただし下層ページではページ内リンクを `index.html#about` の形にし、現在ページのリンクに `aria-current="page"` を付ける
- 採用情報は `#`、お問い合わせは `#`（実装しない）

## アクセシビリティ

- 画像は意味のある `alt`、装飾の番号や矢印は `aria-hidden="true"`
- フォーカスリング（accent 2px）を消さない
- `prefers-reduced-motion` でアニメーションを止める
- タップ領域は 40px 以上を目安にする
