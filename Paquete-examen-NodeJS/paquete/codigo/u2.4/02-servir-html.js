// Enviar un fichero HTML (con readFile)
const http = require('http')
const fs = require('fs')
const path = require('path')

const ruta = path.join(__dirname, 'recursos', 'index.html')
const HTML = { 'Content-Type': 'text/html; charset=utf-8' }

const servidor = http.createServer((req, res) => {
  fs.readFile(ruta, (err, datos) => {
    if (err) {
      res.writeHead(500)
      return res.end('Error al leer el fichero')
    }
    res.writeHead(200, HTML)
    res.end(datos)
  })
})

servidor.listen(3000, () => console.log('Servidor en http://localhost:3000'))
