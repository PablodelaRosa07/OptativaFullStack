# Node.js · Apuntes sencillos para resolver el examen

**Cómo usar este documento:** ve al apartado de lo que te pidan (usa Ctrl+F), copia la plantilla y cambia los nombres. Cada plantilla lleva explicado qué hace cada línea.

---

# 0. Lo básico en 1 minuto

- **Node.js** = JavaScript fuera del navegador (motor V8). No es framework ni librería: es un **entorno de ejecución**.
- Trabaja con **un solo hilo** y **no se queda esperando**: lo lento (ficheros, red, BD) lo manda hacer y sigue. Cuando termina, avisa con un **callback / promesa**.
- **Core** (viene con Node, sin instalar): `fs` `path` `http` `events` `os` `crypto` `process`.
- **Express** = hacer servidores web más fácil que con `http`.
- **EJS** = HTML con datos dentro (`<%= dato %>`).
- **Router** = repartir las rutas en varios ficheros.
- **MongoDB + Mongoose** = guardar datos. **dotenv + `.env`** = guardar contraseñas fuera del código.
- **CRUD** = Crear (POST) · Leer (GET) · Actualizar (PUT) · Borrar (DELETE).

### Teoría en una frase (por si la preguntan)

| Pregunta | Respuesta |
|---|---|
| ¿Qué es Node? | Entorno de ejecución de JS fuera del navegador, basado en V8 |
| ¿Paralelo o concurrente? | **Concurrente**: un hilo que alterna tareas |
| ¿Qué es el event loop? | Cuando la pila está vacía, saca el siguiente callback de la cola y lo ejecuta |
| ¿Cuándo no usar Node? | Cálculo muy pesado: bloquea el único hilo |
| ¿Qué es un callback? | Función que se pasa a otra para que se ejecute cuando termine |
| ¿Qué es una promesa? | Un resultado que llegará en el futuro (`then` si va bien, `catch` si falla) |
| ¿Qué es npm? | Gestor de paquetes de Node |
| ¿Qué es `package.json`? | La ficha del proyecto: nombre, scripts y dependencias |
| ¿Por qué `node_modules` no se sube? | Pesa mucho y se recrea con `npm install` |
| ¿Qué es un middleware? | Función `(req, res, next)` que se ejecuta en medio de la petición |
| ¿Qué es MEAN? | MongoDB + Express + Angular + Node |
| ¿GET o POST? | GET: datos en la URL. POST: datos en el cuerpo. La seguridad la da HTTPS |
| ¿Qué es Mongoose? | Librería (ODM) para usar MongoDB con esquemas y modelos |

---

# 1. "Si piden X, uso Y"

| Si el enunciado dice… | Uso |
|---|---|
| Leer / escribir / añadir a un fichero | `fs` |
| Ruta de un fichero | `path.join(__dirname, 'carpeta', 'fichero.txt')` |
| Datos al ejecutar (`node app.js Ana 5`) | `process.argv.slice(2)` |
| Preguntar por teclado | `process.stdin` / `process.stdout` |
| Información del equipo (usuario, CPUs, RAM) | `os` |
| Id único, hash, número aleatorio | `crypto` |
| Esperar X segundos / repetir cada X segundos | `setTimeout` / `setInterval` |
| "Avisar cuando pase algo", "emitir un evento" | `EventEmitter` (`on`, `once`, `emit`) |
| Copiar / leer un fichero grande | streams (`createReadStream`, `pipe`) |
| Servidor **sin** Express | `http.createServer` |
| Servidor web con páginas | Express |
| Página HTML con datos | EJS + `res.render` |
| Muchas rutas / "organiza las rutas" | `express.Router()` |
| Guardar datos / base de datos | Mongoose |
| Cadena de conexión / puerto / contraseña | `.env` + `dotenv` |
| Crear / editar / borrar desde la web | CRUD (POST / PUT / DELETE) |
| "Qué sale por consola" | Regla de la asincronía (apartado 3) |

---

# 2. Node puro (core)

## 2.1 Ejecutar y comandos

```
node fichero.js          ejecutar
node --watch app.js      ejecutar y reiniciar al guardar
Ctrl + C                 parar un programa que no termina
node -v    npm -v        versiones
```

## 2.2 Leer y escribir ficheros (fs)

### Versión sencilla (síncrona): la más fácil de escribir

```js
const fs = require('fs')

fs.mkdirSync('datos', { recursive: true })        // crear carpeta
fs.writeFileSync('datos/notas.txt', 'Ana 7\n')    // crear o SOBRESCRIBIR
fs.appendFileSync('datos/notas.txt', 'Luis 5\n')  // añadir al final
const texto = fs.readFileSync('datos/notas.txt', 'utf8')   // leer
console.log(texto)
console.log(fs.readdirSync('datos'))              // lista de ficheros
console.log(fs.existsSync('datos/otro.txt'))      // true / false
```

