# トップページ 構造記述

5-2の成果物。12カラムグリッド（コンテナ最大幅1280px、左右余白は広く取り、ガター24px）を前提に、各セクションの役割と配置を言葉で整理したもの。

1. ヘッダー（header）：濃いネイビー地＋下端1px罫線。左にロゴ「NOVARC」、中央〜右にナビ7項目、右端に「JP / EN」と「お問い合わせ」ボタン。1100px未満はハンバーガーボタンで開閉するメニュー
2. ヒーロー（hero）：全幅の背景写真（`images/hero.jpg`）に濃いネイビーの暗幕を重ね、左寄りに英語ラベル「NOVARC Inc.」、H1「信頼を、デザインする。」、リード文、ボタン2つ（「事業を見る」「企業情報」）
3. NEWS（#news）：白地。左に見出し、右に「一覧を見る →（news.html）」。最新記事4件（日付・タグ・タイトル）を1px罫線で区切る
4. TECHNOLOGY（#technology）：ダークネイビー地。英語ラベル＋H2「未来を支えるテクノロジー」＋1文リード。上部に21:9のビジュアル写真（`images/technology.jpg`）1枚、下に3列のテキストカード（見出し・説明・矢印）
5. ABOUT US（#about）：白地。左に写真（`images/about.jpg`）、右に英語ラベル＋H2「技術と人で、社会に新たな価値を。」＋本文2段落＋「企業情報を見る」ボタン
6. BUSINESS（#business）：淡いグレー地。英語ラベル＋H2「事業領域」＋1文リード。下に白カード3列（`images/business-datacenter.jpg`、`images/business-network.jpg`、`images/business-energy.jpg`）
7. SUSTAINABILITY（#sustainability）：白地。ABOUT USの左右反転。左にテキスト＋「取り組みを見る」ボタン、右に写真（`images/sustainability.jpg`）
8. INVESTOR RELATIONS（#ir）：深いティール地。左に英語ラベル＋H2「IR情報」＋リード＋白枠ボタン、右にIR資料リンクリスト4件（決算短信、有価証券報告書、株主総会、IRカレンダー）
9. フッター（footer）：濃いネイビー地＋上端1px罫線。左にロゴと1行説明、右にサイトマップ（8項目）。下段にコピーライトとSNSラインアイコン3つ（X、LinkedIn、YouTube）

## レスポンシブの畳み方

- 1100px未満：グローバルナビをハンバーガーボタンによる開閉メニューへ切り替える
- 768px未満：3列カードと2カラムを1列の縦積みへ畳む（ABOUT USは写真→本文、SUSTAINABILITYはDOM順の本文→写真）
- 確認幅はスマートフォン（390px）、タブレット（768px）、PC（1280px）の3つとする
