// models/pokemon.js
const mongoose = require('mongoose')

const pokemonSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    tipo: { type: String, required: true },
    descripcion: String,
    nivel: { type: Number, min: 1, max: 100 }
})

module.exports = mongoose.model('Pokemon', pokemonSchema, 'pokemon')




// routes/pokemon.js
const express = require('express')
const router = express.Router()
const Pokemon = require('../models/pokemon')

// LISTAR -> GET /pokemon
router.get('/', async function (req, res) {
    const arrayPokemon = await Pokemon.find().sort({ nombre: 1 })
    const total = await Pokemon.countDocuments()
    res.render('pokemon', { titulo: 'Pokémon', arrayPokemon: arrayPokemon, total: total })
})

// FORMULARIO CREAR -> GET /pokemon/crear (ANTES que /:id)
router.get('/crear', function (req, res) {
    res.render('crear', { titulo: 'Nuevo Pokémon', datos: {} })
})

// CREAR -> POST /pokemon
router.post('/', async function (req, res) {
    const datos = req.body
    if (!datos.nombre || datos.nombre.trim() === '') {
        return res.render('crear', {
            titulo: 'Nuevo Pokémon',
            datos: datos,
            error: 'El nombre es obligatorio'
        })
    }

    try {
        await Pokemon.create(datos)
        res.redirect('/pokemon')
    } catch (error) {
        res.render('crear', {
            titulo: 'Nuevo Pokémon',
            datos: datos,
            error: 'Revisa los campos obligatorios o el nivel (1-100)'
        })
    }
})

// VER / EDITAR -> GET /pokemon/:id
router.get('/:id', async function (req, res) {
    try {
        const pokemon = await Pokemon.findById(req.params.id)
        if (!pokemon) {
            throw new Error('No existe')
        }
        res.render('detalle', {
            titulo: pokemon.nombre,
            pokemon: pokemon,
            error: false
        })
    } catch (error) {
        res.render('detalle', {
            titulo: 'Error',
            error: true,
            mensaje: 'Pokémon no encontrado'
        })
    }
})

// ACTUALIZAR -> PUT /pokemon/:id (fetch)
router.put('/:id', async function (req, res) {
    try {
        const actualizado = await Pokemon.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        )
        if (!actualizado) {
            return res.json({ estado: false, mensaje: 'No existe' })
        }
        res.json({ estado: true, mensaje: 'Pokémon editado' })
    } catch (error) {
        res.json({ estado: false, mensaje: 'No se pudo editar' })
    }
})

// ELIMINAR -> DELETE /pokemon/:id (fetch)
router.delete('/:id', async function (req, res) {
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