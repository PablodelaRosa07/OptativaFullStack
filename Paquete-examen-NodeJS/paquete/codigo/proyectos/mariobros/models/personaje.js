const mongoose = require('mongoose')

const personajeSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especie: { type: String, required: true },
  habilidad: String
})

const Personaje = mongoose.model('Personaje', personajeSchema, 'personajes')

module.exports = Personaje
