// Ejercicio 4: termostato con eventos
const EventEmitter = require('events')
const termostato = new EventEmitter()

termostato.once('temperatura', () => {
  console.log('Termostato encendido')
})

termostato.on('temperatura', (t) => {
  console.log(`Temperatura: ${t} ºC`)
})

termostato.on('temperatura', (t) => {
  if (t > 30) console.log('¡Aviso! Hace calor')
})

const datos = [22, 31, 27]
datos.forEach((t) => termostato.emit('temperatura', t))
