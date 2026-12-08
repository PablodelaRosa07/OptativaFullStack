// Leer 3 ficheros EN ORDEN con callbacks (callback hell)
const fs = require('fs')
fs.readFile('a.txt', 'utf8', (err, a) => {
  if (err) return console.error(err)
  fs.readFile('b.txt', 'utf8', (err, b) => {
    if (err) return console.error(err)
    fs.readFile('c.txt', 'utf8', (err, c) => {
      if (err) return console.error(err)
      console.log(a.trim(), b.trim(), c.trim())
    })
  })
})
