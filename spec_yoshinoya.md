# 吉野家メニューシステム 開発者向け仕様書

## 1. 概要

吉野家のメニューを管理するWebアプリケーションである．
メニューの一覧表示，詳細表示，新規登録，編集，削除（CRUD）ができる．

- プログラム本体：`report.js`（3つのシステムを1つのファイルにまとめている）
- 使用技術：Node.js，Express，EJS
- データの保存先：`report.js` 内の変数 `menu`（配列）
- サーバのポート番号：8080

データはデータベースではなく変数に記録しているため，サーバを停止するとプログラム起動時の状態に戻る．

## 2. ファイル構成

| ファイル | 種類 | 役割 |
|---|---|---|
| `report.js` | プログラム | データ `menu` と，`/yoshinoya` で始まるリソースの処理 |
| `views/yoshinoya.ejs` | テンプレート | 一覧画面 |
| `views/yoshinoya_detail.ejs` | テンプレート | 詳細画面 |
| `views/yoshinoya_edit.ejs` | テンプレート | 編集画面（フォーム） |
| `public/yoshinoya_new.html` | 静的ファイル | 新規登録画面（フォーム） |

新規登録画面は表示内容が変わらないため静的ファイル（html）とし，編集画面は選択したメニューのデータを埋め込むためテンプレート（ejs）としている．

## 3. HTTPメソッドとリソース名一覧

`:number` は配列 `menu` の番号（0から始まる）を表す．メニューIDとは異なるので注意すること．

| 機能 | HTTPメソッド | リソース名 | 応答 |
|---|---|---|---|
| 一覧表示 | GET | `/yoshinoya` | 一覧画面を表示 |
| 新規登録画面 | GET | `/yoshinoya/create` | `/public/yoshinoya_new.html` へリダイレクト |
| 詳細表示 | GET | `/yoshinoya/:number` | 詳細画面を表示 |
| 新規登録処理 | POST | `/yoshinoya` | データを追加して一覧画面を表示 |
| 編集画面 | GET | `/yoshinoya/edit/:number` | 編集画面を表示 |
| 更新処理 | POST | `/yoshinoya/update/:number` | データを更新して `/yoshinoya` へリダイレクト |
| 削除処理 | GET | `/yoshinoya/delete/:number` | データを削除して `/yoshinoya` へリダイレクト |

`/yoshinoya/create` は `/yoshinoya/:number` よりも前に記述する必要がある．後に記述すると，`create` が番号として扱われ，詳細表示の処理が実行されてしまう．

## 4. データ構造

変数 `menu` は，メニュー1件を表すオブジェクトの配列である．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | メニューID |
| name | 文字列 | メニュー名 |
| category | 文字列 | 分類（丼，定食，カレー，鍋膳，鰻など） |
| price | 数値 | 価格（円，税込） |
| limited | 文字列 | 販売区分（「通常」または「期間限定」） |

データの例：

```javascript
{ id:1, name:"牛丼", category:"丼", price:498, limited:"通常" }
```

初期データとして16件を登録している．
一覧画面には id・name・price を表示し，すべての項目は詳細画面で表示する．

## 5. ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list
  list : 一覧 /yoshinoya
  detail : 詳細 /yoshinoya/#58;number
  create : 新規登録画面 /yoshinoya/create
  insert : 新規登録処理 POST /yoshinoya
  edit : 編集画面 /yoshinoya/edit/#58;number
  update : 更新処理 POST /yoshinoya/update/#58;number
  delete : 削除処理 /yoshinoya/delete/#58;number

  list --> detail : メニュー名
  list --> create : 追加
  create --> insert : 登録
  insert --> list
  detail --> edit : 編集
  edit --> update : 更新
  update --> list : リダイレクト
  detail --> delete : 削除
  delete --> list : リダイレクト
```

詳細・新規登録・編集の各画面には，一覧へ戻るリンクがある（図では省略）．

## 6. リソース名ごとの機能の詳細

### 6.1 一覧表示 GET /yoshinoya

- 処理：配列 `menu` をテンプレート `yoshinoya.ejs` に `data` として渡す．
- 画面：ID・メニュー・価格の表を表示する．メニュー名は詳細表示（`/yoshinoya/番号`）へのリンクになっている．表の下に新規登録画面への「追加」リンクがある．
- 番号は，テンプレート内で 0 から順に数えた値をリンクに使っている．

### 6.2 新規登録画面 GET /yoshinoya/create

- 処理：`/public/yoshinoya_new.html` へリダイレクトする．
- 画面の入力項目：

| 入力項目 | name属性 | 入力方法 | 必須 |
|---|---|---|---|
| メニュー名 | name | テキスト | ○ |
| 分類 | category | テキスト | ○ |
| 価格 | price | 数値 | ○ |
| 販売区分 | limited | ラジオボタン（通常／期間限定，初期値は通常） | ― |

- 「登録」ボタンで `POST /yoshinoya` に送信する．

### 6.3 新規登録処理 POST /yoshinoya

- 受け取るパラメータ（リクエストボディ）：`name`，`category`，`price`，`limited`
- 処理：
  1. `id` を `menu.length + 1` とする．
  2. `price` を `Number()` で数値に変換する．
  3. 5つの項目でオブジェクトを作り，`menu.push()` で配列の最後に追加する．
- 応答：追加後の `menu` で一覧画面（`yoshinoya.ejs`）を表示する．

### 6.4 詳細表示 GET /yoshinoya/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`menu[number]` を取り出し，テンプレート `yoshinoya_detail.ejs` に `data` として，`number` を `id` として渡す．
- 画面：ID・メニュー・分類・価格・販売区分を表示する．「編集」（`/yoshinoya/edit/番号`），「削除」（`/yoshinoya/delete/番号`），一覧へ戻るリンクがある．

### 6.5 編集画面 GET /yoshinoya/edit/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`menu[number]` を取り出し，テンプレート `yoshinoya_edit.ejs` に `data` と `id` を渡す．
- 画面：新規登録画面と同じ入力項目に，現在の値を入れた状態で表示する．販売区分のラジオボタンは，現在の値と一致するものに `checked` を付ける．
- 「更新」ボタンで `POST /yoshinoya/update/番号` に送信する．

### 6.6 更新処理 POST /yoshinoya/update/:number

- 受け取るパラメータ：パスパラメータ `number`，リクエストボディ `name`，`category`，`price`，`limited`
- 処理：`menu[number]` の `name`，`category`，`price`（数値に変換），`limited` を書き換える．`id` は変更しない．
- 応答：`/yoshinoya` へリダイレクトする．

### 6.7 削除処理 GET /yoshinoya/delete/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`menu.splice(number, 1)` で，その番号のデータを1件削除する．削除した位置より後ろのデータは番号が1つずつ前に詰まる．
- 応答：`/yoshinoya` へリダイレクトする．
