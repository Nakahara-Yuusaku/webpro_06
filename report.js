"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let menu = [
    { id:1, name:"牛丼", category:"丼", price:498, limited:"通常" },
    { id:2, name:"牛皿定食", category:"定食", price:718, limited:"通常" },
    { id:3, name:"豚丼", category:"丼", price:465, limited:"通常" },
    { id:4, name:"唐揚げ丼", category:"丼", price:619, limited:"通常" },
    { id:5, name:"唐揚げ定食", category:"定食", price:844, limited:"通常" },
    { id:6, name:"黒カレー", category:"カレー", price:498, limited:"通常" },
    { id:7, name:"鰻重", category:"鰻", price:1251, limited:"通常" },
    { id:8, name:"牛すき鍋膳", category:"鍋膳", price:899, limited:"期間限定" },
    { id:9, name:"牛スンドゥブ鍋膳", category:"鍋膳", price:954, limited:"期間限定" },
    { id:10, name:"牛焼き肉丼", category:"丼", price:718,  limited:"通常" },
    { id:11, name:"肉豆腐丼", category:"丼", price:649, limited:"期間限定" },
    { id:12, name:"角煮定食", category:"定食", price:1207, limited:"通常" },
    { id:13, name:"牛鮭定食", category:"定食", price:844, limited:"通常" },
    { id:14, name:"牛皿唐揚げ定食", category:"定食", price:1064, limited:"通常" },
    { id:15, name:"牛鉄板焼肉定食", category:"定食", price:954, limited:"通常" },
    { id:16, name:"スタミナ超特盛丼", category:"丼", price:1271, limited:"通常" },
];

// 一覧
app.get("/yoshinoya", (req, res) => {
  res.render('yoshinoya', { data: menu });
});

// 新規登録フォーム
app.get("/yoshinoya/create", (req, res) => {
  res.redirect('/public/yoshinoya_new.html');
});

// 詳細
app.get("/yoshinoya/:number", (req, res) => {
  const number = req.params.number;
  const detail = menu[ number ];
  res.render('yoshinoya_detail', { id: number, data: detail });
});

// 新規登録の処理
app.post("/yoshinoya", (req, res) => {
  const id = menu.length + 1;
  const name = req.body.name;
  const category = req.body.category;
  const price = Number( req.body.price );
  const limited = req.body.limited;
  menu.push( { id: id, name: name, category: category, price: price, limited: limited} );
  res.render('yoshinoya', { data: menu });
});

// 編集フォーム
app.get("/yoshinoya/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = menu[ number ];
  res.render('yoshinoya_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/yoshinoya/update/:number", (req, res) => {
  const number = req.params.number;
  menu[number].name = req.body.name;
  menu[number].category = req.body.category;
  menu[number].price = Number( req.body.price );
  menu[number].limited = req.body.limited;
  res.redirect('/yoshinoya');
});

// 削除
app.get("/yoshinoya/delete/:number", (req, res) => {
  menu.splice( req.params.number, 1 );
  res.redirect('/yoshinoya');
});

//スポーツクライミング日本代表システム

let climber_list = [
    { id:1, name:"楢崎智亜", category:"男子", discipline:"ボルダー", hometown:"栃木県" },
    { id:2, name:"安楽宙斗", category:"男子", discipline:"ボルダー", hometown:"千葉県" },
    { id:3, name:"土肥圭太", category:"男子", discipline:"ボルダー", hometown:"神奈川県" },
    { id:4, name:"川又玲瑛", category:"男子", discipline:"ボルダー", hometown:"栃木県" },
    { id:5, name:"天笠颯太", category:"男子", discipline:"ボルダー", hometown:"神奈川県" },
    { id:6, name:"中村真緒", category:"女子", discipline:"ボルダー", hometown:"東京都" },
    { id:7, name:"伊藤ふたば", category:"女子", discipline:"ボルダー", hometown:"岩手県" },
    { id:8, name:"野中生萌", category:"女子", discipline:"ボルダー", hometown:"東京都" },
    { id:9, name:"森秋彩", category:"女子", discipline:"リード", hometown:"茨城県" },
    { id:10, name:"鈴木音生", category:"男子", discipline:"リード", hometown:"静岡県" },
    { id:11, name:"村下善乙", category:"男子", discipline:"リード", hometown:"千葉県" },
    { id:12, name:"谷井菜月", category:"女子", discipline:"リード", hometown:"奈良県" },
    { id:13, name:"大政涼", category:"男子", discipline:"スピード",  hometown:"愛媛県" },
    { id:14, name:"藤野柊斗", category:"男子", discipline:"スピード", hometown:"千葉県" },
    { id:15, name:"小屋松恋", category:"女子", discipline:"スピード", hometown:"神奈川県" },
    { id:16, name:"林かりん", category:"女子", discipline:"スピード", hometown:"鳥取県" },
];

