// C3: servidor http
//  /                      -> Inicio
//  /suma?a=2&b=3          -> 5
//  /saludo?nombre=Ana     -> Hola Ana
//  otra ruta              -> 404
const http = require('http')

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  res.setHeader('Content-Type', 'text/html; charset=utf-8')

  if (url.pathname === '/') {
    return res.end('<h1>Inicio</h1>')
  }

  if (url.pathname === '/suma') {
    const a = Number(url.searchParams.get('a'))
    const b = Number(url.searchParams.get('b'))
    if (isNaN(a) || isNaN(b)) {
      res.statusCode = 400
      return res.end('<h1>Error 400</h1><p>a y b deben ser números</p>')
    }
    return res.end(`<h1>${a + b}</h1>`)
  }

  if (url.pathname === '/saludo') {
    const nombre = url.searchParams.get('nombre') || 'desconocido'
    return res.end(`<h1>Hola ${nombre}</h1>`)
  }

  res.statusCode = 404
  res.end('<h1>Error 404</h1>')
})

const PORT = process.env.PORT || 3000
servidor.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))