> **Sin `'utf8'` te devuelve un Buffer (números), no texto.** Es el fallo más típico.

### Versión asíncrona con callback

```js
fs.readFile('a.txt', 'utf8', (err, texto) => {
  if (err) return console.error('Error:', err.message)   // siempre comprobar err
  console.log(texto)
})
```

### Versión moderna (promesas + async/await) ← la recomendada

```js
const fs = require('fs/promises')      // OJO: 'fs/promises'

async function main() {
  try {
    const texto = await fs.readFile('a.txt', 'utf8')
    await fs.writeFile('copia.txt', texto)
    console.log('Hecho')
  } catch (err) {
    console.error('Error:', err.message)
  }
}
main()
```

### Trabajar con JSON (muy útil en ejercicios)

```js
const datos = JSON.parse(fs.readFileSync('datos.json', 'utf8'))      // texto -> objeto
fs.writeFileSync('datos.json', JSON.stringify(datos, null, 2))       // objeto -> texto
```

### Borrar un fichero (no sale en las diapositivas, pero puede servir)

```js
fs.unlinkSync('copia.txt')
```

## 2.3 Rutas (path)

```js
const path = require('path')
const ruta = path.join(__dirname, 'datos', 'notas.txt')
path.basename(ruta)   // notas.txt
path.extname(ruta)    // .txt
path.dirname(ruta)    // carpeta que lo contiene
```

- `__dirname` = carpeta donde está **este fichero**. `process.cwd()` = carpeta **desde la que lanzaste** `node`.
- Usa siempre `path.join(__dirname, ...)`: funciona desde cualquier sitio.
- `path` solo maneja texto, **no comprueba si existe**.

## 2.4 Datos desde la terminal (process.argv)

`node calc.js 8 2`

```js
const [a, b] = process.argv.slice(2).map(Number)   // slice(2) quita 'node' y el script
if (isNaN(a) || isNaN(b)) {
  console.error('Uso: node calc.js <num1> <num2>')
  process.exit(1)                                   // 1 = error, 0 = todo bien
}
console.table({ suma: a + b, resta: a - b, producto: a * b, division: a / b })
```

- Todo lo que llega por `argv` es **texto** → conviértelo con `Number(...)`.
- Variables de entorno: `process.env.PORT || 3000` (si no existe, usa 3000).
- Otras: `process.pid`, `process.version`, `process.platform`, `process.cwd()`, `process.uptime()`.

## 2.5 Preguntar por teclado (stdin / stdout)

```js
const { stdin, stdout } = process

function preguntar(texto, callback) {
  stdout.write(texto + ': ')
  stdin.once('data', (resp) => callback(resp.toString().trim()))   // once = una sola vez
}

preguntar('¿Cómo te llamas?', (nombre) => {
  preguntar('¿Edad?', (edad) => {
    console.log(`${nombre} es ${Number(edad) >= 18 ? 'mayor' : 'menor'} de edad`)
    process.exit()
  })
})
```

## 2.6 Temporizadores

```js
setTimeout(() => console.log('Una vez, a los 2 s'), 2000)

let n = 3
const id = setInterval(() => {
  console.log(n)
  n--
  if (n === 0) { clearInterval(id); console.log('¡Despegue!') }   // parar la repetición
}, 1000)
```

- `setTimeout` = una vez. `setInterval` = repite. Los dos devuelven un **id** para cancelar con `clearTimeout` / `clearInterval`.
- Un `setInterval` activo impide que el programa termine.

## 2.7 Sistema operativo (os) y crypto

```js
const os = require('os')
os.userInfo().username    // usuario
os.type()                 // Windows_NT, Linux, Darwin
os.cpus().length          // nº de CPUs
(os.totalmem() / 1024 ** 3).toFixed(1)   // RAM en GB
os.EOL                    // salto de línea del sistema

const crypto = require('crypto')
crypto.randomUUID()                                        // id único
crypto.createHash('sha256').update('1234').digest('hex')   // hash
crypto.randomInt(1, 7)                                     // 1 a 6 (el máximo no entra)
```

## 2.8 Objetos globales

`console`, `process`, `__dirname`, `__filename`, `setTimeout`, `setInterval`, `require`, `module`, `Buffer`, `globalThis`.

- **No existe `window`** en Node: es `globalThis`.
- Las variables que declaras en un fichero **no son globales** (cada fichero es un módulo).
- `console.table(array)`, `console.error()`, `console.time('x')` + `console.timeEnd('x')` (misma etiqueta).

## 2.9 Módulos propios

```js
// operaciones.js
function sumar(a, b) { return a + b }
module.exports = { sumar }            // exportar

// app.js
const { sumar } = require('./operaciones')   // './' obligatorio, sin .js
console.log(sumar(2, 3))
```

