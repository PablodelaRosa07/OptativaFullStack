// Lectura SÍNCRONA (bloqueante)
const fs = require('fs')
console.log('1. Antes de leer el fichero')
// Node se queda esperando en esta línea:
const texto = fs.readFileSync('archivo.txt', 'utf8')
console.log('2. Contenido:', texto.trim())
console.log('3. Después de leer el fichero')
