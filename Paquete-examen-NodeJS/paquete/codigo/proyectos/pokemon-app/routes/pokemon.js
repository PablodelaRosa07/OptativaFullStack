// routes/pokemon.js -> CRUD completo (U2.7 + U2.8)
const express = require('express')
const router = express.Router()
const Pokemon = require('../models/pokemon')

// LISTAR -> GET /pokemon
router.get('/', async (req, res) => {
  const arrayPokemon = await Pokemon.find()
  res.render('pokemon', { titulo: 'Pokémon', arrayPokemon })
})

// FORMULARIO -> GET /pokemon/crear  (¡ANTES que /:id!)
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo Pokémon', datos: {} })
})

// CREAR -> POST /pokemon
router.post('/', async (req, res) => {
  const datos = req.body

  // Sin nombre (o solo espacios): mensaje de error
  if (!datos.nombre || datos.nombre.trim() === '') {
    return res.render('crear', {
      titulo: 'Nuevo Pokémon', datos,
      error: 'El nombre es obligatorio'
    })
  }

  try {
    await Pokemon.create(datos)
    res.redirect('/pokemon')
  } catch (error) {
    res.render('crear', {
      titulo: 'Nuevo Pokémon', datos,
      error: 'Revisa el tipo y el nivel (1-100)'
    })
  }
})

// DETALLE -> GET /pokemon/:id
router.get('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id)
    if (!pokemon) throw new Error('No existe')
    res.render('detalle', { titulo: pokemon.nombre, pokemon, error: false })
  } catch (error) {
    res.render('detalle', {
      titulo: 'Error', error: true,
      mensaje: 'Pokémon no encontrado'
    })
  }
})

// EDITAR -> PUT /pokemon/:id (fetch desde detalle.ejs)
router.put('/:id', async (req, res) => {
  try {
    await Pokemon.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    res.json({ estado: true, mensaje: 'Pokémon editado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar' })
  }
})

// ELIMINAR -> DELETE /pokemon/:id (fetch)
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Pokemon.findByIdAndDelete(req.params.id)
    if (!borrado) {
      return res.json({ estado: false, mensaje: 'No existe' })
    }
    res.json({ estado: true, mensaje: 'Pokémon eliminado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

module.exports = router
