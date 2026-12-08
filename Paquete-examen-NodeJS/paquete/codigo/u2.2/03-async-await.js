// Lo mismo con async/await (la forma moderna)
const fs = require('fs/promises')
async function leerTodo() {
  try {
    const a = await fs.readFile('a.txt', 'utf8')
    const b = await fs.readFile('b.txt', 'utf8')
    const c = await fs.readFile('c.txt', 'utf8')
    console.log(a.trim(), b.trim(), c.trim())
  } catch (err) {
    console.error('Error:', err.message)
  }
}
leerTodo()
