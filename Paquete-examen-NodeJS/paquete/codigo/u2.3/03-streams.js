// Copiar un fichero a trozos (chunks)
const fs = require('fs')
const lectura = fs.createReadStream('nombres.txt')
const escritura = fs.createWriteStream('copia.txt')

lectura.pipe(escritura) // lo que se lee, se escribe

lectura
  .on('data', (chunk) => {
    console.log('Leídos', chunk.length, 'bytes')
  })
  .on('end', () => console.log('Terminé de leer'))
