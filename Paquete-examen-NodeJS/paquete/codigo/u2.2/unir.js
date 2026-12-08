// Práctica: unir a.txt + b.txt + c.txt en todo.txt
const fs = require('fs/promises')

async function unir() {
  try {
    const a = await fs.readFile('a.txt', 'utf8')
    const b = await fs.readFile('b.txt', 'utf8')
    const c = await fs.readFile('c.txt', 'utf8')
    await fs.writeFile('todo.txt', a + b + c)
    console.log('todo.txt creado correctamente')
  } catch (err) {
    console.error('Error:', err.message)
  }
}

// EXTRA: leer los 3 a la vez con Promise.all
async function unirParalelo() {
  try {
    const [a, b, c] = await Promise.all([
      fs.readFile('a.txt', 'utf8'),
      fs.readFile('b.txt', 'utf8'),
      fs.readFile('c.txt', 'utf8'),
    ])
    await fs.writeFile('todo-paralelo.txt', a + b + c)
    console.log('todo-paralelo.txt creado correctamente')
  } catch (err) {
    console.error('Error:', err.message)
  }
}

unir()
unirParalelo()
