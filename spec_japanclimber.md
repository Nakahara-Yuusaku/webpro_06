# スポーツクライミング日本代表システム 開発者向け仕様書

## 1. 概要

スポーツクライミング日本代表選手の情報を管理するWebアプリケーションである．
選手の一覧表示，詳細表示，新規登録，編集，削除（CRUD）ができる．

- プログラム本体：`report.js`（3つのシステムを1つのファイルにまとめている）
- 使用技術：Node.js，Express，EJS
- データの保存先：`report.js` 内の変数 `climber_list`（配列）
- サーバのポート番号：8080

データはデータベースではなく変数に記録しているため，サーバを停止するとプログラム起動時の状態に戻る．

## 2. ファイル構成

| ファイル | 種類 | 役割 |
|---|---|---|
| `report.js` | プログラム | データ `climber_list` と，`/japanclimber` で始まるリソースの処理 |
| `views/japanclimber.ejs` | テンプレート | 一覧画面 |
| `views/japanclimber_detail.ejs` | テンプレート | 詳細画面 |
| `views/japanclimber_edit.ejs` | テンプレート | 編集画面（フォーム） |
| `public/japanclimber_new.html` | 静的ファイル | 新規登録画面（フォーム） |

新規登録画面は表示内容が変わらないため静的ファイル（html）とし，編集画面は選択した選手のデータを埋め込むためテンプレート（ejs）としている．

## 3. HTTPメソッドとリソース名一覧

`:number` は配列 `climber_list` の番号（0から始まる）を表す．選手IDとは異なるので注意すること．

| 機能 | HTTPメソッド | リソース名 | 応答 |
|---|---|---|---|
| 一覧表示 | GET | `/japanclimber` | 一覧画面を表示 |
| 新規登録画面 | GET | `/japanclimber/create` | `/public/japanclimber_new.html` へリダイレクト |
| 詳細表示 | GET | `/japanclimber/:number` | 詳細画面を表示 |
| 新規登録処理 | POST | `/japanclimber` | データを追加して一覧画面を表示 |
| 編集画面 | GET | `/japanclimber/edit/:number` | 編集画面を表示 |
| 更新処理 | POST | `/japanclimber/update/:number` | データを更新して `/japanclimber` へリダイレクト |
| 削除処理 | GET | `/japanclimber/delete/:number` | データを削除して `/japanclimber` へリダイレクト |

`/japanclimber/create` は `/japanclimber/:number` よりも前に記述する必要がある．後に記述すると，`create` が番号として扱われ，詳細表示の処理が実行されてしまう．

## 4. データ構造

変数 `climber_list` は，選手1人を表すオブジェクトの配列である．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | 選手ID |
| name | 文字列 | 選手名 |
| category | 文字列 | 性別（「男子」または「女子」） |
| discipline | 文字列 | 主な種目（「ボルダー」「リード」「スピード」のいずれか） |
| hometown | 文字列 | 出身地（都道府県） |

データの例：

```javascript
{ id:1, name:"楢崎智亜", category:"男子", discipline:"ボルダー", hometown:"栃木県" }
```

初期データとして16人を登録している．
多くの選手はボルダーとリードの両方に出場しているため，`discipline` には主な種目を1つだけ記録する．
一覧画面・詳細画面とも，すべての項目を表示する．

## 5. ページ遷移

```mermaid
stateDiagram-v2
  [*] --> list
  list : 一覧 /japanclimber
  detail : 詳細 /japanclimber/#58;number
  create : 新規登録画面 /japanclimber/create
  insert : 新規登録処理 POST /japanclimber
  edit : 編集画面 /japanclimber/edit/#58;number
  update : 更新処理 POST /japanclimber/update/#58;number
  delete : 削除処理 /japanclimber/delete/#58;number

  list --> detail : 選手名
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

### 6.1 一覧表示 GET /japanclimber

- 処理：配列 `climber_list` をテンプレート `japanclimber.ejs` に `data` として渡す．
- 画面：ID・名前・性別・種目・出身地の表を表示する．選手名は詳細表示（`/japanclimber/番号`）へのリンクになっている．表の下に新規登録画面への「追加」リンクがある．
- 番号は，テンプレート内で 0 から順に数えた値をリンクに使っている．

### 6.2 新規登録画面 GET /japanclimber/create

- 処理：`/public/japanclimber_new.html` へリダイレクトする．
- 画面の入力項目：

| 入力項目 | name属性 | 入力方法 | 必須 |
|---|---|---|---|
| 名前 | name | テキスト | ○ |
| 性別 | category | ラジオボタン（男子／女子，初期値は男子） | ― |
| 種目 | discipline | ラジオボタン（ボルダー／リード／スピード，初期値はボルダー） | ― |
| 出身地 | hometown | テキスト | ○ |

- ラジオボタンは初期値が選択された状態のため，未選択のまま送信されることはない．
- 「登録」ボタンで `POST /japanclimber` に送信する．

### 6.3 新規登録処理 POST /japanclimber

- 受け取るパラメータ（リクエストボディ）：`name`，`category`，`discipline`，`hometown`
- 処理：
  1. `id` を `climber_list.length + 1` とする．
  2. 5つの項目でオブジェクトを作り，`climber_list.push()` で配列の最後に追加する．
- 応答：追加後の `climber_list` で一覧画面（`japanclimber.ejs`）を表示する．

### 6.4 詳細表示 GET /japanclimber/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`climber_list[number]` を取り出し，テンプレート `japanclimber_detail.ejs` に `data` として，`number` を `id` として渡す．
- 画面：ID・名前・性別・種目・出身地を表示する．「編集」（`/japanclimber/edit/番号`），「削除」（`/japanclimber/delete/番号`），一覧へ戻るリンクがある．

### 6.5 編集画面 GET /japanclimber/edit/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`climber_list[number]` を取り出し，テンプレート `japanclimber_edit.ejs` に `data` と `id` を渡す．
- 画面：新規登録画面と同じ入力項目に，現在の値を入れた状態で表示する．性別・種目のラジオボタンは，`data.category` や `data.discipline` と値が一致するものに `checked` を付ける．
- 「更新」ボタンで `POST /japanclimber/update/番号` に送信する．

### 6.6 更新処理 POST /japanclimber/update/:number

- 受け取るパラメータ：パスパラメータ `number`，リクエストボディ `name`，`category`，`discipline`，`hometown`
- 処理：`climber_list[number]` の4項目を書き換える．`id` は変更しない．
- 応答：`/japanclimber` へリダイレクトする．

### 6.7 削除処理 GET /japanclimber/delete/:number

- 受け取るパラメータ（パスパラメータ）：`number`
- 処理：`climber_list.splice(number, 1)` で，その番号のデータを1件削除する．削除した位置より後ろのデータは番号が1つずつ前に詰まる．
- 応答：`/japanclimber` へリダイレクトする．
