// El servidor es un emisor de eventos: 'request' en cada petición
const http = require('http')
const servidor = http.createServer()

servidor.on('request', (req, res) => {
  res.end('Hola desde el evento request')
})

servidor.listen(3000, () => console.log('En el puerto 3000'))
