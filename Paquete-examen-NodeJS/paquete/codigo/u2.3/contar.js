// Ejercicio 3: contar trozos y bytes -> node contar.js fichero.ext
const fs = require('fs')
const fichero = process.argv[2] || 'video.mp4'
const lectura = fs.createReadStream(fichero)

let trozos = 0
let bytes = 0

lectura.on('data', (chunk) => {
  trozos++
  bytes += chunk.length
})
lectura.on('end', () => {
  console.log(`${trozos} trozos, ${bytes} bytes`)
})
lectura.on('error', (err) => {
  console.error('Error:', err.message)
})