- Un módulo se ejecuta **una sola vez** (caché): dos `require` del mismo fichero devuelven **el mismo objeto**.
- Tipos: del core (`require('fs')`), propios (`require('./x')`), de terceros (`require('express')`).
- Módulos ES (Angular/TS): `export` / `import`, y en Node hay que usar `.mjs` o `"type": "module"`. En el curso usamos **CommonJS** (`require`).

## 2.10 npm

```
npm init -y            crear package.json
npm install express    instalar y apuntar en dependencies
npm install            instalar todo lo del package.json
npm uninstall express  desinstalar
npm start              ejecuta el script "start"
npm run dev            ejecuta el script "dev" (con run, salvo start)
npx cowsay hola        ejecutar sin instalar globalmente
```

```json
"scripts": { "start": "node app.js", "dev": "node --watch app.js" }
```

- `^1.6.0` = esa versión o una 1.x más moderna.
- `package-lock.json` = versiones exactas.
- `.gitignore` → `node_modules` y `.env`.

---

# 3. Asincronía: qué sale primero

## La regla para "¿qué sale por consola?"

1. **Primero todo el código normal**, de arriba abajo.
2. **Después** lo que iba con callback: `setTimeout`, `readFile`, `.then`…
3. Aunque el `setTimeout` sea de 0 ms, **espera** a que termine el código normal.
4. Si tienen que esperar a algo externo (leer un fichero), suelen salir **después** del `setTimeout(…, 0)`.

```js
console.log('1')
setTimeout(() => console.log('2'), 0)
fs.readFile(__filename, () => console.log('3'))
console.log('4')
// Salida: 1, 4, 2, 3
```

## Los 3 estilos (mismo resultado)

### Callbacks (el viejo; anidarlos = "callback hell")
```js
fs.readFile('a.txt', 'utf8', (err, a) => {
  if (err) return console.error(err)
  fs.readFile('b.txt', 'utf8', (err, b) => {
    if (err) return console.error(err)
    console.log(a, b)
  })
})
```

### Promesas
```js
const fs = require('fs/promises')
fs.readFile('a.txt', 'utf8')
  .then((a) => { console.log(a); return fs.readFile('b.txt', 'utf8') })   // devolver otra promesa las encadena
  .then((b) => console.log(b))
  .catch((err) => console.error(err.message))   // un solo catch para todo
```

### async / await (el recomendado)
```js
async function main() {
  try {
    const a = await fs.readFile('a.txt', 'utf8')
    const b = await fs.readFile('b.txt', 'utf8')
    console.log(a, b)
  } catch (err) { console.error(err.message) }
}
main()
```

- `async` delante de la función → **devuelve una promesa**.
- `await` solo funciona **dentro** de una función `async`.
- Errores con `try / catch`.

## Crear mi propia promesa

```js
function esperar(ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(`Pasaron ${ms} ms`), ms)   // resolve = va bien; reject = falla
  })
}
```

## Varias cosas a la vez: Promise.all

```js
const [a, b, c] = await Promise.all([
  fs.readFile('a.txt', 'utf8'),
  fs.readFile('b.txt', 'utf8'),
  fs.readFile('c.txt', 'utf8'),
])   // espera a todas; devuelve array en el mismo orden; si una falla, va al catch
```

---

# 4. Eventos y streams

## 4.1 EventEmitter

```js
const EventEmitter = require('events')
const emisor = new EventEmitter()

emisor.on('pedido', (p) => console.log('Siempre escucho:', p))   // cada vez
emisor.once('pedido', (p) => console.log('Solo la 1ª vez:', p))  // una vez
emisor.emit('pedido', { producto: 'teclado' })                   // lanzar el evento
emisor.removeAllListeners('pedido')                              // quitar oyentes
```

- Un `emit` ejecuta **todos** los oyentes, en el **orden en que se registraron**.
- Equivale al DOM: `addEventListener` = `on`.

### Mi propia clase emisora (muy preguntado)

