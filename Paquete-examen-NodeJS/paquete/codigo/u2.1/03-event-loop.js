// ¿En qué orden se ejecuta? -> A, B, C
console.log('A. Inicio')
setTimeout(() => {
  console.log('C. Timeout de 0 ms')
}, 0)
console.log('B. Fin del código síncrono')
