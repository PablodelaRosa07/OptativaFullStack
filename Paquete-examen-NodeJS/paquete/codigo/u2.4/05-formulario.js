// GET -> devuelve el formulario · POST -> recibe los datos a trozos
const http = require('http')
const fs = require('fs')
const path = require('path')

const formulario = fs.readFileSync(path.join(__dirname, 'recursos', 'formulario.html'))

const servidor = http.createServer((req, res) => {
  if (req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end(formulario)
  }

  if (req.method === 'POST') {
    let cuerpo = '' // los datos llegan a trozos
    req.on('data', (chunk) => { cuerpo += chunk })
    req.on('end', () => {
      const params = new URLSearchParams(cuerpo)
      const datos = Object.fromEntries(params)
      console.log('Texto recibido:', cuerpo)
      console.log('Como objeto:', datos)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(datos))
    })
  }
})

servidor.listen(3000, () => console.log('En el puerto 3000'))
