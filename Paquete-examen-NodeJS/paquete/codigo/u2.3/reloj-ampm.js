// Reloj en formato 12 horas + evento 'minuto'  (Ctrl + C para parar)
// Uso:  node reloj-ampm.js
const EventEmitter = require('events')

class Reloj extends EventEmitter {
  constructor() {
    super()
    this.ultimoMinuto = new Date().getMinutes()
    setInterval(() => {
      this.emit('tictac')
      const m = new Date().getMinutes() // extra
      if (m !== this.ultimoMinuto) {
        this.ultimoMinuto = m
        this.emit('minuto')
      }
    }, 1000)
  }
  hora() {
    const d = new Date()
    const dos = (n) => String(n).padStart(2, '0')
    const h24 = d.getHours()
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12
    const ampm = h24 < 12 ? 'am' : 'pm'
    return `${dos(h12)}:${dos(d.getMinutes())}:${dos(d.getSeconds())} ${ampm}`
  }
}

module.exports = Reloj

// Si se ejecuta directamente, demostración:
if (require.main === module) {
  const reloj = new Reloj()
  reloj.on('tictac', () => console.log(reloj.hora()))
  reloj.on('minuto', () => console.log('--- cambió el minuto ---'))
}