```js
const EventEmitter = require('events')

class Reloj extends EventEmitter {
  constructor() {
    super()                                   // OBLIGATORIO al heredar
    setInterval(() => this.emit('tictac'), 1000)
  }
  hora() {
    const d = new Date()
    const dos = (n) => String(n).padStart(2, '0')     // 7 -> "07"
    return `${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`
  }
}
module.exports = Reloj

// usarlo:
const reloj = new Reloj()
reloj.on('tictac', () => console.log(reloj.hora()))
```

**Formato 12 h:** `const h12 = h % 12 === 0 ? 12 : h % 12` y `h < 12 ? 'am' : 'pm'`.

## 4.2 Buffer y streams

- **Buffer** = tira de bytes de tamaño fijo. `Buffer.alloc(26)`, `Buffer.from('hola')`. (`new Buffer()` está obsoleto.)
- `Buffer.byteLength('½')` cuenta **bytes**; `.length` cuenta **caracteres**. Con tildes y símbolos no coinciden.
- **Stream** = datos que llegan **a trozos (chunks)**. Sirve para ficheros grandes sin cargarlos enteros en memoria.

```js
const fs = require('fs')
const lectura = fs.createReadStream('origen.txt')
const escritura = fs.createWriteStream('copia.txt')
lectura.pipe(escritura)                         // conecta: lo que se lee se escribe

lectura.on('data', (chunk) => console.log('Trozo de', chunk.length, 'bytes'))
lectura.on('end', () => console.log('Terminé'))
lectura.on('error', (err) => console.error(err.message))   // sin esto, el programa se cae
```

- Cada trozo ≤ 64 KB (65 536 bytes). Nº de trozos = tamaño / 65 536 **redondeado hacia arriba**.
- `process.stdin` (teclado) y `process.stdout` (pantalla) también son streams.
- En un servidor: `req` es de lectura y `res` es de escritura.

---

# 5. Servidor con `http` (sin Express)

## 5.1 Lo mínimo

```js
const http = require('http')

const servidor = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end('<h1>Hola</h1>')            // OBLIGATORIO: si no, el navegador se queda cargando
})

servidor.listen(3000, () => console.log('http://localhost:3000'))
```

- La función se ejecuta **en cada petición**.
- `req.method` (GET, POST…) · `req.url` (`/contacto?x=1`).
- `res.writeHead(código, cabeceras)` o `res.statusCode = 404`.

## 5.2 Rutas a mano + 404

```js
const servidor = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  if (req.url === '/') {
    res.end('<h1>Inicio</h1>')
  } else if (req.url === '/contacto') {
    res.end('<h1>Contacto</h1>')
  } else {
    res.statusCode = 404
    res.end('<h1>Error 404</h1>')
  }
})
```

## 5.3 Datos por la URL (GET): `/saludo?nombre=Ana`

```js
const url = new URL(req.url, 'http://localhost')
if (url.pathname === '/saludo') {
  const nombre = url.searchParams.get('nombre') || 'desconocido'   // null si no existe
  return res.end(`<h1>Hola ${nombre}</h1>`)
}
```

Sumar: `Number(url.searchParams.get('a')) + Number(url.searchParams.get('b'))`.

## 5.4 Datos de un formulario (POST)

```js
if (req.method === 'POST') {
  let cuerpo = ''
  req.on('data', (chunk) => { cuerpo += chunk })        // llegan a trozos
  req.on('end', () => {
    const datos = Object.fromEntries(new URLSearchParams(cuerpo))   // { nombre: 'Ana', ... }
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(datos))
  })
}
```

El `name` de cada `<input>` es la clave con la que llega el dato.

## 5.5 Enviar un fichero HTML

```js
const ruta = path.join(__dirname, 'recursos', 'index.html')

// a) leyéndolo entero
fs.readFile(ruta, (err, datos) => {
  if (err) { res.writeHead(500); return res.end('Error') }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(datos)
})

// b) con stream (mejor para ficheros grandes)
res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
fs.createReadStream(ruta).pipe(res)
```

## 5.6 Códigos HTTP

| Código | Significa |
|---|---|
| 200 | OK |
| 201 | Creado |
| 302 | Redirección |
| 400 | Petición incorrecta |
| 404 | No encontrado |
| 500 | Error del servidor |

2xx bien · 3xx redirige · 4xx culpa del cliente · 5xx culpa del servidor.

---

# 6. Express

## 6.1 Instalar y arrancar

```
mkdir mi-app && cd mi-app
npm init -y
npm install express ejs
```

```js
const express = require('express')
const app = express()
const PORT = 3000

app.get('/', (req, res) => { res.send('¡Hola desde Express!') })
app.get('/contacto', (req, res) => { res.send('Contacto') })

app.listen(PORT, () => console.log(`http://localhost:${PORT}`))
```

## 6.2 Qué puede hacer `res`

| Quiero… | Escribo |
|---|---|
| Enviar texto / HTML | `res.send('...')` |
| Enviar JSON | `res.json({ ... })` |
| Mostrar una vista EJS | `res.render('vista', { datos })` |
| Ir a otra ruta | `res.redirect('/pokemon')` |
| Cambiar el código | `res.status(404)` (se encadena: `res.status(404).send('...')`) |
| Enviar un fichero | `res.sendFile(__dirname + '/views/x.html')` |

## 6.3 Datos en la ruta

```js
app.get('/usuario/:id', (req, res) => {
  res.send('Usuario ' + req.params.id)       // /usuario/7  -> "7"
})
app.get('/buscar', (req, res) => {
  res.send('Buscas ' + req.query.texto)      // /buscar?texto=hola
})
```

## 6.4 Ficheros estáticos (CSS, imágenes)

```js
app.use(express.static(__dirname + '/public'))
```

`public/css/estilos.css` → en el HTML: `href="/css/estilos.css"` (**sin escribir "public"**).

## 6.5 Middleware

```js
app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()                       // si no respondes, DEBES llamar a next()
})
```

## 6.6 Página 404

```js
// ...todas las rutas arriba...
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Error 404' })
})
```

> **Regla de oro: el ORDEN importa.** Express recorre de arriba abajo y **gana el primero que responde**. La 404 y las rutas generales van **siempre al final**. En Express 5 ya no vale `app.get('*', ...)`.

## 6.7 Leer datos de formularios y JSON

```js
app.use(express.urlencoded({ extended: true }))   // formularios HTML -> req.body
app.use(express.json())                           // JSON (fetch) -> req.body
```

Sin esto, `req.body` es `undefined`. **No hace falta body-parser.**

---

# 7. EJS (HTML con datos)

## 7.1 Configurar

```js
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
```

Las vistas están en `views/nombre.ejs`.

## 7.2 Las 3 etiquetas

| Etiqueta | Para qué | Ejemplo |
|---|---|---|
| `<%= x %>` | **Escribir** un valor (escapa el HTML → evita XSS) | `<h1><%= titulo %></h1>` |
| `<% js %>` | **Ejecutar** JS sin escribir (if, forEach…) | `<% if (a) { %>` |
| `<%- x %>` | Escribir **sin escapar** (para `include`) | `<%- include('partials/pie') %>` |

## 7.3 Enviar datos a la vista

```js
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Inicio', modulos: ['fs', 'http'] })
})
```

**El nombre que pones en `render` debe ser el mismo que usas en la vista** (si no: `x is not defined`).

## 7.4 Recorrer una lista y condicionar

```ejs
<% if (lista.length > 0) { %>
  <ul>
    <% lista.forEach(item => { %>
      <li><%= item.nombre %></li>
    <% }) %>
  </ul>
<% } else { %>
  <p>No hay nada todavía.</p>
<% } %>
```

## 7.5 Cabecera y pie compartidos (partials)

`views/partials/cabecera.ejs`:
```ejs
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title><%= titulo %></title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="/css/estilos.css">
</head>
<body>
  <nav><a href="/">Inicio</a> | <a href="/contacto">Contacto</a></nav>
  <div class="container">
