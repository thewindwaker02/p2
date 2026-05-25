const mongoose = require('mongoose');

const QuartoSchema = new mongoose.Schema({
  tipo: String,
  numero: Number,
  preco: Number,
  qtde_disponivel: Number
});

module.exports = mongoose.model('Quarto', QuartoSchema);