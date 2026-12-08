require('dotenv').config({ quiet: true }) // primera línea
const express = require('express')
const mongoose = require('mongoose')
const app = express()

const PORT = process.env.PORT || 3000

// ---------- Base de datos ----------
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

// ---------- Rutas ----------
app.get('/', (req, res) => res.redirect('/personajes'))
app.use('/personajes', require('./routes/personajes'))

// ---------- Servidor ----------
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
