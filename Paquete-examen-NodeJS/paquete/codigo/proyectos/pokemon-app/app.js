// app.js -> fichero principal del proyecto
require('dotenv').config({ quiet: true }) // PRIMERA línea: lee el .env
const express = require('express')
const mongoose = require('mongoose')
const app = express()

// En Render el puerto lo pone la plataforma
const PORT = process.env.PORT || 3000

// ---------- Base de datos ----------
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

// ---------- Middlewares ----------
app.use(express.static(__dirname + '/public'))
app.use(express.urlencoded({ extended: true })) // formularios -> req.body
app.use(express.json()) // JSON (fetch PUT) -> req.body

// ---------- Rutas ----------
app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))
app.use('/entrenadores', require('./routes/entrenadores'))

// ---------- 404: SIEMPRE la última ----------
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Error 404' })
})

// ---------- Servidor ----------
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
