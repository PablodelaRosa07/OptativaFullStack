// Más allá de console.log
const alumnos = [
  { nombre: 'Ana', nota: 7.5 },
  { nombre: 'Luis', nota: 4 },
]
console.table(alumnos)
console.error('Error: falta el fichero notas.json')
console.time('bucle')
for (let i = 0; i < 1e6; i++) {}
console.timeEnd('bucle')