```

`views/partials/pie.ejs`:
```ejs
  </div>
</body>
</html>
```

Cada vista:
```ejs
<%- include('partials/cabecera') %>
  <h1><%= titulo %></h1>
<%- include('partials/pie') %>
```

(`titulo` llega también a los partials.)

---

# 8. Router (rutas en varios ficheros)

`routes/web.js`:
```js
const express = require('express')
const router = express.Router()

router.get('/', (req, res) => res.render('index', { titulo: 'Inicio' }))
router.get('/contacto', (req, res) => res.render('contacto', { titulo: 'Contacto' }))

module.exports = router          // no olvidar
```

En `app.js`:
```js
app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))
```

> **URL final = prefijo de `app.use` + ruta del router.**
> `router.get('/crear')` con `app.use('/pokemon', …)` → `/pokemon/crear`.

Dentro del router se usa `router.get`, **no** `app.get`.

---

# 9. MongoDB, .env y Mongoose

## 9.1 Conceptos

| SQL | MongoDB |
|---|---|
| Tabla | **Colección** |
| Fila | **Documento** (como un JSON) |
| Columna | **Campo** |
| Clave primaria | **`_id`** (se crea solo) |

## 9.2 Atlas (la BD en la nube): 5 pasos

1. Crear cuenta en MongoDB Atlas.
2. Crear un **cluster gratis (M0)**.
3. **Database Access** → crear **usuario de BD** (contraseña sin `@` ni `#`).
4. **Network Access** → añadir tu IP o `0.0.0.0/0`.
5. **Connect → Drivers → Node.js** → copiar la cadena `mongodb+srv://...` y **añadir el nombre de la BD** al final.

```
mongodb+srv://USUARIO:CONTRASEÑA@cluster0.xxxxx.mongodb.net/pokemon
                                                          └─ nombre de la BD
```

## 9.3 Fichero `.env` (secretos)

`.env` (en la raíz del proyecto, **nunca a GitHub**):
```
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASEÑA@cluster0.xxxxx.mongodb.net/pokemon
```

`.gitignore`:
```
node_modules
.env
```

`.env.example` = copia del `.env` **sin valores reales** (ese sí se sube).

```
npm install dotenv mongoose
```

En `app.js`, **la primera línea**:
```js
require('dotenv').config({ quiet: true })
```
Después se usa `process.env.MONGODB_URI` y `process.env.PORT || 3000`.

## 9.4 Conectar

```js
const mongoose = require('mongoose')
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))
```

## 9.5 Modelo (un fichero por colección)

