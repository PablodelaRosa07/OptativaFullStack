// Crear, escribir y leer ficheros
const fs = require('fs')
fs.mkdirSync('datos', { recursive: true })
fs.writeFileSync('datos/notas.txt', 'Ana 7\n')
fs.appendFileSync('datos/notas.txt', 'Luis 5\n')
console.log(fs.readFileSync('datos/notas.txt', 'utf8'))
console.log(fs.readdirSync('datos'))
console.log(fs.existsSync('datos/otro.txt'))
