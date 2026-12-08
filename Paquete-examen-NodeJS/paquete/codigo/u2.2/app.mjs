// app.mjs -> importamos con import (la extensión es obligatoria)
import config, { nombre, saludar } from './datos.mjs'
console.log(nombre, config.curso)
console.log(saludar())
