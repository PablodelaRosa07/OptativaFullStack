// Recibir datos desde la terminal:  node core-saludo.js Lucía
const [nombre] = process.argv.slice(2)
if (!nombre) {
  console.error('Uso: node core-saludo.js <nombre>')
  process.exit(1) // termina con código de error
}
console.log(`Hola, ${nombre}`)
const puerto = process.env.PORT || 3000
console.log('Puerto:', puerto)
