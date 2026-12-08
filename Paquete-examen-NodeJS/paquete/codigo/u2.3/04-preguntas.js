// stdin = teclado, stdout = pantalla
const { stdin, stdout } = process
const persona = {} // aquí guardamos las respuestas

function preguntar(pregunta, callback) {
  stdout.write(pregunta + ': ')
  stdin.once('data', (resp) => {
    callback(resp.toString().trim())
  })
}

function guardarNombre(nombre) {
  persona.nombre = nombre
  const p = `Hola ${nombre}, ¿cuántos años tienes?`
  preguntar(p, guardarEdad)
}

function guardarEdad(edad) {
  persona.edad = Number(edad)
  const tipo = persona.edad >= 18 ? 'mayor' : 'menor'
  stdout.write(`${persona.nombre} es ${tipo} de edad\n`)
  process.exit()
}

preguntar('¿Cómo te llamas?', guardarNombre)