`models/pokemon.js`:
```js
const mongoose = require('mongoose')

const pokemonSchema = new mongoose.Schema({
  nombre: { type: String, required: true },     // obligatorio
  tipo: { type: String, required: true },
  descripcion: String,                          // opcional
  nivel: { type: Number, min: 1, max: 100 }     // con límites
})

// model('NombreModelo', esquema, 'nombre exacto de la colección en Atlas')
module.exports = mongoose.model('Pokemon', pokemonSchema, 'pokemon')
```

> El **3.er parámetro** es el nombre exacto de la colección. Si lo olvidas, Mongoose busca `pokemons` y la lista sale vacía.

## 9.6 Consultas (todas con `await`, dentro de una función `async`)

| Quiero… | Escribo |
|---|---|
| Todos | `await Pokemon.find()` |
| Con filtro | `await Pokemon.find({ tipo: 'Agua' })` |
| Ordenados | `await Pokemon.find().sort({ nombre: 1 })` (1 A→Z, -1 Z→A) |
| Uno por id | `await Pokemon.findById(id)` |
| Crear | `await Pokemon.create(datos)` |
| Modificar | `await Pokemon.findByIdAndUpdate(id, datos, { runValidators: true })` |
| Borrar | `await Pokemon.findByIdAndDelete(id)` |
| Contar | `await Pokemon.countDocuments()` |

`runValidators: true` hace que al **editar** también se apliquen las reglas del esquema (`required`, `min`, `max`).

---

# 10. CRUD completo (la plantilla más importante)

Ejemplo con **Pokémon**. Si te piden **Libros**, cambia: `Pokemon` → `Libro`, `pokemon` → `libros`, y los campos `nombre/tipo/descripcion` por `titulo/autor/anio`.

## 10.1 `app.js`

```js
require('dotenv').config({ quiet: true })           // 1ª línea
const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

app.use(express.static(__dirname + '/public'))
app.use(express.urlencoded({ extended: true }))     // formularios
app.use(express.json())                             // fetch con JSON

app.get('/', (req, res) => res.redirect('/pokemon'))
app.use('/pokemon', require('./routes/pokemon'))

app.use((req, res) => {                             // 404: la última
  res.status(404).render('404', { titulo: 'Error 404' })
})

app.listen(PORT, () => console.log(`http://localhost:${PORT}`))
```

## 10.2 `routes/pokemon.js` (las 6 rutas)

```js
const express = require('express')
const router = express.Router()
const Pokemon = require('../models/pokemon')

// 1. LISTAR   GET /pokemon
router.get('/', async (req, res) => {
  const arrayPokemon = await Pokemon.find()
  res.render('pokemon', { titulo: 'Pokémon', arrayPokemon })
})

// 2. FORMULARIO   GET /pokemon/crear     (¡ANTES que /:id!)
router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo Pokémon', datos: {} })
})

// 3. CREAR   POST /pokemon
router.post('/', async (req, res) => {
  const datos = req.body
  if (!datos.nombre || datos.nombre.trim() === '') {          // validar a mano
    return res.render('crear', { titulo: 'Nuevo Pokémon', datos, error: 'El nombre es obligatorio' })
  }
  try {
    await Pokemon.create(datos)
    res.redirect('/pokemon')                                  // volver al listado
  } catch (error) {
    res.render('crear', { titulo: 'Nuevo Pokémon', datos, error: 'Revisa los datos' })
  }
})

// 4. DETALLE   GET /pokemon/:id
router.get('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id)
    if (!pokemon) throw new Error('No existe')
    res.render('detalle', { titulo: pokemon.nombre, pokemon, error: false })
  } catch (error) {
    res.render('detalle', { titulo: 'Error', error: true, mensaje: 'Pokémon no encontrado' })
  }
})

// 5. EDITAR   PUT /pokemon/:id    (lo llama fetch, responde JSON)
router.put('/:id', async (req, res) => {
  try {
    await Pokemon.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    res.json({ estado: true, mensaje: 'Pokémon editado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar' })
  }
})

