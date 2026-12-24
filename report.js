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
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// 詳細
app.get("/yoshinoya/:number", (req, res) => {
  const number = req.params.number;
  const detail = menu[ number ];
  res.render('yoshinoya_detail', { id: number, data: detail });
});

// 新規登録の処理
app.post("/keiyo2", (req, res) => {
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = Number( req.body.passengers );
  const distance = Number( req.body.distance );
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  res.render('keiyo2', { data: station2 });
});

// 編集フォーム
app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;
  station2[number].code = req.body.code;
  station2[number].name = req.body.name;
  station2[number].change = req.body.change;
  station2[number].passengers = Number( req.body.passengers );
  station2[number].distance = Number( req.body.distance );
  res.redirect('/keiyo2');
});

// 削除
app.get("/keiyo2/delete/:number", (req, res) => {
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));