# レポート用システムの設計

レポートでは，京葉線システム（keiyo2）と同じ作りのWebアプリケーションを3つ開発する．
データはすべて app5.js 内の変数に記録する．

| No. | システム名 | リソース名 | データの変数名 |
|---|---|---|---|
| 1 | 吉野家メニューシステム | /yoshinoya | menu |
| 2 | スポーツクライミング日本代表システム | /japanclimber | climber_list |
| 3 | 千葉県のクライミングジムシステム | /chibagym | chibaclimbing_list |

## 共通仕様

### リソース名（3システムで統一）

`〇〇` の部分に，各システムのリソース名（yoshinoya / japanclimber / chibagym）が入る．
`:number` は配列の番号（0から始まる）を表す．

| 機能 | 表示・フォーム | 実際の処理 |
|---|---|---|
| 一覧 | get /〇〇 | |
| 新規登録 | get /〇〇/create | post /〇〇 |
| 詳細表示 | get /〇〇/:number | |
| 削除 | 詳細表示のページから実行 | get /〇〇/delete/:number |
| 編集・更新 | get /〇〇/edit/:number | post /〇〇/update/:number |

### ページ遷移（3システムで統一）

- 一覧 → 名前をクリック → 詳細
- 一覧 → 「追加」 → 新規登録フォーム → 登録 → 一覧
- 詳細 → 「編集」 → 編集フォーム → 更新 → 一覧
- 詳細 → 「削除」 → 削除処理 → 一覧
- 詳細・新規登録・編集の各ページから一覧に戻れる

### 使用するファイル（〇〇はリソース名）

| ファイル | 役割 |
|---|---|
| app5.js | データの変数と，各リソース名の処理 |
| views/〇〇.ejs | 一覧 |
| views/〇〇_detail.ejs | 詳細 |
| views/〇〇_edit.ejs | 編集フォーム |
| public/〇〇_new.html | 新規登録フォーム |

---

## システム1：吉野家メニューシステム

### 対象

吉野家のメニューを一覧で表示し，価格やカロリーなどの詳細を確認できるシステム．
メニューの追加・変更・削除もできる．

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | メニューID |
| name | 文字列 | メニュー名 |
| category | 文字列 | 分類（牛丼，定食，カレー，サイドメニューなど） |
| size | 文字列 | サイズ（並盛，大盛など） |
| price | 数値 | 価格（円，税込） |
| calorie | 数値 | カロリー（kcal） |
| limited | 文字列 | 販売区分（通常，期間限定） |

一覧には id・name・price を表示し，その他の項目は詳細で表示する．

### ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list : ランディング
  list : 一覧 /yoshinoya
  detail : 詳細 /yoshinoya/番号
  create : 新規登録 /yoshinoya/create
  insert : 新規登録処理 post /yoshinoya
  edit : 編集 /yoshinoya/edit/番号
  update : 更新処理 post /yoshinoya/update/番号
  delete : 削除処理 /yoshinoya/delete/番号

  list --> detail : メニュー名
  detail --> list : 一覧に戻る
  list --> create : 追加
  create --> insert : 登録
  insert --> list
  detail --> edit : 編集
  edit --> update : 更新
  update --> list : リダイレクト
  detail --> delete : 削除
  delete --> list : リダイレクト
```

---

## システム2：スポーツクライミング日本代表システム

### 対象

スポーツクライミング日本代表選手を一覧で表示し，種目や所属，主な成績などの詳細を確認できるシステム．
選手の追加・変更・削除もできる．

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | 選手ID |
| name | 文字列 | 選手名 |
| category | 文字列 | 競技カテゴリ（男子，女子） |
| discipline | 文字列 | 種目（ボルダー&リード，スピードなど） |
| hometown | 文字列 | 出身地 |
| affiliation | 文字列 | 所属 |
| achievement | 文字列 | 主な成績 |

一覧には id・name・discipline を表示し，その他の項目は詳細で表示する．

### ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list : ランディング
  list : 一覧 /japanclimber
  detail : 詳細 /japanclimber/番号
  create : 新規登録 /japanclimber/create
  insert : 新規登録処理 post /japanclimber
  edit : 編集 /japanclimber/edit/番号
  update : 更新処理 post /japanclimber/update/番号
  delete : 削除処理 /japanclimber/delete/番号

  list --> detail : 選手名
  detail --> list : 一覧に戻る
  list --> create : 追加
  create --> insert : 登録
  insert --> list
  detail --> edit : 編集
  edit --> update : 更新
  update --> list : リダイレクト
  detail --> delete : 削除
  delete --> list : リダイレクト
```

---

## システム3：千葉県のクライミングジムシステム

### 対象

千葉県内のクライミングジムを一覧で表示し，場所や料金，営業時間などの詳細を確認できるシステム．
ジムの追加・変更・削除もできる．

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | ジムID |
| name | 文字列 | ジム名 |
| city | 文字列 | 所在地（市区町村） |
| station | 文字列 | 最寄り駅 |
| type | 文字列 | 壁の種類（ボルダー，リード，両方） |
| price | 数値 | 一般の1日利用料金（円） |
| hours | 文字列 | 営業時間 |

一覧には id・name・city を表示し，その他の項目は詳細で表示する．

### ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list : ランディング
  list : 一覧 /chibagym
  detail : 詳細 /chibagym/番号
  create : 新規登録 /chibagym/create
  insert : 新規登録処理 post /chibagym
  edit : 編集 /chibagym/edit/番号
  update : 更新処理 post /chibagym/update/番号
  delete : 削除処理 /chibagym/delete/番号

  list --> detail : ジム名
  detail --> list : 一覧に戻る
  list --> create : 追加
  create --> insert : 登録
  insert --> list
  detail --> edit : 編集
  edit --> update : 更新
  update --> list : リダイレクト
  detail --> delete : 削除
  delete --> list : リダイレクト
```

※ mermaid の状態名の説明には「:」を書けないため，図では `:number` を「番号」と表記している．
