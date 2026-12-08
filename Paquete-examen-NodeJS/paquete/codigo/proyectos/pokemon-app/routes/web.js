// routes/web.js -> páginas generales
const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('index', { titulo: 'Inicio' })
})

router.get('/contacto', (req, res) => {
  res.render('contacto', { titulo: 'Contacto' })
})

router.get('/acerca', (req, res) => {
  res.render('acerca', { titulo: 'Acerca de', equipo: ['Ana', 'Luis', 'Marta'] })
})

module.exports = router
