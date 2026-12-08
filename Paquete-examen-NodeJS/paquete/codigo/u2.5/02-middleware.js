// Un middleware propio: registra cada petición  (npm install express)
const express = require('express')
const app = express()

app.use((req, res, next) => {
  const hora = new Date().toLocaleTimeString()
  console.log(`${hora} ${req.method} ${req.url}`)
  next() // ¡pasa a lo siguiente!
})

app.get('/', (req, res) => res.send('Inicio'))
app.get('/contacto', (req, res) => res.send('Contacto'))

// 404: SIEMPRE la última
app.use((req, res) => {
  res.status(404).send('<h1>Página no encontrada</h1>')
})

app.listen(3000, () => console.log('En el puerto 3000'))
