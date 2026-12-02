const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

router.get('/', async (req, res) => {
  const arrayJuegos = await Juego.find().sort({ titulo: 1 })
  res.render('juegos', { titulo: 'Juegos', arrayJuegos })
})

router.get('/baratos', async (req, res) => {
  const arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
  res.render('juegos', {
    titulo: 'Juegos de menos de 30 €',
    arrayJuegos
  })
})

// Formulario de alta (ruta fija: va antes de /:id)
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo juego', datos: {} })
})

// Guardar el juego del formulario
router.post('/', async (req, res) => {
  try {
    await Juego.create(req.body)
    res.redirect('/juegos')
  } catch (error) {
    res.render('crear', {
      titulo: 'Nuevo juego',
      datos: req.body,
      error: 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios'
    })
  }
})

// Detalle de un juego (va DESPUÉS de /baratos y /crear)
router.get('/:id', async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) {
      return res.render('detalle', { titulo: 'Juego no encontrado', error: 'Juego no encontrado' })
    }
    res.render('detalle', { titulo: juego.titulo, juego })
  } catch (error) {
    // id con formato no válido (CastError)
    res.render('detalle', { titulo: 'Juego no encontrado', error: 'Juego no encontrado' })
  }
})

// Eliminar (lo llama fetch desde detalle.ejs, responde JSON)
router.delete('/:id', async (req, res) => {
  try {
    const juegoDB = await Juego.findByIdAndDelete(req.params.id)
    if (juegoDB) {
      res.json({ estado: true, mensaje: 'Juego eliminado' })
    } else {
      res.json({ estado: false, mensaje: 'El juego no existe' })
    }
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

// Editar (lo llama fetch desde detalle.ejs, responde JSON)
router.put('/:id', async (req, res) => {
  try {
    const juegoDB = await Juego.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    if (juegoDB) {
      res.json({ estado: true, mensaje: 'Juego editado' })
    } else {
      res.json({ estado: false, mensaje: 'El juego no existe' })
    }
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar: revisa los datos' })
  }
})

module.exports = router
