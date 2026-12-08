const mongoose = require('mongoose')

const libroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  anio: { type: Number, min: 1000, max: 2100 }
})

module.exports = mongoose.model('Libro', libroSchema, 'libros')
