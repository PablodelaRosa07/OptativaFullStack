// Mismo ejemplo, sin anidar: funciones con nombre
const fs = require('fs')
function leerA() {
  fs.readFile('a.txt', 'utf8', leerB)
}
function leerB(err, a) {
  if (err) return console.error(err)
  fs.readFile('b.txt', 'utf8', (err, b) => mostrar(a, b))
}
function mostrar(a, b) {
  console.log(a.trim(), b.trim())
}
leerA()
