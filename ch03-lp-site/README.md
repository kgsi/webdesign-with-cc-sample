# NAGARE ランディングページ（第3章）

第3章「Claude Codeでデザイン判断を磨く」でレビューと改善の題材にする、架空の業務プラットフォームSaaS「NAGARE」のランディングページです。

## 構成

| ファイル | 内容 |
| --- | --- |
| `BRIEF.md` | 生成時にClaude Codeへ渡すブリーフ（目的・ターゲット・トーン・構成・素材・技術条件） |
| `images/` | LPで使うイラスト素材9点 |
| `index.html`・`css/style.css`・`js/main.js` | `BRIEF.md` と `images/` だけからClaude Codeが一発生成した初稿。第3章の開始地点 |
| `example-result/` | 3-1節から3-5節の修正指示を順に適用した完成例（表示確認用にイラスト素材9点も同梱） |
| `example-result/CLAUDE.md` | 3-6節で、繰り返し使う判断を書き出した制作ルール |

`index.html` は、ムードボードを渡さずに `BRIEF.md` とイラスト素材だけでClaude Codeに生成させた初稿のままです。第3章では、この初稿を「構図と余白」「タイポグラフィと階層」「配色とコントラスト」「コンポーネント」「レスポンシブと動き」の5段階で段階的に引き上げていきます。演習でファイルが大きく壊れたときは、このフォルダからコピーし直せば開始地点からやり直せます。

`example-result/CLAUDE.md` は、Claude Codeを `example-result/` で起動したときに最初から読み込まれます。`ch03-lp-site/` で起動したときは、Claude Codeが `example-result/` の中のファイルを開くまで読み込まれません。

## 開き方

`index.html`（または `example-result/index.html`）をブラウザで開くだけで表示できます。フォントはGoogle Fontsから読み込むため、初回表示時のみネット接続が必要です。

## 画像・アイコンのクレジット

`images/` のイラスト9点は、著者がAI画像生成で作成したオリジナル素材です。`example-result/index.html` のアイコン類はインラインSVGとして記述しています。
