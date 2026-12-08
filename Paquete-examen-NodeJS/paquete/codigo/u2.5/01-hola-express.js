// El "Hola mundo" de Express  (npm install express)
const express = require('express')
const app = express()
const PORT = 3000

app.get('/', (req, res) => {
  res.send('¡Hola mundo desde Express!')
})

app.get('/contacto', (req, res) => {
  res.send('Estás en contacto')
})

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
