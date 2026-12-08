// Emisor de eventos (patrón observador)
const EventEmitter = require('events')
const emisor = new EventEmitter()

// on: escucha siempre
emisor.on('saludo', (msg) => console.log('on ->', msg))
// once: escucha solo la primera vez
emisor.once('saludo', (msg) => console.log('once ->', msg))

emisor.emit('saludo', 'Primera emisión')
emisor.emit('saludo', 'Segunda emisión')
emisor.removeAllListeners('saludo')
emisor.emit('saludo', 'Tercera') // nadie escucha
