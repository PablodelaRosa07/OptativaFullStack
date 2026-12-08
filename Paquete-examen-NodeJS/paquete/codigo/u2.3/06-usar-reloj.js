// Usamos nuestro módulo (Ctrl + C para parar)
const Reloj = require('./reloj')
const reloj = new Reloj()

reloj.on('tictac', () => {
  console.log(reloj.hora())
})
