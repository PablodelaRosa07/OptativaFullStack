// Lo mismo con promesas: .then() y .catch()
const fs = require('fs/promises')
fs.readFile('a.txt', 'utf8')
  .then((a) => {
    console.log('Leído a:', a.trim())
    return fs.readFile('b.txt', 'utf8')
  })
  .then((b) => console.log('Leído b:', b.trim()))
  .catch((err) => console.error('Error:', err.message))
