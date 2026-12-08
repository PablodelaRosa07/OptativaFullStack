// datos.js -> módulo CommonJS
const nombre = 'Jesús Doña'
const email = 'jesusd@ejemplo.com'

function saludar() {
  return `Hola, soy ${nombre}`
}

module.exports = { nombre, email, saludar }
