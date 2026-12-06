# NOVARC コーポレートサイト（第5章）

『Claude CodeではじめるWebデザイン入門』第5章「実践：0から制作ルールを持ったWebサイトをつくる」で制作する架空の上場テック企業コーポレートサイトです。

## 構成

| パス | 内容 |
|---|---|
| `index.html` | トップページ（9セクション・公開前チェック反映済みの完成版） |
| `news.html` | ニュース一覧（カテゴリ絞り込みタブ付き・5-5で追加） |
| `css/tokens.css` / `css/style.css` | 8色のデザイントークン・書体・余白・コンポーネントのスタイル（外部CSSフレームワーク不使用） |
| `js/main.js` | モバイル開閉メニュー・ニュースカテゴリ絞り込み（最小限のJS） |
| `favicon.svg` | 公開前チェックで追加したSVGファビコン |
| `DESIGN.md` / `CLAUDE.md` | 5-5で昇格させ、5-6のチェック結果を反映した小さなデザインシステムと制作ルール |
| `docs/` | 要件（`requirements.md`）、サイトマップ（`sitemap.md`）、構造記述（`wireframe.md`）、トーン設計（`tone.md`）、公開前チェック（`checklist.md`） |
| `moodboard.png` | 5-3で参考収集とトーン整理を経て作成したムードボード |
| `initial-draft/` | 5-4の初稿（Before比較用） |
| `images/` | 著作権・肖像権に配慮して画像生成AIで統一作成したオリジナル写真7点（詳細は `images/README.md`） |

## 開き方

ビルドツールも外部CSSフレームワークも使っていないため、`index.html` または `news.html` をそのままブラウザで開けます（ローカルサーバーを使う場合は `python3 -m http.server 8000`）。
