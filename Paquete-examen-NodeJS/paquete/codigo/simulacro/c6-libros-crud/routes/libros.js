const express = require('express')
const router = express.Router()
const Libro = require('../models/libro')

// LISTAR
router.get('/', async (req, res) => {
  const arrayLibros = await Libro.find()
  res.render('libros', { titulo: 'Libros', arrayLibros })
})

// FORMULARIO (antes que /:id)
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo libro', datos: {} })
})

// CREAR (con validación en servidor)
router.post('/', async (req, res) => {
  const datos = req.body
  if (!datos.titulo || datos.titulo.trim() === '' ||
      !datos.autor || datos.autor.trim() === '') {
    return res.render('crear', {
      titulo: 'Nuevo libro', datos, error: 'Título y autor son obligatorios'
    })
  }
  try {
    await Libro.create(datos)
    res.redirect('/libros')
  } catch (error) {
    res.render('crear', {
      titulo: 'Nuevo libro', datos, error: 'El año debe estar entre 1000 y 2100'
    })
  }
})

// DETALLE
router.get('/:id', async (req, res) => {
  try {
    const libro = await Libro.findById(req.params.id)
    if (!libro) throw new Error('No existe')
    res.render('detalle', { titulo: libro.titulo, libro, error: false })
  } catch (error) {
    res.render('detalle', { titulo: 'Error', error: true, mensaje: 'Libro no encontrado' })
  }
})

// EDITAR (PUT con fetch)
router.put('/:id', async (req, res) => {
  try {
    await Libro.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    res.json({ estado: true, mensaje: 'Libro editado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar' })
  }
})

// ELIMINAR (DELETE con fetch)
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Libro.findByIdAndDelete(req.params.id)
    if (!borrado) return res.json({ estado: false, mensaje: 'No existe' })
    res.json({ estado: true, mensaje: 'Libro eliminado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

module.exports = router
