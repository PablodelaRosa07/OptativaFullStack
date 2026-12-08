// Cuenta atrás con setInterval y setTimeout
let segundos = 3
const intervalo = setInterval(() => {
  console.log(segundos)
  segundos--
  if (segundos === 0) {
    clearInterval(intervalo) // paramos la repetición
    console.log('¡Despegue!')
  }
}, 1000)

const aviso = setTimeout(() => {
  console.log('Nunca sale')
}, 5000)
clearTimeout(aviso) // cancelamos antes de que salte