// 6. ELIMINAR   DELETE /pokemon/:id    (lo llama fetch, responde JSON)
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Pokemon.findByIdAndDelete(req.params.id)
    if (!borrado) return res.json({ estado: false, mensaje: 'No existe' })
    res.json({ estado: true, mensaje: 'Pokémon eliminado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

module.exports = router
```

**Por qué así:**
- `/crear` antes que `/:id`: si no, Express cree que "crear" es un id.
- Un `<form>` HTML **solo** envía GET o POST. **PUT y DELETE se hacen con `fetch`**, y el servidor responde **JSON** (no `redirect`); la redirección la hace el JS del navegador.
- `req.params.id` = lo que va en la URL. `req.body` = los datos enviados.

## 10.3 Vista listado `views/pokemon.ejs`

```ejs
<%- include('partials/cabecera') %>
  <h1>Listado</h1>
  <a class="btn btn-dark mb-3" href="/pokemon/crear">Nuevo</a>

  <% if (arrayPokemon.length > 0) { %>
    <table class="table">
      <thead class="table-dark">
        <tr><th>Nombre</th><th>Tipo</th><th>Descripción</th><th>Acción</th></tr>
      </thead>
      <tbody>
        <% arrayPokemon.forEach(pokemon => { %>
          <tr>
            <td><%= pokemon.nombre %></td>
            <td><%= pokemon.tipo %></td>
            <td><%= pokemon.descripcion %></td>
            <td><a class="btn btn-warning btn-sm" href="/pokemon/<%= pokemon.id %>">Editar</a></td>
          </tr>
        <% }) %>
      </tbody>
    </table>
  <% } else { %>
    <div class="alert alert-info">No hay Pokémon todavía.</div>
  <% } %>
<%- include('partials/pie') %>
```

(`pokemon.id` = el `_id` en texto.)

## 10.4 Vista crear `views/crear.ejs`

```ejs
<%- include('partials/cabecera') %>
  <h1>Nuevo Pokémon</h1>

  <% if (typeof error !== 'undefined') { %>
    <div class="alert alert-danger"><%= error %></div>
  <% } %>

  <form action="/pokemon" method="POST">
    <input class="form-control my-2" name="nombre" placeholder="Nombre" value="<%= datos.nombre %>">
    <input class="form-control my-2" name="tipo" placeholder="Tipo" value="<%= datos.tipo %>">
    <input class="form-control my-2" name="descripcion" placeholder="Descripción" value="<%= datos.descripcion %>">
    <button class="btn btn-dark" type="submit">Agregar</button>
    <a class="btn btn-secondary" href="/pokemon">Volver</a>
  </form>
<%- include('partials/pie') %>
```

- `action` = a dónde se envía. `method="POST"`.
- Los **`name`** de los inputs = los **campos del esquema**.
- `value="<%= datos.nombre %>"` conserva lo escrito si hay error.

## 10.5 Vista detalle (editar + eliminar) `views/detalle.ejs`

```ejs
<%- include('partials/cabecera') %>
  <% if (error) { %>
    <p><%= mensaje %></p>
    <a class="btn btn-dark" href="/pokemon">Volver</a>
  <% } else { %>
    <h1>Detalle</h1>

    <form id="editar" data-id="<%= pokemon.id %>">
      <input class="form-control my-2" name="nombre" value="<%= pokemon.nombre %>">
      <input class="form-control my-2" name="tipo" value="<%= pokemon.tipo %>">
      <input class="form-control my-2" name="descripcion" value="<%= pokemon.descripcion %>">
      <button class="btn btn-warning">Guardar cambios</button>
    </form>

    <hr>
    <button class="btn btn-danger" id="eliminar" data-id="<%= pokemon.id %>">Eliminar</button>
    <a class="btn btn-secondary" href="/pokemon">Volver</a>

    <script>
      // ELIMINAR  (DELETE)
      const btn = document.querySelector('#eliminar')
      btn?.addEventListener('click', async () => {
        if (!confirm('¿Seguro?')) return
        const resp = await fetch(`/pokemon/${btn.dataset.id}`, { method: 'DELETE' })
        const res = await resp.json()
        if (res.estado) window.location.href = '/pokemon'
        else alert(res.mensaje)
      })

      // EDITAR  (PUT)
      const form = document.querySelector('#editar')
      form?.addEventListener('submit', async (e) => {
        e.preventDefault()                                    // no recargar la página
        const datos = Object.fromEntries(new FormData(form))  // todos los campos a un objeto
        const resp = await fetch(`/pokemon/${form.dataset.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datos)
        })
        const res = await resp.json()
        if (res.estado) window.location.href = '/pokemon'
        else alert(res.mensaje)
      })
    </script>
  <% } %>
<%- include('partials/pie') %>
```

- `data-id="..."` guarda el id en el HTML; en JS se lee con `.dataset.id`.
- `e.preventDefault()` evita que el formulario recargue la página.
- PUT necesita `Content-Type: application/json` y `JSON.stringify` (y `express.json()` en el servidor).

## 10.6 Cómo añadir un campo nuevo (ej. `nivel`, número 1–100)

1. Esquema: `nivel: { type: Number, min: 1, max: 100 }`
2. `crear.ejs` y `detalle.ejs`: `<input type="number" name="nivel" min="1" max="100" value="<%= ... %>">`
3. Listado: `<th>Nivel</th>` y `<td><%= pokemon.nivel ?? '-' %></td>`
4. Las rutas **no cambian** (`req.body` y `FormData` ya lo llevan).

---

# 11. Orden de pasos para montar un proyecto desde cero

1. `mkdir proyecto && cd proyecto` → `npm init -y`
2. `npm install express ejs mongoose dotenv`
3. Crear `.gitignore` (`node_modules` y `.env`), `.env` (con `PORT` y `MONGODB_URI`) y `.env.example`.
4. En `package.json` → scripts: `"start": "node app.js"`, `"dev": "node --watch app.js"`.
5. Crear carpetas: `models/`, `routes/`, `views/partials/`, `public/css/`.
6. Escribir `app.js` (apartado 10.1).
7. Escribir `models/xxx.js` (9.5) y `routes/xxx.js` (10.2).
8. Escribir `views/partials/cabecera.ejs` y `pie.ejs`, y las vistas.
9. `npm run dev` y probar en `http://localhost:3000`.
10. Si algo falla, mira el apartado 12.

---

# 12. Errores típicos → causa → solución

| Lo que ves | Causa | Solución |
|---|---|---|
| Salen cosas desordenadas | Asincronía | Primero el código normal, luego los callbacks |
| `readFileSync` devuelve números/`<Buffer ...>` | Falta `'utf8'` | `fs.readFileSync(ruta, 'utf8')` |
| `x is not defined` en una vista | Nombre distinto en `render` y en la vista | Mismo nombre en los dos |
| `Failed to lookup view "x"` | No existe `views/x.ejs` | Revisar nombre, carpeta y extensión `.ejs` |
| `Cannot GET /ruta` | Ruta no definida / falta `app.use` / falta `module.exports = router` | Revisarlos |
| Una ruta da 404 aunque existe | Está escrita **después** de la 404 | Ponerla antes; la 404 siempre la última |
| `/crear` se toma como un id | `/crear` está después de `/:id` | Poner `/crear` antes |
| `req.body` es `undefined` | Faltan los middlewares | `express.urlencoded(...)` y `express.json()` |
| El navegador se queda cargando | Falta `res.end()` (con `http`) | Cerrar siempre la respuesta |
| `uri must be a string` | `.env` mal o `dotenv` no es la primera línea | Revisar `.env` y poner `require('dotenv').config()` arriba del todo |
| `bad auth` / `Authentication failed` | Usuario o contraseña de BD mal | Revisar Database Access y `.env` |
| `querySrv ENOTFOUND` | Cluster mal copiado | Copiar de nuevo la cadena |
| `IP that isn't whitelisted` | Falta tu IP | Network Access → añadir IP o `0.0.0.0/0` |
| Lista vacía con la BD conectada | URI sin `/nombreBD`, o falta el 3.er parámetro del `model` | Revisar ambos |
| El PUT/DELETE no funciona desde un `<form>` | Los formularios solo hacen GET/POST | Usar `fetch` |
| Error `ReferenceError` al ejecutar | Variable inexistente | Leer fichero:línea que indica el error |
| PowerShell: scripts deshabilitados | Política de ejecución | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |

---

# 13. Chuleta de sintaxis (última mirada antes de entrar)

```js
// IMPORTAR
const fs = require('fs')   const path = require('path')   const http = require('http')
const EventEmitter = require('events')   const os = require('os')   const crypto = require('crypto')
const express = require('express')   const mongoose = require('mongoose')
require('dotenv').config({ quiet: true })

// EXPORTAR
module.exports = algo          // 1 cosa
module.exports = { a, b }      // varias

// EXPRESS
app.get('/ruta', (req, res) => {})     app.post(...)   app.put(...)   app.delete(...)
app.use(...)   app.set('view engine', 'ejs')   app.listen(PORT, () => {})
req.params.id   req.query.x   req.body   req.method   req.url
res.send()   res.json()   res.render('vista', {datos})   res.redirect('/')   res.status(404)

// ROUTER
const router = express.Router()   router.get('/', ...)   module.exports = router
app.use('/prefijo', require('./routes/x'))

// MONGOOSE
new mongoose.Schema({ campo: { type: String, required: true } })
mongoose.model('Nombre', esquema, 'coleccion')
find()  find({filtro})  findById(id)  create(obj)
findByIdAndUpdate(id, obj, {runValidators:true})  findByIdAndDelete(id)  countDocuments()  .sort({campo:1})

// EJS
<%= valor %>   <% código %>   <%- include('partials/x') %>

// FETCH
fetch(url, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(obj) })
const res = await resp.json()
```

### Antes de dar el examen por terminado, comprueba

- [ ] ¿`dotenv` en la primera línea y `.env` con la URI acabada en `/nombreBD`?
- [ ] ¿`express.urlencoded` y `express.json` antes de las rutas?
- [ ] ¿Cada router termina con `module.exports = router` y está conectado con `app.use`?
- [ ] ¿La 404 es lo último antes de `app.listen`?
- [ ] ¿`/crear` está antes de `/:id`?
- [ ] ¿Los `name` de los inputs coinciden con los campos del esquema?
- [ ] ¿El nombre que mandas en `res.render` es el mismo que usa la vista?
- [ ] ¿Has probado crear, editar y borrar de verdad en el navegador?
