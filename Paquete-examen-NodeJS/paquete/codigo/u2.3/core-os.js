// Información del equipo
const os = require('os')
const gb = (bytes) => (bytes / 1024 ** 3).toFixed(1)
console.log('Usuario:', os.userInfo().username)
console.log('Sistema:', os.type(), os.release())
console.log('CPUs   :', os.cpus().length)
console.log('RAM    :', gb(os.totalmem()), 'GB')
console.log('Libre  :', gb(os.freemem()), 'GB')
