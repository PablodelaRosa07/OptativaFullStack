require('dotenv').config({ quiet: true })
const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/', (req, res) => res.redirect('/libros'))
app.use('/libros', require('./routes/libros'))

app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Error 404' })
})

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))
