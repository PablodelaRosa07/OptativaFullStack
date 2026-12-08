// C2: Temporizador extends EventEmitter
//     emite 'segundo' cada segundo (con el número) y 'fin' a los N segundos.
// Uso: node c2-temporizador.js 3
const EventEmitter = require('events')

class Temporizador extends EventEmitter {
  constructor(n) {
    super()
    this.n = n
    this.actual = 0
    this.intervalo = setInterval(() => {
      this.actual++
      this.emit('segundo', this.actual)
      if (this.actual >= this.n) {
        clearInterval(this.intervalo)
        this.emit('fin')
      }
    }, 1000)
  }
}

const n = Number(process.argv[2])
if (isNaN(n) || n <= 0) {
  console.error('Uso: node c2-temporizador.js <segundos>')
  process.exit(1)
}

const t = new Temporizador(n)
t.on('segundo', (s) => console.log(`Segundo ${s}`))
t.once('fin', () => console.log('¡Fin!'))
