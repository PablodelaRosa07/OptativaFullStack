// Crear nuestra propia promesa
function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Pasaron ${ms} ms`), ms)
  })
}
async function main() {
  console.log('Empiezo')
  console.log(await esperar(1000))
  // Varias a la vez: Promise.all espera a todas
  const r = await Promise.all([esperar(300), esperar(200)])
  console.log(r)
}
main()
