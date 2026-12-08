// reloj.js -> una clase que HEREDA de EventEmitter
const EventEmitter = require('events')

class Reloj extends EventEmitter {
  constructor() {
    super() // obligatorio al heredar
    // cada segundo emite el evento 'tictac'
    setInterval(() => this.emit('tictac'), 1000)
  }
  hora() {
    const d = new Date()
    const dos = (n) => String(n).padStart(2, '0')
    const h = dos(d.getHours())
    const m = dos(d.getMinutes())
    const s = dos(d.getSeconds())
    return `${h}:${m}:${s}`
  }
}

module.exports = Reloj
