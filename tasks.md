# レポート作成タスクリスト

## 1. 全体的な構想をまとめる
- [x] 3つのシステムを決める

## 2. 開発者向け仕様書の作成
- [ ] 吉野家メニューシステムの仕様書の作成
  - [x] データ構造
  - [x] ページ遷移図
  - [x] HTTPメソッドとリソース名一覧
  - [ ] リソース名ごとの機能の詳細
- [ ] スポーツクライミング日本代表システムの仕様書の作成
  - [x] データ構造
  - [x] ページ遷移図
  - [x] HTTPメソッドとリソース名一覧
  - [ ] リソース名ごとの機能の詳細
- [ ] 千葉県のクライミングジムシステムの仕様書の作成 
  - [x] データ構造
  - [x] ページ遷移図
  - [x] HTTPメソッドとリソース名一覧
  - [ ] リソース名ごとの機能の詳細
## 3. プログラムを作る＆動作確認を行う
### 吉野家メニューシステム
- [x] データ（menu）を作成する :computer:
- [x] 一覧表示（/yoshinoya, yoshinoya.ejs） :computer:
- [x] 詳細表示（/yoshinoya/:number, yoshinoya_detail.ejs） :computer:
- [x] 新規登録（yoshinoya_new.html, post /yoshinoya） :computer:
- [x] 編集（yoshinoya_edit.ejs, post /yoshinoya/update/:number） :computer:
- [ ] 削除（/yoshinoya/delete/:number） :computer:
- [ ] 全機能の動作確認
- [ ] GitHubに登録 
### スポーツクライミング日本代表システム
- [ ] データ（climber_list）を作成する :computer:
- [ ] 一覧表示（/japanclimber, japanclimber.ejs） :computer:
- [ ] 詳細表示（/japanclimber/:number, japanclimber_detail.ejs） :computer:
- [ ] 新規登録（japanclimber_new.html, post /japanclimber） :computer:
- [ ] 編集（japanclimber_edit.ejs, post /japanclimber/update/:number） :computer:
- [ ] 削除（/japanclimber/delete/:number） :computer:
- [ ] 全機能の動作確認
- [ ] GitHubに登録 
### 千葉県のクライミングジムシステム
- [ ] データ（chibaclimbing_list）を作成する :computer:
- [ ] 一覧表示（/chibagym, chibagym.ejs） :computer:
- [ ] 詳細表示（/chibagym/:number, chibagym_detail.ejs） :computer:
- [ ] 新規登録（chibagym_new.html, post /chibagym） :computer:
- [ ] 編集（chibagym_edit.ejs, post /chibagym/update/:number） :computer:
- [ ] 削除（/chibagym/delete/:number） :computer:
- [ ] 全機能の動作確認
- [ ] GitHubに登録

## 4. 管理者向け仕様書の作成
- [ ] インストールから起動までの手順確認 :computer:
- [ ] インストール方法 :writing_hand:
- [ ] 起動方法 :writing_hand:
- [ ] 起動できない場合 :writing_hand:
- [ ] 終了方法 :writing_hand:
- [ ] 分かっている不具合 :writing_hand:

## 5. 利用者向け仕様書の作成
- [ ] 代表システムの決定 :thinking:
- [ ] 構成の検討 :thinking:
- [ ] スクリーンショットの保存と整理 :computer:
- [ ] 概要 :writing_hand:
- [ ] 使用できる機能 :writing_hand:
- [ ] 起動画面 :writing_hand:
- [ ] 一覧表示 :writing_hand:
- [ ] 詳細表示 :writing_hand:
- [ ] データ追加 :writing_hand:
- [ ] データ削除 :writing_hand:
- [ ] データ編集 :writing_hand:


## 6. 提出前の確認
- [ ] リソース名とページ遷移を3つのシステムで統一したか :writing_hand:
- [ ] 授業で説明していない技術を使ったなら、その概要と採用理由を書いたか :writing_hand:
- [ ] レポートにGitHubのURLを書いたか :writing_hand:
- [ ] JSファイルの先頭に"use strict";を付けたか :writing_hand:
## 7. 提出
- [ ] 提出 :tada: