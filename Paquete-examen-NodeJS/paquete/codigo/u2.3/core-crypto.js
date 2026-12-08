// Identificadores, hashes y aleatorios seguros
const crypto = require('crypto')
console.log(crypto.randomUUID())
const hash = crypto.createHash('sha256').update('1234').digest('hex')
console.log(hash)
console.log(crypto.randomInt(1, 7)) // dado: de 1 a 6
