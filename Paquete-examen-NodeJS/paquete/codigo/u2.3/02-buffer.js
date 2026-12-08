// Un buffer: una tira de bytes de tamaño fijo
const buf = Buffer.alloc(26) // 26 bytes a cero
for (let i = 0; i < buf.length; i++) {
  buf[i] = 97 + i // 97 es la 'a' en ASCII
}
console.log(buf.toString('ascii'))

const texto = '½ + ¼ = ¾'
console.log(texto.length, 'caracteres')
console.log(Buffer.byteLength(texto), 'bytes')
