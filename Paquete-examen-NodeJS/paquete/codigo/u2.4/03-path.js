// Trabajar con rutas de ficheros
const path = require('path')
console.log(__dirname) // carpeta de este fichero
console.log(__filename) // ruta completa del fichero
console.log(path.join(__dirname, 'recursos', 'index.html'))
console.log(path.basename('/fotos/2025/playa.jpg'))
console.log(path.extname('playa.jpg'))
console.log(path.dirname('/fotos/2025/playa.jpg'))
