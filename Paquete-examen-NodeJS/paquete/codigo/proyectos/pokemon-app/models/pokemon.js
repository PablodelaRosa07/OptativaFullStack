// models/pokemon.js -> esquema y modelo
const mongoose = require('mongoose')

const pokemonSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  tipo: { type: String, required: true },
  descripcion: String,
  nivel: { type: Number, min: 1, max: 100 }
})

// model(nombre, esquema, colección en MongoDB)
const Pokemon = mongoose.model('Pokemon', pokemonSchema, 'pokemon')

module.exports = Pokemon
