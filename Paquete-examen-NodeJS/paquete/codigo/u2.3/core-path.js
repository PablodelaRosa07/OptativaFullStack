// Construir y descomponer rutas
const path = require('path')
const ruta = path.join(__dirname, 'datos', 'notas.txt')
console.log(ruta)
console.log(path.basename(ruta))
console.log(path.extname(ruta))
console.log(path.dirname(ruta))
