// ¿Dónde está el fichero? ¿Desde dónde se ejecuta?
// Prueba:  node sub/global-rutas.js   (desde u2.3)  y desde dentro de sub/
console.log('__dirname :', __dirname)
console.log('__filename:', __filename)
console.log('cwd()     :', process.cwd())

// Ruta segura a un fichero junto al script
const path = require('path')
const ruta = path.join(__dirname, 'datos.json')
console.log('Leería    :', ruta)
