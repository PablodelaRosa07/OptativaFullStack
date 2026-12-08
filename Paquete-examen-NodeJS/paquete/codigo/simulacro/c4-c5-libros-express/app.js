// C4 + C5: Express + EJS + parciales + routers (npm install express ejs)
const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))

app.use('/', require('./routes/web'))
app.use('/libros', require('./routes/libros'))

// 404: SIEMPRE la última
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Error 404' })
})

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))
