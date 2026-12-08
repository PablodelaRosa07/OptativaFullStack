// Un pedido avisa a varias partes del programa
const EventEmitter = require('events')
const tienda = new EventEmitter()
tienda.on('pedido', (p) => {
  console.log(`Enviar email: pedido de ${p.producto}`)
})
tienda.on('pedido', (p) => {
  console.log(`Restar ${p.cantidad} del stock`)
})
const pedido = { producto: 'teclado', cantidad: 2 }
tienda.emit('pedido', pedido)
