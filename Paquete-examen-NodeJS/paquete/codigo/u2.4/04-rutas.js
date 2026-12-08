// Rutas "a mano" con el módulo http
const http = require('http')
const HTML = { 'Content-Type': 'text/html; charset=utf-8' }

const rutas = {
  '/': '<h2>Inicio</h2>',
  '/acerca': '<h2>Acerca de nosotros</h2>',
  '/contacto': '<h2>Contacto</h2>'
}

const servidor = http.createServer((req, res) => {
  console.log(req.method, req.url)
  const contenido = rutas[req.url]

  if (contenido) {
    res.writeHead(200, HTML)
    res.end('<h1>Hola Node.js</h1>' + contenido)
  } else {
    res.writeHead(404, HTML)
    res.end('<h1>Error 404</h1><p>La ruta no existe</p>')
  }
})

servidor.listen(3000, () => console.log('Servidor en http://localhost:3000'))
