// El módulo se ejecuta UNA sola vez: a y b son el MISMO objeto (caché)
const a = require('./contador')
const b = require('./contador')
a.sumar()
a.sumar()
console.log(b.sumar()) // 3
console.log(a === b) // true
