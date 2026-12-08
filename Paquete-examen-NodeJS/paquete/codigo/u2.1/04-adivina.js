// ¿En qué orden saldrán?
// Respuesta típica: 1, 4, 2, 3
//  - 1 y 4: código síncrono (primero)
//  - 2: setTimeout de 0 ms (cola de timers)
//  - 3: la lectura del fichero tiene que ir al disco (termina después)
const fs = require('fs')
console.log('1')
setTimeout(() => console.log('2'), 0)
fs.readFile(__filename, () => {
  console.log('3')
})
console.log('4')
