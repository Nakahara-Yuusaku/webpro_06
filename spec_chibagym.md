# 千葉県のクライミングジムシステム 開発者向け仕様書

## 1. 概要

千葉県内のクライミングジムの情報を管理するWebアプリケーションである．
ジムの一覧表示，詳細表示，新規登録，編集，削除（CRUD）ができる．

- プログラム本体：`report.js`（3つのシステムを1つのファイルにまとめている）
- 使用技術：Node.js，Express，EJS
- データの保存先：`report.js` 内の変数 `chibaclimbing_list`（配列）
- サーバのポート番号：8080

データはデータベースではなく変数に記録しているため，サーバを停止するとプログラム起動時の状態に戻る．

## 2. ファイル構成

| ファイル | 種類 | 役割 |
|---|---|---|
| `report.js` | プログラム | データ `chibaclimbing_list` と，`/chibagym` で始まるリソースの処理 |
| `views/chibagym.ejs` | テンプレート | 一覧画面 |
| `views/chibagym_detail.ejs` | テンプレート | 詳細画面 |
| `views/chibagym_edit.ejs` | テンプレート | 編集画面（フォーム） |
| `public/chibagym_new.html` | 静的ファイル | 新規登録画面（フォーム） |

新規登録画面は表示内容が変わらないため静的ファイル（html）とし，編集画面は選択したジムのデータを埋め込むためテンプレート（ejs）としている．

## 3. HTTPメソッドとリソース名一覧

`:number` は配列 `chibaclimbing_list` の番号（0から始まる）を表す．ジムIDとは異なるので注意すること．

| 機能 | HTTPメソッド | リソース名 | 応答 |
|---|---|---|---|
| 一覧表示 | GET | `/chibagym` | 一覧画面を表示 |
| 新規登録画面 | GET | `/chibagym/create` | `/public/chibagym_new.html` へリダイレクト |
| 詳細表示 | GET | `/chibagym/:number` | 詳細画面を表示 |
| 新規登録処理 | POST | `/chibagym` | データを追加して一覧画面を表示 |
| 編集画面 | GET | `/chibagym/edit/:number` | 編集画面を表示 |
| 更新処理 | POST | `/chibagym/update/:number` | データを更新して `/chibagym` へリダイレクト |
| 削除処理 | GET | `/chibagym/delete/:number` | データを削除して `/chibagym` へリダイレクト |

`/chibagym/create` は `/chibagym/:number` よりも前に記述する必要がある．後に記述すると，`create` が番号として扱われ，詳細表示の処理が実行されてしまう．

## 4. データ構造

変数 `chibaclimbing_list` は，ジム1件を表すオブジェクトの配列である．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | ジムID |
| name | 文字列 | ジム名 |
| city | 文字列 | 所在地（市区町村） |
| type | 文字列 | 壁の種類（「ボルダー」「リード」「両方」のいずれか） |

データの例：

```javascript
{ id:5, name:"Dボルダリングプラス海浜幕張", city:"千葉市美浜区", type:"両方" }
```

初期データとして9件を登録している．
一覧画面・詳細画面とも，すべての項目を表示する．

## 5. ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list
  list : 一覧 /chibagym
  detail : 詳細 /chibagym/#58;number
  create : 新規登録画面 /chibagym/create
  insert : 新規登録処理 POST /chibagym
  edit : 編集画面 /chibagym/edit/#58;number
  update : 更新処理 POST /chibagym/update/#58;number
  delete : 削除処理 /chibagym/delete/#58;number

  list --> detail : ジム名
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

### 6.1 一覧表示 GET /chibagym

- 処理：配列 `chibaclimbing_list` をテンプレート `chibagym.ejs` に `data` として渡す．
- 画面：ID・名前・所在地・壁の種類の表を表示する．ジム名は詳細表示（`/chibagym/番号`）へのリンクになっている．表の下に新規登録画面への「追加」リンクがある．
- 番号は，テンプレート内で 0 から順に数えた値をリンクに使っている．

### 6.2 新規登録画面 GET /chibagym/create

- 処理：`/public/chibagym_new.html` へリダイレクトする．
- 画面の入力項目：

| 入力項目 | name属性 | 入力方法 | 必須 |
|---|---|---|---|
| ジム名 | name | テキスト | ○ |
| 所在地 | city | テキスト | ○ |
| 壁の種類 | type | ラジオボタン（ボルダー／リード／両方，初期値はボルダー） | ― |

- 「登録」ボタンで `POST /chibagym` に送信する．

### 6.3 新規登録処理 POST /chibagym

- 受け取るパラメータ（リクエストボディ）：`name`，`city`，`type`
- 処理：
  1. `id` を `chibaclimbing_list.length + 1` とする．
  2. 4つの項目でオブジェクトを作り，`chibaclimbing_list.push()` で配列の最後に追加する．
- 応答：追加後の `chibaclimbing_list` で一覧画面（`chibagym.ejs`）を表示する．

### 6.4 詳細表示 GET /chibagym/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`chibaclimbing_list[number]` を取り出し，テンプレート `chibagym_detail.ejs` に `data` として，`number` を `id` として渡す．
- 画面：ID・名前・所在地・壁の種類を表示する．「編集」（`/chibagym/edit/番号`），「削除」（`/chibagym/delete/番号`），一覧へ戻るリンクがある．

### 6.5 編集画面 GET /chibagym/edit/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`chibaclimbing_list[number]` を取り出し，テンプレート `chibagym_edit.ejs` に `data` と `id` を渡す．
- 画面：新規登録画面と同じ入力項目に，現在の値を入れた状態で表示する．壁の種類のラジオボタンは，`data.type` と値が一致するものに `checked` を付ける．
- 「更新」ボタンで `POST /chibagym/update/番号` に送信する．

### 6.6 更新処理 POST /chibagym/update/:number

- 受け取るパラメータ：パスパラメータ `number`，リクエストボディ `name`，`city`，`type`
- 処理：`chibaclimbing_list[number]` の3項目を書き換える．`id` は変更しない．
- 応答：`/chibagym` へリダイレクトする．

### 6.7 削除処理 GET /chibagym/delete/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`chibaclimbing_list.splice(number, 1)` で，その番号のデータを1件削除する．削除した位置より後ろのデータは番号が1つずつ前に詰まる．
- 応答：`/chibagym` へリダイレクトする．
