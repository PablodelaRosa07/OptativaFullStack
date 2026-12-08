// app.js -> importamos con require
const datos = require('./datos') // sin .js
console.log(datos.nombre, datos.email)
console.log(datos.saludar())
// Con desestructuración:
const { saludar } = require('./datos')
console.log(saludar())