// 一覧
app.get("/japanclimber", (req, res) => {
  res.render('japanclimber', { data: climber_list });
});

// 新規登録フォーム
app.get("/japanclimber/create", (req, res) => {
  res.redirect('/public/japanclimber_new.html');
});

// 詳細
app.get("/japanclimber/:number", (req, res) => {
  const number = req.params.number;
  const detail = climber_list[ number ];
  res.render('japanclimber_detail', { id: number, data: detail });
});

// 新規登録の処理
app.post("/japanclimber", (req, res) => {
  const id = climber_list.length + 1;
  const name = req.body.name;
  const category = req.body.category;
  const  discipline = req.body.discipline;
  const hometown = req.body.hometown;
  climber_list.push( { id: id, name: name, category: category, discipline: discipline, hometown: hometown} );
  res.render('japanclimber', { data: climber_list });
});

// 編集フォーム
app.get("/japanclimber/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = climber_list[ number ];
  res.render('japanclimber_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/japanclimber/update/:number", (req, res) => {
  const number = req.params.number;
  climber_list[number].name = req.body.name;
  climber_list[number].category = req.body.category;
  climber_list[number].discipline = req.body.discipline;
  climber_list[number].hometown = req.body.hometown;
  res.redirect('/japanclimber');
});

// 削除
app.get("/japanclimber/delete/:number", (req, res) => {
  climber_list.splice( req.params.number, 1 );
  res.redirect('/japanclimber');
});

//千葉県のクライミングジムシステム

let chibaclimbing_list = [
    { id:1, name:"クライミングジム飛鳥", city:"千葉市美浜区", type:"ボルダー" },
    { id:2, name:"ボルダリングジムましら", city:"旭市",  type:"ボルダー" },
    { id:3, name:"olioliクライミングジム", city:"一宮町", type:"ボルダー" },
    { id:4, name:"BEAKS", city:"千葉市中央区", type:"ボルダー" }, 
    { id:5, name:"Dボルダリングプラス海浜幕張", city:"千葉市美浜区", type:"両方" },
    { id:6, name:"Dボルダリング津田沼", city:"船橋市", type:"ボルダー" },
    { id:7, name:"Dボルダリングプラス蘇我", city:"千葉市中央区", type:"ボルダー" },
    { id:8, name:"Dボルダリングプラス船橋", city:"船橋市", type:"ボルダー" },
    { id:9, name:"Dボルダリングプラス八千代", city:"八千代市", type:"ボルダー" },
];

// 一覧
app.get("/chibagym", (req, res) => {
  res.render('chibagym', { data: chibaclimbing_list });
});

// 新規登録フォーム
app.get("/chibagym/create", (req, res) => {
  res.redirect('/public/chibagym_new.html');
});

// 詳細
app.get("/japanclimber/:number", (req, res) => {
  const number = req.params.number;
  const detail = climber_list[ number ];
  res.render('japanclimber_detail', { id: number, data: detail });
});

// 新規登録の処理
app.post("/japanclimber", (req, res) => {
  const id = climber_list.length + 1;
  const name = req.body.name;
  const category = req.body.category;
  const  discipline = req.body.discipline;
  const hometown = req.body.hometown;
  climber_list.push( { id: id, name: name, category: category, discipline: discipline, hometown: hometown} );
  res.render('japanclimber', { data: climber_list });
});

// 編集フォーム
app.get("/japanclimber/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = climber_list[ number ];
  res.render('japanclimber_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/japanclimber/update/:number", (req, res) => {
  const number = req.params.number;
  climber_list[number].name = req.body.name;
  climber_list[number].category = req.body.category;
  climber_list[number].discipline = req.body.discipline;
  climber_list[number].hometown = req.body.hometown;
  res.redirect('/japanclimber');
});

// 削除
app.get("/japanclimber/delete/:number", (req, res) => {
  climber_list.splice( req.params.number, 1 );
  res.redirect('/japanclimber');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));