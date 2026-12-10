const fs = require('fs/promises')
const path = require('path')

async function leerYGuardar() {
    try {
        const rutaEntrada = path.join(__dirname, 'datos', 'entrada.txt')
        const rutaSalida = path.join(__dirname, 'datos', 'salida.txt')

        // Lectura secuencial
        const texto = await fs.readFile(rutaEntrada, 'utf8')

        // Lectura en paralelo de varios ficheros
        const resultados = await Promise.all([
            fs.readFile(rutaEntrada, 'utf8'),
            fs.readFile(rutaEntrada, 'utf8')
        ])

        await fs.writeFile(rutaSalida, texto + '\n' + resultados.length)
        console.log('Proceso terminado')
    } catch (error) {
        console.error('Error:', error.message)
    }
}

leerYGuardar()