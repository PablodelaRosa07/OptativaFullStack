// Ejercicio 1: mi ficha del equipo
const os = require('os')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')

const ruta = path.join(__dirname, 'ficha.txt')
const texto =
  `Id: ${crypto.randomUUID()}\n` +
  `Usuario: ${os.userInfo().username}\n` +
  `Sistema: ${os.type()}\n` +
  `CPUs: ${os.cpus().length}\n`

fs.writeFileSync(ruta, texto)
console.log(fs.readFileSync(ruta, 'utf8'))
