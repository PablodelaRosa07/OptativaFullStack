/*
Ejercicio 2: Script CLI con process.argv y path (U2.3)
Enunciado: Crea un script que reciba por consola un nombre de fichero y un texto, construya la ruta dentro de una carpeta logs junto al script usando path.join y __dirname, y añada el texto al final del fichero (sin borrar lo anterior). Si falta algún argumento, debe mostrar un error por console.error y salir con código 1.
*/

const fs = require('fs')
const path = require('path')

const args = process.argv.slice(2)
const nombreFichero = args[0]
const mensaje = args[1]

if (!nombreFichero || !mensaje) {
    console.error('Uso: node log.js <fichero> <mensaje>')
    process.exit(1)
}

const carpetaLogs = path.join(__dirname, 'logs')
const rutaCompleta = path.join(carpetaLogs, nombreFichero)

fs.mkdirSync(carpetaLogs, { recursive: true })
fs.appendFileSync(rutaCompleta, mensaje + '\n', 'utf8')
console.log('Guardado en:', rutaCompleta)

