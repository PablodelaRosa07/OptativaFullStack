// Alternativa con streams: pipe (ideal para ficheros grandes)
const http = require('http')
const fs = require('fs')
const path = require('path')

const ruta = path.join(__dirname, 'recursos', 'index.html')
const HTML = { 'Content-Type': 'text/html; charset=utf-8' }

const servidor = http.createServer((req, res) => {
  res.writeHead(200, HTML)
  // El stream se crea DENTRO de la función: uno nuevo en cada petición
  fs.createReadStream(ruta).pipe(res)
})

servidor.listen(3000, () => console.log('Servidor en http://localhost:3000'))
