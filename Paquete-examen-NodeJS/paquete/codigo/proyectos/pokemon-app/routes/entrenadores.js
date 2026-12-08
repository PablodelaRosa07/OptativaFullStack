// routes/entrenadores.js -> práctica de U2.6 (datos fijos)
const express = require('express')
const router = express.Router()

const arrayEntrenadores = [
  { id: 'en01', nombre: 'Ash', ciudad: 'Pueblo Paleta', medallas: 8 },
  { id: 'en02', nombre: 'Misty', ciudad: 'Ciudad Celeste', medallas: 5 },
  { id: 'en03', nombre: 'Brock', ciudad: 'Ciudad Plateada', medallas: 6 }
]

router.get('/', (req, res) => {
  res.render('entrenadores', { titulo: 'Entrenadores', arrayEntrenadores })
})

module.exports = router
