require('dotenv').config({ quiet: true })

const express = require('express')
const mongoose = require('mongoose')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3000

// 1. Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(function () {
        console.log('Base de datos conectada')
    })
    .catch(function (err) {
        console.error('Error BD:', err.message)
    })

// 2. Motor de plantillas EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// 3. Middlewares
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// 4. Routers
app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))

// 5. Middleware 404 (SIEMPRE al final)
app.use(function (req, res) {
    res.status(404).render('404', { titulo: 'Error 404' })
})

app.listen(PORT, function () {
    console.log('Servidor en http://localhost:' + PORT)
})