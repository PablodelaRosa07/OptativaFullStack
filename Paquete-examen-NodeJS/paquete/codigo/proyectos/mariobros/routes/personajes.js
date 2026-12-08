const express = require('express')
const router = express.Router()
const Personaje = require('../models/personaje')

// GET /personajes (extra: orden por nombre + total)
router.get('/', async (req, res) => {
  const arrayPersonajes = await Personaje.find().sort({ nombre: 1 })
  const total = await Personaje.countDocuments()
  res.render('personajes', {
    titulo: 'Personajes', arrayPersonajes, total
  })
})

module.exports = router
