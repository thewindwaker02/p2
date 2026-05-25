const express = require('express');
const mongoose = require('mongoose');
const Carro = require('./models/Carro');
const Usuario = require('./models/Usuario');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./public'));

mongoose.connect('mongodb+srv://joaopedro:201197@projeto.rb4krux.mongodb.net/?appName=projeto')
  .then(() => console.log('MongoDB conectado!'))
  .catch(err => console.log(err));

app.get('/', (req, res) => res.redirect('/carros'));

app.get('/carros', async (req, res) => {
  const carros = await Carro.find();
  res.render('carros', { carros });
});

app.get('/carros/novo', (req, res) => {
  res.render('novo-carro');
});

app.post('/carros', async (req, res) => {
  await Carro.create(req.body);
  res.redirect('/carros');
});

app.get('/carros/editar/:id', async (req, res) => {
  const carro = await Carro.findById(req.params.id);
  res.render('editar-carro', { carro });
});

app.post('/carros/editar/:id', async (req, res) => {
  await Carro.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/carros');
});

app.post('/carros/deletar/:id', async (req, res) => {
  await Carro.findByIdAndDelete(req.params.id);
  res.redirect('/carros');
});

app.post('/carros/vender/:id', async (req, res) => {
  const carro = await Carro.findById(req.params.id);
  if (carro.qtde_disponivel > 0) {
    carro.qtde_disponivel -= 1;
    await carro.save();
  }
  res.redirect('/carros');
});

app.get('/cadastro', (req, res) => {
  res.render('cadastro');
});

app.post('/usuarios', async (req, res) => {
  await Usuario.create(req.body);
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', async (req, res) => {
  const usuario = await Usuario.findOne({ login: req.body.login, senha: req.body.senha });
  if (usuario) {
    res.redirect('/carros');
  } else {
    res.send('Login ou senha incorretos!');
  }
});

app.listen(80, () => {
  console.log('Servidor rodando na porta 80');
});