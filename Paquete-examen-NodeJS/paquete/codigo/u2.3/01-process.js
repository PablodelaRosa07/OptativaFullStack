// Información del proceso actual:  node 01-process.js uno dos
console.log('PID ........', process.pid)
console.log('Node .......', process.version)
console.log('Sistema ....', process.platform, process.arch)
console.log('Carpeta ....', process.cwd())
console.log('Argumentos .', process.argv.slice(2))
console.log('Activo (s) .', process.uptime().toFixed(3))
