const EventEmitter = require('events')

class Sensor extends EventEmitter {
    constructor() {
        super()
    }

    registrarLectura(valor) {
        this.emit('lectura', valor)
    }
}

const sensor = new Sensor()
sensor.once('lectura', function (valor) {
    console.log('Primera lectura recibida:', valor)
})
sensor.on('lectura', function (valor) {
    console.log('Lectura actual:', valor)
})

const args = process.argv.slice(2)
console.log('Argumentos:', args)
sensor.registrarLectura(20)
sensor.registrarLectura(25)