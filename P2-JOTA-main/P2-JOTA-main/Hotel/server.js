const express = require('express');
const mongoose = require('mongoose');

const Quarto = require('./models/Quarto');
const Usuario = require('./models/Usuario');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./public'));

mongoose.connect('mongodb+srv://joaopedro:201197@projeto.rb4krux.mongodb.net/?appName=projeto')
  .then(() => console.log('MongoDB conectado!'))
  .catch(err => console.log(err));

app.get('/', (req, res) => res.redirect('/quartos'));

app.get('/quartos', async (req, res) => {
  const quartos = await Quarto.find();
  res.render('quartos', { quartos });
});

app.get('/quartos/novo', (req, res) => {
  res.render('novo-quarto');
});

app.post('/quartos', async (req, res) => {
  await Quarto.create(req.body);
  res.redirect('/quartos');
});

app.get('/quartos/editar/:id', async (req, res) => {
  const quarto = await Quarto.findById(req.params.id);
  res.render('editar-quarto', { quarto });
});

app.post('/quartos/editar/:id', async (req, res) => {
  await Quarto.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/quartos');
});

app.post('/quartos/deletar/:id', async (req, res) => {
  await Quarto.findByIdAndDelete(req.params.id);
  res.redirect('/quartos');
});

app.post('/quartos/reservar/:id', async (req, res) => {
  const quarto = await Quarto.findById(req.params.id);
  if (quarto.qtde_disponivel > 0) {
    quarto.qtde_disponivel -= 1;
    await quarto.save();
  }
  res.redirect('/quartos');
});

app.get('/cadastro', (req, res) => {
  res.render('cadastro');
});

app.post('/cadastro', async (req, res) => {
  await Usuario.create(req.body);
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', async (req, res) => {
  const usuario = await Usuario.findOne({ login: req.body.login, senha: req.body.senha });
  if (usuario) {
    res.redirect('/quartos');
  } else {
    res.send('Login ou senha inválidos');
  }
});
app.listen(80, () => {
  console.log('Servidor rodando na porta 80');
});