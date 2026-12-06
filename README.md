# webdesign-with-cc-sample

書籍『Claude CodeではじめるWebデザイン入門』のサンプルファイルです。本文の演習・実践で使うフォルダを、章の登場順に収録しています。

## 内容

| フォルダ | 対応する節 | 内容 |
| --- | --- | --- |
| `ch02-profile-site/` | 2-2　基本的な制作サイクルを体験する | 導入演習で使う1枚もののプロフィールページ。`index.html` が演習の開始地点、`example-result/` が演習を終えた状態の一例 |
| `ch02-ec-site/` | 2-3　ミニ実践：シンプルなECサイトを作る | ミニ実践の完成形。トップ＋商品詳細の2ページ構成の静的サイトで、`CLAUDE.md`・`DESIGN.md`・ムードボードなど本文で扱うコンテキストファイルも含む |
| `ch02-skill-compare/` | 2-6　Skillsで繰り返しの作業を制作ルール化する | frontend-design Skillのあり・なしだけを変えて、同一プロンプトから生成した2つの出力の比較 |
| `ch03-lp-site/` | 第3章　Claude Codeでデザイン判断を磨く | 第3章でレビューの題材にする、架空の業務プラットフォームSaaS「NAGARE」のランディングページ。ブリーフ・ムードボード・イラスト素材と、Claude Codeが生成した初稿、修正指示を順に適用した完成例と制作ルール（CLAUDE.md） |
| `ch04-clinic-site/` | 第4章　FigmaとClaude Codeを組み合わせる | 架空の内科・小児科クリニック「さくら台内科クリニック」のトップページ。ムードボード、要件・構造記述・トーン・ルールのメモ、ルールを反映した最終版の `index.html`、制作ログ |
| `ch05-corporate-site/` | 第5章　実践：0から制作ルールを持ったWebサイトをつくる | 架空の上場テック企業「NOVARC Inc.」のコーポレートサイト。要件・情報設計・トーン設計のメモ、ムードボード、初稿（`initial-draft/`）、`DESIGN.md`・`CLAUDE.md` を適用した最終版（トップ＋ニュース一覧）、公開前チェックの記録 |

各フォルダの詳しい使い方は、それぞれの `README.md` を参照してください。

## 使い方

gitに慣れている場合は、cloneで取得してください。

```bash
git clone https://github.com/kgsi/webdesign-with-cc-sample.git
```

慣れていない場合は、このページの「Code」ボタンから「Download ZIP」を選べば同じものが手に入ります。展開したフォルダは、書類フォルダなど自分が見つけやすい場所に置いてください。入手の手順は本書の2-1節で説明しています。

収録しているサイトはすべてビルド不要の静的HTMLです。`index.html` をブラウザで開くだけで表示できます。

## 注意

- AIの出力は同じ指示でも実行のたびに変わります。手元の結果が収録している例と違っていても問題ありません
- 演習でファイルが大きく壊れたときは、このリポジトリからコピーし直せば開始地点からやり直せます

## ライセンス

- このリポジトリのコードとドキュメントは [MIT License](./LICENSE) で提供します
- `ch02-ec-site/images/` の写真は [Unsplash](https://unsplash.com/) の素材で、[Unsplash License](https://unsplash.com/license) に従います。撮影者と出典の一覧は `ch02-ec-site/README.md` の「画像クレジット」に記載しています
- `ch05-corporate-site/images/` の写真7点と `ch05-corporate-site/moodboard.png` は、著作権・肖像権に配慮して著者が画像生成AI等で作成したオリジナル素材です（詳細は `ch05-corporate-site/images/README.md` に記載しています）
- `ch03-lp-site/images/` のイラストと `ch03-lp-site/moodboard/` のムードボードは、著者がAI画像生成で作成したものです
- `ch03-lp-site/example-result/index.html` のSNSアイコンとメニュー開閉ボタンのアイコンは [Bootstrap Icons](https://icons.getbootstrap.com/) v1.13.1 のSVGを埋め込んだもので、MIT Licenseで提供されています
- `ch04-clinic-site/images/` の写真は [ぱくたそ](https://www.pakutaso.com/) の素材で、[利用規約](https://www.pakutaso.com/userpolicy.html) に従います。規約で再配布が認められているSサイズを同梱しています。使う前に規約を読み、同意してください。クレジットと素材の一覧は同フォルダの `README.md` に記載しています
- `ch04-clinic-site/index.html` のアクセスの地図は [OpenStreetMap](https://www.openstreetmap.org/) の埋め込みです。地図データは © OpenStreetMap contributors で、[Open Database License](https://www.openstreetmap.org/copyright) で提供されています
- `ch02-skill-compare/with-skill/.claude/skills/frontend-design/` は [Anthropic公開のSkill](https://github.com/anthropics/skills) の実物で、Apache License 2.0 で提供されています（ライセンス全文を同フォルダに同梱）
