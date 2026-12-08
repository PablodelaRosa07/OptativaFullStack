// Un servidor web mínimo (Ctrl + C para parar)
const http = require('http')
const servidor = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(`<h1>Hola</h1><p>Has pedido: ${req.url}</p>`)
})
servidor.listen(3000, () => {
  console.log('Servidor en http://localhost:3000')
})
