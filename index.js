// const express = require('express')
import express from 'express';

const app = express();
const port = 3000;

app.set('view engine', 'hbs');

app.set('views', 'src/views');

app.use('/assets', express.static('src/assets'));

app.get('/', (req, res) => {
  res.render('index'); // alias dari halaman utama
});

app.get('/home', (req, res) => {
  res.render('index'); // alias dari halaman utama
});

app.get('/myproject', (req, res) => {
  res.render('myproject');
});

app.get('/detail-project/:id', (req, res) => {
  res.render('detail-project');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
