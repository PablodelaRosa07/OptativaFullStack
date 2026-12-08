// El servidor web más sencillo (Ctrl + C para parar)
const http = require('http')

const servidor = http.createServer((req, res) => {
  res.statusCode = 200 // 200 = OK
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end('<h1>Hola desde Node.js</h1>')
})

servidor.listen(3000, () => {
  console.log('Servidor en http://localhost:3000')
})
