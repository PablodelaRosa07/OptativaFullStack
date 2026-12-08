// Ejercicio 2: calculadora en la terminal -> node calc.js 8 2
const [a, b] = process.argv.slice(2).map(Number)

if (isNaN(a) || isNaN(b)) {
  console.error('Uso: node calc.js <num1> <num2>')
  process.exit(1)
}

console.time('cálculo')
console.table({
  suma: a + b,
  resta: a - b,
  producto: a * b,
  division: a / b,
})
console.timeEnd('cálculo')
