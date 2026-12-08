// C1: lee a.txt, b.txt y c.txt EN PARALELO y escribe resumen.txt
//     con una línea por fichero: nombre y número de caracteres.
const fs = require('fs/promises')
const path = require('path')

async function main() {
  try {
    const nombres = ['a.txt', 'b.txt', 'c.txt']
    const textos = await Promise.all(
      nombres.map((n) => fs.readFile(path.join(__dirname, n), 'utf8'))
    )
    const lineas = nombres.map((n, i) => `${n}: ${textos[i].length} caracteres`)
    await fs.writeFile(path.join(__dirname, 'resumen.txt'), lineas.join('\n') + '\n')
    console.log(lineas.join('\n'))
  } catch (err) {
    console.error('Error:', err.message)
    process.exit(1)
  }
}
main()
