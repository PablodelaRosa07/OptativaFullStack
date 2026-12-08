// Lectura ASÍNCRONA (no bloqueante)
const fs = require('fs')
console.log('1. Antes de leer el fichero')
// El callback se ejecutará cuando termine:
fs.readFile('archivo.txt', 'utf8', (err, texto) => {
  if (err) return console.error(err.message)
  console.log('3. Contenido:', texto.trim())
})
console.log('2. Pedida la lectura (no espero)')

// PRÁCTICA (paso 5): cambia 'archivo.txt' por 'no-existe.txt'.
// Resultado: no se cae el programa, entra en el if (err) y muestra
// "ENOENT: no such file or directory..."
