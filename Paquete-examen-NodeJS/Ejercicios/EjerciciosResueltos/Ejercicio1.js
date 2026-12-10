/*
Ejercicio 1: Traza del Event Loop y asincronía (U2.1 – U2.2)
Enunciado: Indica el orden exacto de salida por consola al ejecutar 
este código y justifica brevemente qué ocurre con cada llamada:
*/


const fs = require('fs')

console.log('1')
setTimeout(function () {
    console.log('2')
}, 0)
fs.readFile('a.txt', 'utf8', function (err, data) {
    console.log('3')
})
console.log('4')


/*
Solución:

Primero salen 1 y 4 (código síncrono en el call stack / único hilo).

El setTimeout de 0 ms envía su callback a la cola cuando toca y espera a que el call stack quede vacío.

fs.readFile delega la lectura de E/S al sistema/APIs de Node y su 
callback se ejecuta cuando el SO termina y el event loop lo mete en 
la pila (normalmente 2 antes que 3 si a.txt requiere lectura del 
sistema, aunque en E/S real el orden entre temporizador e I/O puede 
depender del ciclo si el archivo ya está listo; 
en este ejercicio clásico de clase la secuencia esperada es 1, 4, 2, 3).
*/