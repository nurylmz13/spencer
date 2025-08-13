const express = require('express');
const path = require('path');

const app = express();

// Statik dosyalar
app.use(express.static(path.join(__dirname, '..', 'client')));

// Quiz verileri
const mailQuizData = [
  { mailImage: "/img/abdulkerim-cay.png", question: "Bu mail kime aittir?", options: ["Affan","Abdulkerim Çay", "Burak", "Cabir Akpınar"], correctAnswer: "Abdulkerim Çay" },
  { mailImage: "/img/affan.png", question: "Bu mail kime aittir?", options: ["Affan", "Burak", "Cabir Akpınar", "Cansu"], correctAnswer: "Affan" },
  { mailImage: "/img/burak-2.png", question: "Bu mail kime aittir?", options: ["Cabir Akpınar", "Cansu", "Ebubekir Akgül","Burak"], correctAnswer: "Burak" },
  { mailImage: "/img/cabir-akpinar-2.png", question: "Bu mail kime aittir?", options: [ "Cansu", "Ebubekir Akgül","Cabir Akpınar", "Feyza İmal"], correctAnswer: "Cabir Akpınar" },
  { mailImage: "/img/cabir-akpinar.png", question: "Bu mail kime aittir?", options: ["Cansu", "Ebubekir Akgül", "Feyza İmal","Cabir Akpınar"], correctAnswer: "Cabir Akpınar" },
  { mailImage: "/img/cansu.png", question: "Bu mail kime aittir?", options: ["Cansu", "Ebubekir Akgül", "Feyza İmal", "Hilal"], correctAnswer: "Cansu" },
  { mailImage: "/img/ebubekir-akgul.png", question: "Bu mail kime aittir?", options: ["Feyza İmal","Ebubekir Akgül",  "Hilal", "Hünkar Çelikhâtiboğlu"], correctAnswer: "Ebubekir Akgül" },
  { mailImage: "/img/feyza-imal-2.png", question: "Bu mail kime aittir?", options: ["Hilal","Feyza İmal", "Hünkar Çelikhâtiboğlu", "Mali"], correctAnswer: "Feyza İmal" },
  { mailImage: "/img/mali.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel", "Ömer","Mali"], correctAnswer: "Mali" },
  { mailImage: "/img/feyza-imal.png", question: "Bu mail kime aittir?", options: ["Feyza İmal", "Hilal", "Hünkar Çelikhâtiboğlu", "Mali"], correctAnswer: "Feyza İmal" },
  { mailImage: "/img/hilal.png", question: "Bu mail kime aittir?", options: ["Hünkar Çelikhâtiboğlu", "Mali","Hilal", "Menes"], correctAnswer: "Hilal" },
  { mailImage: "/img/hunkar-celikhatiboglu.png", question: "Bu mail kime aittir?", options: ["Hünkar Çelikhâtiboğlu", "Mali", "Menes", "Nihal Açıkel"], correctAnswer: "Hünkar Çelikhâtiboğlu" },
  { mailImage: "/img/mali-2.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel","Mali", "Ömer"], correctAnswer: "Mali" },
  { mailImage: "/img/ozge.png", question: "Bu mail kime aittir?", options: ["Selman Şenkal", "Sena", "Ubeyd","Özge"], correctAnswer: "Özge" },
  { mailImage: "/img/menes.png", question: "Bu mail kime aittir?", options: ["Menes", "Nihal Açıkel", "Ömer", "Özge"], correctAnswer: "Menes" },
  { mailImage: "/img/nihal-acikel.png", question: "Bu mail kime aittir?", options: ["Nihal Açıkel", "Ömer", "Özge", "Selman Şenkal"], correctAnswer: "Nihal Açıkel" },
  { mailImage: "/img/burak.png", question: "Bu mail kime aittir?", options: ["Burak", "Cabir Akpınar", "Cansu", "Ebubekir Akgül"], correctAnswer: "Burak" },
  { mailImage: "/img/sena-2.png", question: "Bu mail kime aittir?", options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"], correctAnswer: "Sena" },
  { mailImage: "/img/omer.png", question: "Bu mail kime aittir?", options: ["Ömer", "Özge", "Selman Şenkal", "Sena"], correctAnswer: "Ömer" },
  { mailImage: "/img/ozge-2.png", question: "Bu mail kime aittir?", options: ["Özge", "Selman Şenkal", "Sena", "Ubeyd"], correctAnswer: "Özge" },
  { mailImage: "/img/ubeyd.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay","Ubeyd", "Affan"], correctAnswer: "Ubeyd" },
  { mailImage: "/img/selman-senkal.png", question: "Bu mail kime aittir?", options: ["Sena","Selman Şenkal", "Ubeyd", "Yavuz Selim"], correctAnswer: "Selman Şenkal" },
  { mailImage: "/img/sena.png", question: "Bu mail kime aittir?", options: ["Sena", "Ubeyd", "Yavuz Selim", "Abdulkerim Çay"], correctAnswer: "Sena" },
  { mailImage: "/img/ubeyd2.png", question: "Bu mail kime aittir?", options: ["Ubeyd", "Yavuz Selim", "Abdulkerim Çay", "Affan"], correctAnswer: "Ubeyd" },
  { mailImage: "/img/yavuz-selim-2.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"], correctAnswer: "Yavuz Selim" },
  { mailImage: "/img/yavuz-selim.png", question: "Bu mail kime aittir?", options: ["Yavuz Selim", "Abdulkerim Çay", "Affan", "Burak"], correctAnswer: "Yavuz Selim" }
];

// API endpoint
app.get('/api/questions', (req, res) => {
  res.json(mailQuizData);
});

// Ana sayfa
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'index.html'));
});

// Serverless export
module.exports = app;
