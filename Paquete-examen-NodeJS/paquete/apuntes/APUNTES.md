# APUNTES NODE.JS · 2º DAM · U2.1 – U2.8

# U2.1 – Introducción a Node.js

## 1. ¿Qué es Node.js?

- **Entorno de ejecución (runtime) de JavaScript fuera del navegador.**
- Coge el motor **V8** de Chrome (escrito en **C++**) y lo "saca" del navegador para ejecutar JS en un ordenador o servidor.
- Modelo **asíncrono, no bloqueante y orientado a eventos** → ideal para aplicaciones de red rápidas y escalables.

| Pregunta | Respuesta |
|---|---|
| ¿Usa JavaScript? | Sí (y TypeScript) |
| ¿Es backend? | Sí, su uso principal, pero también sirve para herramientas |
| ¿Es un framework? | **No**. Es un **entorno de ejecución (runtime)** |
| ¿Es una librería? | **No**, aunque trae muchas incluidas (su *core*) |
| ¿Qué es V8? | Motor de JavaScript de Google Chrome, escrito en C++ |
| ¿Para qué sirve? | Servidores web, APIs, chats en tiempo real, herramientas, scripts |

### Navegador vs Node.js

| JS en el NAVEGADOR | JS en NODE.JS |
|---|---|
| Chrome, Firefox… | Tu ordenador o un servidor |
| Motor V8 | Motor V8 |
| `window`, `document` (DOM) | `fs` (ficheros), `http` (red), `process`, `os`, `path`… |
| `fetch`, `localStorage` | **NO hay DOM ni `window`** |
| NO puede leer tus ficheros | Sí puede leer ficheros |

### Qué aporta cada cosa

- **V8**: sintaxis del lenguaje (variables, funciones, clases…) y un compilador que traduce JS a código máquina.
- **Node.js**: acceso al exterior (ficheros, red, procesos, SO), librería estándar (el *core*: fs, http, path, events…) y utilidades (npm, depurador, REPL).

### Datos

- Creado en **2009** por **Ryan Dahl**. Hoy lo mantiene la **OpenJS Foundation**.
- Multiplataforma (Windows, Linux, macOS). Open source y gratuito.
- **npm**: el mayor registro de paquetes del mundo.
- Lo usan Netflix, PayPal, LinkedIn, Uber, NASA…

## 2. Modelo asíncrono y no bloqueante

### Paralelismo vs concurrencia

- **Paralelismo**: varios trabajadores (hilos), cada uno con su tarea, **a la vez**.
- **Concurrencia**: **un solo** trabajador que **alterna** entre varias tareas.
- **Node.js es concurrente (un hilo que alterna), NO paralelo.**

### La analogía del camarero

| | Clientes | Camarero (Node.js) |
|---|---|---|
| Forma de trabajar | **Bloqueante**: un plato detrás de otro | **No bloqueante**: no espera a nadie |
| Sincronía | Síncronos | **Asíncrono** |
| Varias tareas | En paralelo (cada uno la suya) | **Concurrente** (alterna entre mesas) |

El camarero te da la carta y no se queda esperando: atiende otra mesa y vuelve cuando estás listo.

### Código bloqueante (síncrono)

```js
const fs = require('fs')
console.log('1. Antes de leer el fichero')
const texto = fs.readFileSync('archivo.txt', 'utf8')   // Node se PARA aquí
console.log('2. Contenido:', texto.trim())
console.log('3. Después de leer el fichero')
```
Salida: `1, 2, 3` (mismo orden que el código). **"Sync" = síncrono.**

### Código no bloqueante (asíncrono)

```js
const fs = require('fs')
console.log('1. Antes de leer el fichero')
fs.readFile('archivo.txt', 'utf8', (err, texto) => {
  if (err) return console.error(err.message)
  console.log('3. Contenido:', texto.trim())
})
console.log('2. Pedida la lectura (no espero)')
```
Salida: `1, 2, 3` donde el **3 (contenido) sale después del 2**: Node no esperó.

### ¿Qué ha pasado? (4 pasos)

1. Pido leer el fichero.
2. Node sigue con lo siguiente.
3. El **SO** lee el fichero.
4. Se ejecuta el **callback**.

> **Callback**: función que se pasa como argumento a otra para que la ejecute más tarde. Ejemplo ya conocido del DOM: `boton.addEventListener('click', () => {...})`.

## 3. El event loop

- Node ejecuta tu JS en **un único hilo principal (single thread)**.
- Ejecutar código JS: de una en una. **Esperar** ficheros, red o BD: **se delega al sistema** y, al terminar, vuelve como callback.
- Quien lo organiza: el **event loop (bucle de eventos)**.

### Piezas

| Pieza | Qué es |
|---|---|
| **Pila de llamadas (call stack)** | Aquí se ejecuta tu código JS, línea a línea |
| **APIs de Node** | fs, red, temporizadores… (trabajan "por detrás") |
| **Cola de callbacks** | Callbacks listos para ejecutarse |
| **Event loop** | Repite sin parar: *¿está la pila vacía? → saco el siguiente callback de la cola y lo meto en la pila* |

### Ejemplo clásico

```js
console.log('A. Inicio')
setTimeout(() => { console.log('C. Timeout de 0 ms') }, 0)
console.log('B. Fin del código síncrono')
```
Salida: **A, B, C**. Aunque el temporizador sea 0 ms, su callback va a la cola y **espera a que la pila quede vacía**.

### Práctica: adivina el orden

```js
const fs = require('fs')
console.log('1')
setTimeout(() => console.log('2'), 0)
fs.readFile(__filename, () => { console.log('3') })
console.log('4')
```
- Primero todo lo síncrono: **1 y 4**.
- Después los callbacks. **Salida típica: `1, 4, 2, 3`** (el timeout de 0 ms suele salir antes de que termine la lectura del fichero, que tiene que ir al disco).

## 4. Características y usos

- **Asíncrono**, **orientado a eventos**, **un solo hilo**, **JS en todo el stack** (mismo lenguaje en front, back y BD con JSON), **npm**, **rápido** (V8).
- Usos: **APIs y backend** (Express), **tiempo real** (chats, notificaciones, juegos), **herramientas** (npm, tsc, Angular CLI, Vite), **scripts** (automatizar tareas).
- **¿Cuándo NO usarlo?** Cálculo intensivo (procesar vídeo, cálculo científico): **bloquearía el único hilo**.

### JS en el front vs en el back

| FRONT (navegador) | BACK (Node.js) |
|---|---|
| El SO no importa | Llamadas al SO (ficheros, procesos) |
| Poca entrada/salida | Mucha entrada/salida (red, disco, BD) |
| Un único usuario | Muchos usuarios a la vez, con permisos |
| `window`, `document` | Puertos, servidores, peticiones y respuestas |

### Stack MEAN

**M**ongoDB (BD) · **E**xpress (API REST) · **A**ngular (frontend) · **N**ode.js. Comunicación: Angular ↔ Express por **HTTP + JSON**; Express ↔ MongoDB por **Mongoose**.

## 5. Instalación y primer script

- Descargar de nodejs.org la versión **LTS** (soporte a largo plazo). **npm se instala con Node.**
- Comprobar: `node -v` y `npm -v` (en terminal nueva).
- Ejecutar: `node nombre-fichero.js`. Parar un programa que no termina: **Ctrl + C**.
- `node` solo → consola interactiva **REPL**. Salir con `.exit`.
- `process.version` → versión de Node.

```js
console.log('Hola mundo desde Node.js')
console.log('Versión:', process.version)
```

### Problemas típicos en Windows

| Problema | Solución |
|---|---|
| "la ejecución de scripts está deshabilitada" (PowerShell, npm/nodemon) | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Error de permisos al instalar | Dar **Control total** a tu usuario en `C:\Users\USUARIO\AppData\Local\Temp` |

### Resumen U2.1

1. Node = entorno de ejecución de JS fuera del navegador (V8).
2. No hay DOM, sí ficheros, red y sistema.
3. Asíncrono y no bloqueante: no espera, sigue y vuelve con un callback.
4. Un solo hilo + event loop = **concurrencia sin paralelismo**.
5. `node fichero.js` / `Ctrl + C`.
6. Base del stack MEAN.

---

# U2.2 – Asincronía, módulos y npm

## 1. Callbacks y sus problemas

- Callback con convención **error primero**: `(err, datos) => {...}`. Si `err` tiene valor, algo falló: **hay que comprobarlo siempre**.

```js
fs.readFile('a.txt', 'utf8', (err, texto) => {
  if (err) { return console.error('Error:', err.message) }
  console.log(texto)
})
```

### Callback hell

Hacer tareas en orden = callback dentro de callback dentro de callback → pirámide hacia la derecha, difícil de leer.

```js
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
```

**Mejora parcial**: funciones con nombre (`leerA`, `leerB`, `mostrar`) evitan la pirámide, pero sigue siendo difícil seguir el orden. **Solución moderna: promesas.**

## 2. Promesas

- Objeto que representa un resultado que **llegará en el futuro**.
- Estados: **pendiente (pending)** → **cumplida** (`resolve(valor)` → `.then()`) o **rechazada** (`reject(error)` → `.catch()`). Solo cambia **una vez**.
- Analogía: el **ticket de comida rápida**.

```js
const fs = require('fs/promises')
fs.readFile('a.txt', 'utf8')
  .then((a) => { console.log('Leído a:', a.trim()); return fs.readFile('b.txt', 'utf8') })
  .then((b) => console.log('Leído b:', b.trim()))
  .catch((err) => console.error('Error:', err.message))
```
- `.then(fn)`: cuando se cumple; si devuelve otra promesa, **se encadenan**.
- `.catch(fn)`: recoge el error de **cualquier paso** de la cadena.
- `require('fs/promises')` → versión con promesas de `fs`.

### Crear una promesa

```js
function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Pasaron ${ms} ms`), ms)
  })
}
async function main() {
  console.log('Empiezo')
  console.log(await esperar(1000))
  const r = await Promise.all([esperar(300), esperar(200)])   // varias a la vez
  console.log(r)   // [ 'Pasaron 300 ms', 'Pasaron 200 ms' ]
}
main()
```
- `new Promise((resolve, reject) => ...)`: `resolve` si va bien, `reject` si falla.
- **`Promise.all([...])`** espera a todas (en paralelo) y devuelve un array de resultados en el mismo orden.

## 3. async / await

```js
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
```
- `async` delante de una función → **devuelve una promesa**.
- `await` → espera a que la promesa se cumpla y da su valor. (Solo dentro de funciones `async`.)
- Errores con **try / catch** (como en Java).

### Tres formas de hacer lo mismo

| | Callbacks | Promesas | async / await |
|---|---|---|---|
| Legibilidad | Baja (pirámide) | Media | **Alta** |
| Errores | En cada callback (`if (err)`) | Un `.catch()` | `try / catch` |

### Práctica: unir tres ficheros (solución)

```js
const fs = require('fs/promises')
async function unir() {
  try {
    const a = await fs.readFile('a.txt', 'utf8')
    const b = await fs.readFile('b.txt', 'utf8')
    const c = await fs.readFile('c.txt', 'utf8')
    await fs.writeFile('todo.txt', a + b + c)
    console.log('todo.txt creado correctamente')
  } catch (err) { console.error('Error:', err.message) }
}
unir()
```
Extra con `Promise.all`: `const [a, b, c] = await Promise.all([fs.readFile('a.txt','utf8'), ...])`. Si falta `b.txt` → el `catch` muestra el error (`ENOENT`).

## 4. Módulos: require e import

- **Cada fichero `.js` es un módulo**: sus variables son privadas salvo que las exportemos.
- 3 tipos: **del core** (`require('fs')`), **propios** (`require('./datos')`, ruta con `./` o `../`), **de terceros** (`require('express')`, instalados con npm en `node_modules`).

### CommonJS (el que usamos en el curso)

```js
// datos.js
const nombre = 'Jesús Doña'
function saludar() { return `Hola, soy ${nombre}` }
module.exports = { nombre, saludar }

// app.js
const datos = require('./datos')        // sin .js
const { saludar } = require('./datos')  // desestructuración
```

### Módulos ES (como Angular/TypeScript)

```js
// datos.mjs
export const nombre = 'Ana García'
export function saludar() { return `Hola, soy ${nombre}` }
export default { curso: '2º DAM' }

// app.mjs
import config, { nombre, saludar } from './datos.mjs'
```
Para usarlos en Node: extensión **`.mjs`** o **`"type": "module"`** en `package.json`.

| | CommonJS | Módulos ES |
|---|---|---|
| Exportar | `module.exports = { a, b }` | `export const a = …` |
| Importar | `const { a } = require('./x')` | `import { a } from './x.js'` |
| Extensión | Opcional | **Obligatoria** (`./x.js`) |
| Dónde | Node + Express (este curso) | TypeScript y Angular |

## 5. npm y package.json

- **npm (Node Package Manager)**: gestor de paquetes. Viene con Node. Registro: npmjs.com. No hace falta cuenta para instalar.

| Comando | Para qué |
|---|---|
| `npm init -y` | Crear `package.json` |
| `npm install x` (`npm i x`) | Instalar |
| `npm uninstall x` | Desinstalar |
| `npm install` | Instalar todo lo del `package.json` |
| `npm run dev` | Ejecutar un script |

### package.json

```json
{
  "name": "npm-demo",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": { "test": "echo \"Error\" && exit 1" },
  "license": "ISC",
  "dependencies": { "cowsay": "^1.6.0" }
}
```
- Es la "ficha" del proyecto: nombre, versión, scripts y dependencias.
- `dependencies` se rellena sola al instalar.
- **`^1.6.0`** = "versión 1.6.0 o una 1.x más moderna".
- Al instalar aparecen **`node_modules/`** (código de los paquetes) y **`package-lock.json`** (versiones exactas).

### Local, global y npx

| | Comando | Cuándo |
|---|---|---|
| **Local** (lo normal) | `npm install express` | Va a `node_modules` del proyecto y se anota en `package.json` |
| **Global** (`-g`) | `npm install -g typescript` | Solo para herramientas de consola (`tsc`, `ng`) |
| **npx** | `npx cowsay hola` | Ejecuta sin instalar globalmente |

Desinstalar: `npm uninstall paquete` (global: `npm uninstall -g paquete`).

### Scripts de npm

```json
"scripts": { "start": "node app.js", "dev": "node --watch app.js" }
```
- `npm start` → `node app.js` (`start` se puede escribir sin `run`).
- `npm run dev` → `node --watch app.js` (hay que usar `run` en el resto de scripts).
- **`--watch`** reinicia al guardar. Viene incluido en Node (ya no hace falta nodemon).

### node_modules NO se sube a GitHub

`.gitignore`:
```
node_modules
.env
```
`node_modules` pesa cientos de MB y se regenera con `npm install` gracias al `package.json`.

### Práctica: primer proyecto npm

1. `mkdir npm-demo`, `npm init -y`
2. `npm install cowsay` y crear `vaca.js` (`const cowsay = require('cowsay'); console.log(cowsay.say({ text: '¡Hola 2º DAM!' }))`)
3. Script `"start": "node vaca.js"` → `npm start`
4. `.gitignore` con `node_modules`
5. Borrar `node_modules`, `npm install`, probar de nuevo.

### Resumen U2.2

1. Callbacks anidados = callback hell. 2. Promesa = resultado futuro (`then`/`catch`). 3. `async/await` = forma moderna; `try/catch`. 4. `module.exports` + `require`. 5. `npm install` añade dependencias. 6. `node_modules` va en `.gitignore`.

---

# U2.3 – El core de Node.js

## 1. El core y su documentación

- Módulos incluidos en Node: **no se instalan con npm**. Se importan con `require('nombre')`.
- Documentación: **nodejs.org/api**. Cada módulo indica su **nivel de estabilidad**:

| Nivel | Significado |
|---|---|
| 0 · Deprecated | Obsoleto: no usar |
| 1 · Experimental | Puede cambiar |
| 2 · Stable | Estable: se puede usar |
| 3 · Legacy | Se mantiene, pero hay alternativas mejores |

| Módulo | Para qué sirve |
|---|---|
| `fs` | Ficheros y carpetas |
| `path` | Rutas de ficheros |
| `http` | Servidores web |
| `events` | Emisores de eventos |
| `os` | Info del sistema operativo |
| `crypto` | Cifrado y hashes |
| `process` | El proceso actual (**global**, sin `require`) |

### Leer la documentación

`fs.readFile(path[, options], callback)` → `path` obligatorio · **`[, options]` entre corchetes = OPCIONAL** · `callback` obligatorio `(err, data)`. Antes de copiar código de Internet, mira si el método está **Deprecated**.

### fs (ficheros)

```js
const fs = require('fs')
fs.mkdirSync('datos', { recursive: true })      // crear carpeta
fs.writeFileSync('datos/notas.txt', 'Ana 7\n')  // crea o SOBRESCRIBE
fs.appendFileSync('datos/notas.txt', 'Luis 5\n')// añade al final
console.log(fs.readFileSync('datos/notas.txt', 'utf8'))
console.log(fs.readdirSync('datos'))            // [ 'notas.txt' ]
console.log(fs.existsSync('datos/otro.txt'))    // false
```
**Sin `'utf8'`, `readFileSync` devuelve un Buffer, no texto.**

### path (rutas)

```js
const path = require('path')
const ruta = path.join(__dirname, 'datos', 'notas.txt')
path.basename(ruta)  // notas.txt
path.extname(ruta)   // .txt
path.dirname(ruta)   // carpeta
```
`join` une con el separador correcto (`\` en Windows, `/` en Linux). `path` **no comprueba si el fichero existe**. En Express: `path.join(__dirname, 'public')`.

### http (servidores)

```js
const http = require('http')
const servidor = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(`<h1>Hola</h1><p>Has pedido: ${req.url}</p>`)
})
servidor.listen(3000, () => console.log('Servidor en http://localhost:3000'))
```
La función de `createServer` se ejecuta **en cada petición**. Express está construido sobre este módulo.

### events

```js
const EventEmitter = require('events')
const tienda = new EventEmitter()
tienda.on('pedido', (p) => console.log(`Enviar email: pedido de ${p.producto}`))
tienda.on('pedido', (p) => console.log(`Restar ${p.cantidad} del stock`))
tienda.emit('pedido', { producto: 'teclado', cantidad: 2 })
```
Un `emit` dispara **todos** los oyentes. Quien emite no sabe quién escucha: **código desacoplado**.

### os

```js
const os = require('os')
const gb = (bytes) => (bytes / 1024 ** 3).toFixed(1)
os.userInfo().username; os.type(); os.release(); os.cpus().length
gb(os.totalmem()); gb(os.freemem()); os.EOL
```
`os.EOL`: salto de línea del sistema (`\r\n` Windows, `\n` Linux).

### crypto

```js
const crypto = require('crypto')
crypto.randomUUID()                                          // id único
crypto.createHash('sha256').update('1234').digest('hex')     // hash
crypto.randomInt(1, 7)                                       // dado: 1 a 6
```
Contraseñas: mejor **bcrypt** o `crypto.scrypt`.

### process

```js
const [nombre] = process.argv.slice(2)       // datos al ejecutar
if (!nombre) { console.error('Uso: node core-saludo.js <nombre>'); process.exit(1) }
const puerto = process.env.PORT || 3000      // así recibe el puerto Render
```
- `process.argv`: argumentos (**llegan como texto**; los 2 primeros son `node` y el script, por eso `slice(2)`).
- `process.env`: variables de entorno. `process.exit(1)`: termina con **error** (0 = ok).
- `process.pid`, `.version`, `.platform`, `.arch`, `.cwd()`, `.uptime()`.

## 2. Objetos globales

| Global | Para qué |
|---|---|
| `console` | log, error, table, time… |
| `process` | Info y control del proceso |
| `__dirname` | Carpeta del fichero actual |
| `__filename` | Ruta completa del fichero actual |
| `setTimeout` / `setInterval` | Temporizadores (y sus `clear…`) |
| `require` / `module` | Sistema de módulos CommonJS |
| `Buffer` | Datos binarios |
| `globalThis` | Objeto global (en el navegador sería `window`) |

- En Node **no existe `window`**; es `globalThis`.
- Las variables de un fichero **no son globales** (cada fichero es un módulo). Crear globales propias: mala práctica.

### console

```js
console.table(alumnos)          // array/objetos como tabla
console.error('Error...')       // salida de errores
console.warn('Aviso')
console.time('bucle'); /* ... */ console.timeEnd('bucle')   // mide tiempo (misma etiqueta)
```

### __dirname, __filename, cwd

- `__dirname`: carpeta donde está el fichero. `__filename`: ruta completa.
- **`process.cwd()`**: carpeta **desde la que se ejecuta `node`** (puede ser distinta).
- Con `path.join(__dirname, ...)` la ruta funciona se lance desde donde se lance.

### Temporizadores

```js
let segundos = 3
const intervalo = setInterval(() => {
  console.log(segundos); segundos--
  if (segundos === 0) { clearInterval(intervalo); console.log('¡Despegue!') }
}, 1000)
const aviso = setTimeout(() => console.log('Nunca sale'), 5000)
clearTimeout(aviso)
```
`setTimeout`: una vez tras X ms. `setInterval`: repite cada X ms. Devuelven un id para cancelar. **Un `setInterval` activo impide que el programa termine** → `Ctrl + C`.

### require y module (caché)

Un módulo **se ejecuta una sola vez**; después se reutiliza desde la **caché**: dos `require('./contador')` devuelven **el mismo objeto** (`a === b` → `true`).

### globalThis

`typeof window` → `'undefined'` en Node. `globalThis.setTimeout === setTimeout` → `true`. `const curso = ...` **no** cuelga de `globalThis`.

### Leer errores

`ReferenceError: DAW is not defined` → el error indica **fichero:línea** y marca con `^` la columna.

### Ejercicio 1 resuelto: ficha del equipo

```js
const os = require('os'), path = require('path'), fs = require('fs'), crypto = require('crypto')
const ruta = path.join(__dirname, 'ficha.txt')
const texto =
  `Id: ${crypto.randomUUID()}\n` +
  `Usuario: ${os.userInfo().username}\n` +
  `Sistema: ${os.type()}\n` +
  `CPUs: ${os.cpus().length}\n`
fs.writeFileSync(ruta, texto)
console.log(fs.readFileSync(ruta, 'utf8'))
```

### Ejercicio 2 resuelto: calculadora

```js
const [a, b] = process.argv.slice(2).map(Number)
if (isNaN(a) || isNaN(b)) { console.error('Uso: node calc.js <num1> <num2>'); process.exit(1) }
console.time('cálculo')
console.table({ suma: a + b, resta: a - b, producto: a * b, division: a / b })
console.timeEnd('cálculo')
```
`Number(undefined)` es `NaN` → `isNaN` detecta si falta o no es número.

## 3. Buffers y streams

### Buffer

- Tira de **bytes** de **tamaño fijo** (como un array de 0–255). Se crean con **`Buffer.alloc(n)`** (a ceros) o **`Buffer.from('hola')`**. **`new Buffer()` está obsoleto.**

```js
const buf = Buffer.alloc(26)
for (let i = 0; i < buf.length; i++) buf[i] = 97 + i    // 97 = 'a' en ASCII
console.log(buf.toString('ascii'))      // abcdefghijklmnopqrstuvwxyz
const texto = '½ + ¼ = ¾'
texto.length                 // 9 caracteres
Buffer.byteLength(texto)     // 12 bytes (UTF-8: algunos ocupan más de 1 byte)
```

### Stream

- "Chorro" de datos que llega **a trozos (chunks)**, no de golpe. Ventaja: no cargar un fichero de 2 GB en memoria.
- Son **emisores de eventos**: `'data'` y `'end'` (y `'error'`).

| Tipo | Ejemplos |
|---|---|
| Lectura | `fs.createReadStream`, `process.stdin`, la petición `req` |
| Escritura | `fs.createWriteStream`, `process.stdout`, la respuesta `res` |
| Dúplex | Lectura y escritura a la vez (sockets) |

```js
const lectura = fs.createReadStream('nombres.txt')
const escritura = fs.createWriteStream('copia.txt')
lectura.pipe(escritura)       // tubería: lo que se lee, se escribe
lectura.on('data', (chunk) => console.log('Leídos', chunk.length, 'bytes'))
       .on('end', () => console.log('Terminé de leer'))
```

### stdin / stdout

```js
const { stdin, stdout } = process
stdout.write('¿Cómo te llamas?: ')
stdin.once('data', (resp) => { const nombre = resp.toString().trim(); /* ... */ })
```
`stdin` = teclado (lectura), `stdout` = pantalla (escritura). `.once` escucha **una sola vez**. Cada respuesta llama al siguiente callback.

### Ejercicio 3 resuelto: contar trozos y bytes

```js
const fs = require('fs')
const fichero = process.argv[2] || 'video.mp4'
const lectura = fs.createReadStream(fichero)
let trozos = 0, bytes = 0
lectura.on('data', (chunk) => { trozos++; bytes += chunk.length })
lectura.on('end', () => console.log(`${trozos} trozos, ${bytes} bytes`))
lectura.on('error', (err) => console.error('Error:', err.message))
```
Cada trozo ≤ **64 KB (65 536 bytes)**. 5 000 000 / 65 536 = 76,3 → **77 trozos**. Sin el oyente `'error'` el programa se detiene.

## 4. Eventos (patrón observador)

| DOM (navegador) | Node.js (events) |
|---|---|
| `boton.addEventListener('click', fn)` | `emisor.on('click', fn)` |
| El navegador emite el click | `emisor.emit('click')` lo lanzamos nosotros |

Muchos objetos de Node son emisores: servidores HTTP, streams, `process`…

| Método | Qué hace |
|---|---|
| `on` | Escucha siempre |
| `once` | Escucha solo la **1ª** vez |
| `emit` | Lanza el evento (con argumentos) |
| `removeAllListeners` | Quita los oyentes |

```js
const EventEmitter = require('events')
const emisor = new EventEmitter()
emisor.on('saludo', (msg) => console.log('on ->', msg))
emisor.once('saludo', (msg) => console.log('once ->', msg))
emisor.emit('saludo', 'Primera emisión')   // on + once
emisor.emit('saludo', 'Segunda emisión')   // solo on
emisor.removeAllListeners('saludo')
emisor.emit('saludo', 'Tercera')           // nadie escucha
```

### Ejercicio 4 resuelto: termostato

```js
const EventEmitter = require('events')
const termostato = new EventEmitter()
termostato.once('temperatura', () => console.log('Termostato encendido'))
termostato.on('temperatura', (t) => console.log(`Temperatura: ${t} ºC`))
termostato.on('temperatura', (t) => { if (t > 30) console.log('¡Aviso! Hace calor') })
;[22, 31, 27].forEach((t) => termostato.emit('temperatura', t))
```
Los oyentes se ejecutan **en el orden en que se registraron**.

## 5. Ejercicio: el reloj (clase que hereda de EventEmitter)

```js
// reloj.js
const EventEmitter = require('events')
class Reloj extends EventEmitter {
  constructor() {
    super()                                     // obligatorio al heredar
    setInterval(() => this.emit('tictac'), 1000)
  }
  hora() {
    const d = new Date()
    const dos = (n) => String(n).padStart(2, '0')
    return `${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`
  }
}
module.exports = Reloj

// 06-usar-reloj.js
const Reloj = require('./reloj')
const reloj = new Reloj()
reloj.on('tictac', () => console.log(reloj.hora()))
```
- `extends EventEmitter` → hereda `on`, `once`, `emit`. `super()` llama al constructor del padre. `padStart(2, '0')` → `7` → `"07"`.

### Reloj en formato 12 h

```js
const h24 = d.getHours()
const h12 = h24 % 12 === 0 ? 12 : h24 % 12     // 0→12, 13→1, 23→11
const ampm = h24 < 12 ? 'am' : 'pm'
```
Error típico: restar 12 solo si `h > 12` → a medianoche sale `00`. Extra: emitir `'minuto'` cuando cambia el minuto (guardar `ultimoMinuto` y comparar en cada tictac).

### Resumen U2.3

1. Core = módulos incluidos (`fs`, `path`, `http`, `events`…). 2. En la doc, lo entre corchetes es opcional. 3. `process`: `argv`, `env`, `exit`… 4. Buffer = bytes; stream = datos a trozos. 5. Eventos: `on` / `once` / `emit`. 6. `class X extends EventEmitter` crea emisores propios.


---

# U2.4 – Servidor HTTP con Node.js

## 1. HTTP en 5 minutos

- Cliente (navegador, Postman, Angular…) envía **petición (request)**: método + URL + cabeceras + cuerpo.
- Servidor (Node.js) devuelve **respuesta (response)**: código de estado + cabeceras + cuerpo (HTML, JSON…).

```
GET /contacto HTTP/1.1            HTTP/1.1 200 OK
Host: localhost:3000              Content-Type: text/html; charset=utf-8
```

| Método | Para qué |
|---|---|
| **GET** | Pedir datos (escribir una URL, un enlace) |
| **POST** | Enviar datos nuevos (formularios) |
| **PUT** | Modificar datos |
| **DELETE** | Borrar datos |

| Código | Significado |
|---|---|
| 200 | OK |
| 201 | Creado |
| 302 | Redirección |
| 400 | Petición incorrecta |
| 404 | No encontrado |
| 500 | Error del servidor |

Regla rápida: **2xx bien · 3xx redirige · 4xx error del cliente · 5xx error del servidor.**

## 2. Nuestro primer servidor

```js
const http = require('http')
const servidor = http.createServer((req, res) => {
  res.statusCode = 200
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end('<h1>Hola desde Node.js</h1>')
})
servidor.listen(3000, () => console.log('Servidor en http://localhost:3000'))
```
- `createServer` recibe la función que se ejecuta en **cada petición**. `listen(3000)` escucha en el puerto 3000.

| `req` (petición) | `res` (respuesta) |
|---|---|
| `req.method` → GET, POST… | `res.statusCode = 404` |
| `req.url` → `/contacto` | `res.setHeader(nombre, valor)` |
| `req.headers` → cabeceras | `res.writeHead(200, cabeceras)` |
| Es un **stream de lectura** | `res.end(contenido)` → envía y **cierra** |

> **Toda respuesta debe terminar con `res.end()`**; si no, el navegador se queda "cargando" para siempre.

### El servidor es un emisor de eventos

```js
const servidor = http.createServer()
servidor.on('request', (req, res) => res.end('Hola desde el evento request'))
servidor.listen(3000)
```

## 3. Servir ficheros HTML

```js
const http = require('http'), fs = require('fs'), path = require('path')
const ruta = path.join(__dirname, 'recursos', 'index.html')
const HTML = { 'Content-Type': 'text/html; charset=utf-8' }
const servidor = http.createServer((req, res) => {
  fs.readFile(ruta, (err, datos) => {
    if (err) { res.writeHead(500); return res.end('Error al leer el fichero') }
    res.writeHead(200, HTML)
    res.end(datos)
  })
})
```
`path.join(__dirname, …)` → funciona se ejecute desde donde se ejecute.

### Con streams (pipe)

```js
const servidor = http.createServer((req, res) => {
  res.writeHead(200, HTML)
  fs.createReadStream(ruta).pipe(res)     // res es stream de escritura
})
```
Ideal para ficheros grandes. **El stream se crea dentro de la función** (uno nuevo en cada petición).

## 4. Rutas y el módulo path

```js
const path = require('path')
__dirname; __filename
path.join(__dirname, 'recursos', 'index.html')
path.basename('/fotos/2025/playa.jpg')   // playa.jpg
path.extname('playa.jpg')                // .jpg
```
Métodos: `join` (une), `basename` (nombre), `extname` (extensión), `dirname` (carpeta). `path` solo trabaja con el **texto**, no comprueba si existe.

### Rutas a mano

```js
const rutas = { '/': '<h2>Inicio</h2>', '/acerca': '<h2>Acerca de nosotros</h2>', '/contacto': '<h2>Contacto</h2>' }
const servidor = http.createServer((req, res) => {
  console.log(req.method, req.url)
  const contenido = rutas[req.url]
  if (contenido) { res.writeHead(200, HTML); res.end('<h1>Hola Node.js</h1>' + contenido) }
  else { res.writeHead(404, HTML); res.end('<h1>Error 404</h1><p>La ruta no existe</p>') }
})
```
Con 50 rutas es pesado (comparar `req.url`/`req.method`, cabeceras, estáticos, formularios a trozos) → **frameworks: Express (U2.5)**.

## 5. Formularios: GET y POST

| | GET | POST |
|---|---|---|
| Dónde van los datos | En la **URL**: `/buscar?nombre=Ana` | En el **cuerpo** de la petición |
| ¿Se ven? | Sí, en la barra de direcciones | No a simple vista |
| Tamaño | Limitado | Sin límite práctico |
| Uso típico | Buscar, filtrar, enlaces | Crear, login, enviar formularios |

POST no es "seguro" por sí solo: los datos viajan igual. **La seguridad la da HTTPS.**

```html
<form method="POST" action="/">
  <label>Nombre: <input name="nombre" required></label>
  <label>Email: <input name="email" required></label>
  <button type="submit">Enviar</button>
</form>
```
**El atributo `name` es la "clave" con la que llega cada dato al servidor.**

### Recibir datos por POST (a trozos)

```js
if (req.method === 'POST') {
  let cuerpo = ''
  req.on('data', (chunk) => { cuerpo += chunk })       // llegan a trozos
  req.on('end', () => {
    const params = new URLSearchParams(cuerpo)         // descodifica
    const datos = Object.fromEntries(params)           // a objeto
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(datos))
  })
}
```
`cuerpo` = `nombre=Ana&email=ana%40ejemplo.com` (`%40` es la `@` codificada).

### Práctica: saludo por GET (solución)

```js
const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  if (url.pathname === '/saludo') {
    const nombre = url.searchParams.get('nombre') || 'desconocido'
    return res.end(`<h1>Hola ${nombre}</h1>`)
  }
  res.statusCode = 404
  res.end('<h1>Error 404</h1>')
})
```
`searchParams.get` devuelve `null` si no existe → `|| 'desconocido'`. El `return` corta para no llegar al 404.

### Resumen U2.4

1. HTTP = petición (método, URL) + respuesta (código, cuerpo). 2. `http.createServer((req, res) => …)` + `listen(puerto)`. 3. Siempre `res.end()` y `Content-Type`. 4. `path.join(__dirname, …)`. 5. GET: datos en la URL · POST: en el cuerpo, a trozos. 6. A mano es pesado → Express.

---

# U2.5 – Express y vistas con EJS

## 1. Express: primeros pasos

- **Framework web** para Node: mínimo y flexible. Simplifica rutas, estáticos, formularios, JSON. Se instala con npm. Usamos **Express 5**.

```js
// con http                                  // con Express
if (req.url === '/acerca') {...}             app.get('/acerca', (req, res) => res.send('<h2>Acerca</h2>'))
```

### Crear el proyecto

```
mkdir pokemon-app && cd pokemon-app
npm init -y
npm install express            (y ejs para las vistas)
```
`package.json` → `"main": "app.js"`, `"scripts": { "start": "node app.js", "dev": "node --watch app.js" }`, `"dependencies": { "express": "^5.2.1" }`.

### Hola mundo

```js
const express = require('express')
const app = express()
const PORT = 3000
app.get('/', (req, res) => { res.send('¡Hola mundo desde Express!') })
app.get('/contacto', (req, res) => { res.send('Estás en contacto') })
app.listen(PORT, () => { console.log(`Servidor en http://localhost:${PORT}`) })
```

| Pieza | Qué hace |
|---|---|
| `const app = express()` | Crea la aplicación; todo se configura sobre `app` |
| `app.get(ruta, fn)` | Si llega un GET a esa ruta, ejecuta la función |
| `res.send(...)` | Envía la respuesta (pone Content-Type y código 200 solo) |
| `app.listen(puerto)` | Arranca el servidor |

### `node --watch`

Reinicia el servidor al guardar. **Incluido en Node**, no hay que instalar nada. Antes: `nodemon` (`npx nodemon app.js`).

## 2. Rutas y ficheros estáticos

| Respuesta | Para qué |
|---|---|
| `res.send('texto')` | Texto o HTML |
| `res.json({ … })` | Datos JSON (API) |
| `res.render('vista')` | Vista EJS |
| `res.redirect('/')` | Redirigir a otra ruta |
| `res.status(404)` | Cambiar el código |
| `res.sendFile(ruta)` | Enviar un fichero (ruta absoluta) |

Cada ruta = **método** (get, post, put, delete) + **ruta** + **función**.

### Ficheros estáticos

```js
app.use(express.static(__dirname + '/public'))
```
| Fichero | URL |
|---|---|
| `public/css/estilos.css` | `/css/estilos.css` |
| `public/img/logo.png` | `/img/logo.png` |
| `public/index.html` | `/` o `/index.html` |

**En la URL no se escribe `public`.**

### El orden importa

Express recorre los `app.use` y rutas **en el orden en que están escritos**. **El primero que responde gana**; los demás no se ejecutan. Si hay `public/index.html` y `express.static` va antes de las rutas, ese fichero "tapa" a `app.get('/')`.

## 3. Middleware y página 404

- **Middleware**: función que se ejecuta en medio de cada petición. Recibe **`(req, res, next)`**; si no responde, **debe llamar a `next()`**.

```js
app.use((req, res, next) => {
  const hora = new Date().toLocaleTimeString()
  console.log(`${hora} ${req.method} ${req.url}`)
  next()                      // ¡pasa a lo siguiente!
})
```

### Página 404

```js
// ... todas las rutas antes ...
app.use((req, res) => { res.status(404).send('<h1>Página no encontrada</h1>') })
```
Es un middleware **sin ruta**: se ejecuta para cualquier URL, pero solo llega aquí si ninguna anterior respondió. **SIEMPRE la última.** En Express 5 **ya no vale `app.get('*', …)`**.

### app.js completo (con HTML estático)

```js
app.use(express.static(__dirname + '/public'))
app.get('/', (req, res) => res.sendFile(__dirname + '/views/index.html'))
app.get('/contacto', (req, res) => res.sendFile(__dirname + '/views/contacto.html'))
app.use((req, res) => res.status(404).sendFile(__dirname + '/views/404.html'))
```

## 4. Vistas dinámicas con EJS

- **Motor de plantillas** **EJS (Embedded JavaScript)** = HTML + JavaScript. Instalación: `npm install ejs`.
- Flujo: Datos `{ titulo, lista }` + plantilla `index.ejs` → HTML final.

```js
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))
```
Las vistas están en `views/` con extensión **`.ejs`**.

### res.render

```js
app.get('/', (req, res) => {
  const modulos = ['fs', 'http', 'path', 'events']
  res.render('index', { titulo: 'Inicio', modulos })    // vista + datos
})
```
```ejs
<%- include('partials/cabecera') %>
  <h1><%= titulo %></h1>
  <ul>
    <% modulos.forEach(m => { %>
      <li><%= m %></li>
    <% }) %>
  </ul>
<%- include('partials/pie') %>
```

### Sintaxis EJS

| Etiqueta | Qué hace | Ejemplo |
|---|---|---|
| `<%= %>` | Escribe un valor **escapando el HTML** | `<h1><%= titulo %></h1>` |
| `<% %>` | Ejecuta JS sin escribir (if, forEach…) | `<% if (lista.length > 0) { %>` |
| `<%- %>` | Escribe HTML **sin escapar** (para `include`) | `<%- include('partials/pie') %>` |

**Seguridad:** usa siempre `<%=` para datos del usuario → evita **XSS** (inyección de HTML/JS).

### Vista 404 con EJS

```js
app.use((req, res) => { res.status(404).render('404', { titulo: 'Error 404' }) })
```

## 5. Plantillas parciales

Problema: todas las páginas repiten DOCTYPE, `<head>`, menú y pie. Solución: `views/partials/cabecera.ejs` y `pie.ejs`.

```ejs
<!-- views/partials/cabecera.ejs -->
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title><%= titulo %> | Node 2º DAM</title>
  <link rel="stylesheet" href="/css/estilos.css">
</head>
<body>
  <nav><a href="/">Inicio</a> | <a href="/contacto">Contacto</a></nav>
```
```ejs
<!-- views/partials/pie.ejs -->
  <footer>Optativa Desarrollo Full Stack · 2º DAM</footer>
</body>
</html>
```
- Las variables de `render` (`titulo`) **llegan también a los parciales** → cada página puede tener su `<title>`.
- El CSS se enlaza como `/css/estilos.css` (**sin "public"**).

### Práctica resuelta: página "Acerca de"

```js
app.get('/acerca', (req, res) => {
  res.render('acerca', { titulo: 'Acerca de', equipo: ['Ana', 'Luis', 'Marta'] })
})
```
```ejs
<%- include('partials/cabecera') %>
  <h1><%= titulo %></h1>
  <p>Este proyecto lo hemos hecho:</p>
  <ul><% equipo.forEach(persona => { %><li><%= persona %></li><% }) %></ul>
<%- include('partials/pie') %>
```
Añadir `<a href="/acerca">Acerca de</a>` al menú de `cabecera.ejs`. `/acerca2` → 404.

### Errores típicos (síntoma → causa → solución)

| Lo que ves | Por qué pasa | Solución |
|---|---|---|
| `/acerca` muestra la **404** | La ruta está escrita **después** de la 404 | Mover la ruta encima; la 404 **siempre la última** |
| `equipo is not defined` (`acerca.ejs:5`) | Se envía con un nombre y la vista usa otro (`companeros` vs `equipo`) | Mismo nombre en `res.render` y en la vista |
| `Failed to lookup view "acerca"` | No encuentra `views/acerca.ejs` (nombre, carpeta o extensión `.html`) | El fichero debe ser `acerca.ejs` dentro de `views/` |

### Resumen U2.5

1. `app.get(ruta, (req, res) => …)`. 2. `npm run dev` con `--watch`. 3. `express.static` sirve `public` (sin escribirla en la URL). 4. **El orden importa:** la 404 con `app.use` va la última. 5. `res.render(vista, datos)` + `<%= %>` y `<% %>`. 6. Cabecera y pie en `partials` con `<%- include() %>`.


---

# U2.6 – Rutas con express.Router

## 1. Organizar las rutas

- Con muchas rutas, `app.js` se hace enorme → agrupar por temas en la carpeta **`routes/`**.
- Cada fichero crea un **router** (una "mini aplicación" de rutas) y lo **exporta**.

```
pokemon-app/
├── app.js
├── package.json
├── public/
├── routes/
│   ├── web.js        ← /  y  /contacto
│   └── pokemon.js    ← /pokemon/...
└── views/
```

### Un fichero de rutas

```js
// routes/web.js
const express = require('express')
const router = express.Router()
router.get('/', (req, res) => { res.render('index', { titulo: 'Inicio' }) })
router.get('/contacto', (req, res) => { res.render('contacto', { titulo: 'Contacto' }) })
module.exports = router
```
- `express.Router()` crea el router. Se usa **`router.get`** (no `app.get`). Al final **`module.exports = router`**.

### Conectar los routers en app.js

```js
app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))
```

| En el router… | Prefijo en app.js | URL final |
|---|---|---|
| `router.get('/')` | `app.use('/', …web)` | `/` |
| `router.get('/contacto')` | `app.use('/', …web)` | `/contacto` |
| `router.get('/')` | `app.use('/pokemon', …)` | `/pokemon` |
| `router.get('/crear')` | `app.use('/pokemon', …)` | `/pokemon/crear` |

**URL final = prefijo de `app.use` + ruta del router.**

## 2. El panel de Pokémon (datos fijos)

```js
// routes/pokemon.js
const express = require('express')
const router = express.Router()
const arrayPokemon = [
  { id: 'pk01', nombre: 'Caterpie', tipo: 'Bicho', descripcion: 'Le encantan las hojas' },
  { id: 'pk02', nombre: 'Weedle',   tipo: 'Bicho', descripcion: 'Tiene un aguijón en la cabeza' },
  { id: 'pk03', nombre: 'Magikarp', tipo: 'Agua',  descripcion: 'Solo sabe salpicar' }
]
router.get('/', (req, res) => { res.render('pokemon', { titulo: 'Pokémon', arrayPokemon }) })
module.exports = router
```
Es el mismo formato (array de objetos) que devolverá MongoDB.

## 3. Recorrer datos en EJS

```ejs
<%- include('partials/cabecera') %>
  <h1><%= titulo %></h1>
  <% if (arrayPokemon.length > 0) { %>
    <table class="table">
      <thead class="table-dark">
        <tr><th>Nombre</th><th>Tipo</th><th>Descripción</th><th>Acciones</th></tr>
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
- `<% if (…) { %>` muestra la tabla solo si hay datos · `forEach` repite el `<tr>` por Pokémon · `<% } else { %>` mensaje si la lista está vacía.

## 4. Bootstrap en las vistas

```html
<!-- views/partials/cabecera.ejs -->
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title><%= titulo %> | Pokédex DAM</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="/css/estilos.css">
</head>
<body>
```
- Se enlaza por **CDN** en la cabecera común (todas las vistas lo heredan).
- Clases útiles: `container`, `table`, `table-dark`, `btn`, `btn-dark`, `btn-warning`, `form-control`, `alert`.
- Tu CSS va **después** de Bootstrap para poder sobrescribir.

## Práctica resuelta: ampliar el panel

1. Cuarto Pokémon (Pikachu, `pk04`) y propiedad `nivel` en todos.
2. Columna `<th>Nivel</th>` y `<td><%= pokemon.nivel %></td>`.
3. Array vacío → `No hay Pokémon todavía`.
4. `routes/entrenadores.js` + `views/entrenadores.ejs` + `app.use('/entrenadores', require('./routes/entrenadores'))`.

```js
// app.js completo
const express = require('express')
const app = express()
const PORT = 3000
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))
app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))
app.use('/entrenadores', require('./routes/entrenadores'))
app.use((req, res) => { res.status(404).render('404', { titulo: 'Error 404' }) })   // última
app.listen(PORT, () => { console.log(`Servidor en http://localhost:${PORT}`) })
```
`/entrenador` (sin "es") → 404.

### Resumen U2.6

1. `express.Router()` agrupa rutas en `routes/`. 2. `module.exports = router`. 3. `app.use('/prefijo', require('./routes/x'))`. 4. URL final = prefijo + ruta. 5. EJS: `if` + `forEach`. 6. Bootstrap por CDN en la cabecera.

---

# U2.7 – MongoDB y variables de entorno

## 1. MongoDB y Atlas

- BD **NoSQL orientada a documentos**. Cada registro es un **documento** con formato parecido a **JSON**. **Esquema flexible** (no hay que definir tablas antes).

| SQL (MySQL) | MongoDB |
|---|---|
| Base de datos | Base de datos |
| Tabla | **Colección** |
| Fila / registro | **Documento** |
| Columna | **Campo** |
| Clave primaria (id) | **`_id`** (automático) |

```json
{ "_id": "6650a1f2c3b4d5e6f7a8b9c0", "nombre": "Pikachu", "tipo": "Eléctrico", "descripcion": "Almacena electricidad" }
```

### MongoDB Atlas (BD en la nube): 5 pasos

1. Crear cuenta en mongodb.com (Atlas).
2. Crear un **cluster gratuito (M0)**.
3. **Database Access**: crear **usuario de la BD** (usuario/contraseña solo para la BD, no es tu cuenta de Atlas). Contraseñas **sin `@` ni `#`**.
4. **Network Access**: añadir tu IP o **`0.0.0.0/0`** (cualquier IP; clase y despliegue).
5. **Connect > Drivers > Node.js**: copiar la cadena `mongodb+srv://…`.

Crear datos: *Browse Collections* → *Create Database* (base `pokemon`, colección `pokemon`) → *Insert Document* (sin `_id`; se genera solo).

### La cadena de conexión

`mongodb+srv://USUARIO:CONTRASEÑA@cluster0.abcde.mongodb.net/pokemon`

| Parte | Qué es |
|---|---|
| `mongodb+srv://` | Protocolo (Atlas) |
| `USUARIO:CONTRASEÑA` | Usuario de la BD (Database Access) |
| `cluster0.abcde.mongodb.net` | Dirección de tu cluster |
| `/pokemon` | **Nombre de la base de datos** |

**La cadena es una contraseña: nunca en el código ni en GitHub.**

## 2. Variables de entorno (.env)

- Si ponemos usuario/contraseña en `app.js` y lo subimos a GitHub, cualquiera los ve (hay bots que rastrean GitHub y los encuentran en **minutos**). Además la configuración cambia entre tu PC y el servidor (puerto, BD…).

```js
// MAL:   const uri = 'mongodb+srv://ana:Secreta123@cluster0...'
// BIEN:
const uri = process.env.MONGODB_URI
```

```
# .env (raíz del proyecto)
PORT=3000
MONGODB_URI=mongodb+srv://ana:Secreta123@cluster0.abcde.mongodb.net/pokemon
```
```js
// app.js — PRIMERA línea
require('dotenv').config({ quiet: true })     // lee el .env y llena process.env
const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = process.env.PORT || 3000         // en Render el puerto lo pone la plataforma
```
- `npm install dotenv`. **Debe ser la primera línea del programa.**

| Fichero | Se sube a GitHub | Contenido |
|---|---|---|
| `.env` | **NUNCA** (va en `.gitignore`) | Valores reales |
| `.env.example` | **Sí** | Plantilla con nombres de variables, sin valores reales |
| `.gitignore` | Sí | `node_modules` y `.env` |

`process.env.PORT || 3000` → si existe la variable se usa; si no, el valor por defecto (clave para el despliegue).

## 3. Conectar con Mongoose

- **ODM (Object Document Mapper)** para MongoDB. Define **esquemas** (campos y tipos), **valida** y ofrece métodos (`find`, `create`, `findByIdAndUpdate`…). **Todos devuelven promesas** → `async/await`. `npm install mongoose`.

```js
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))
```

### Errores típicos de conexión

| Mensaje | Causa probable | Solución |
|---|---|---|
| `bad auth` / `Authentication failed` | Usuario o contraseña mal | Revisar Database Access y el `.env` |
| `querySrv ENOTFOUND` | Dirección del cluster mal copiada | Volver a copiar la cadena |
| `…IP that isn't whitelisted` | Tu IP no tiene permiso | Network Access: añadir IP |
| `uri … must be a string` | `process.env.MONGODB_URI` vacío | ¿Existe el `.env`? ¿Nombre bien escrito? |

## 4. Modelos y consultas

```js
// models/pokemon.js
const mongoose = require('mongoose')
const pokemonSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  tipo: { type: String, required: true },
  descripcion: String
})
// model(nombre, esquema, colección en MongoDB)
const Pokemon = mongoose.model('Pokemon', pokemonSchema, 'pokemon')
module.exports = Pokemon
```
- `Schema`: campos y tipos; `required` los hace obligatorios. `model`: objeto para las consultas. **3.er parámetro = nombre exacto de la colección en Atlas.**

### Usar el modelo en las rutas

```js
// routes/pokemon.js
const express = require('express')
const router = express.Router()
const Pokemon = require('../models/pokemon')
router.get('/', async (req, res) => {
  const arrayPokemon = await Pokemon.find()
  res.render('pokemon', { titulo: 'Pokémon', arrayPokemon })
})
module.exports = router
```
**La vista no cambia**: el array antes era fijo, ahora viene de `Pokemon.find()`.

### app.js completo (vistas, rutas, servidor)

```js
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.get('/', (req, res) => res.redirect('/pokemon'))
app.use('/pokemon', require('./routes/pokemon'))
app.listen(PORT, () => { console.log(`Servidor en http://localhost:${PORT}`) })
```
Antes: `npm install ejs`. Sin `app.listen` conecta con la BD pero no abre ninguna página.

### Si falla

| Síntoma | Causa |
|---|---|
| Lista vacía | La URI no acaba en `/pokemon` o el modelo no tiene el 3.er parámetro |
| `Cannot GET /pokemon` | Falta `app.use` o el `module.exports` del router |
| `Failed to lookup view` | La vista no está en `views/pokemon.ejs` |

### Consultas más usadas (todas devuelven promesa → `await` en función `async`)

| Método | Qué hace | Se usa en |
|---|---|---|
| `Pokemon.find()` | Todos los documentos | Listado |
| `Pokemon.find({ tipo: 'Agua' })` | Los que cumplen el filtro | Búsquedas |
| `Pokemon.findById(id)` | Uno por su `_id` | Detalle |
| `Pokemon.create(datos)` | Crea y guarda uno nuevo | Formulario crear |
| `Pokemon.findByIdAndUpdate(id, datos)` | Modifica uno | Editar |
| `Pokemon.findByIdAndDelete(id)` | Borra uno | Eliminar |
| `Pokemon.countDocuments()` | Cuántos hay | Estadísticas |

Orden: `.find().sort({ nombre: 1 })` (1 ascendente, -1 descendente).

## Práctica resuelta: personajes de Mario Bros

- Atlas: BD `mariobros`, colección `personajes`, 4 documentos (Mario/Humano/Salto, Luigi/Humano/Supersalto, Bowser/Koopa/Aliento de fuego, Toad/Champiñón/Correr rápido).
- `.env`: `MONGODB_URI=mongodb+srv://USUARIO:CONTRASEÑA@cluster0.xxxxx.mongodb.net/mariobros`

```js
// models/personaje.js
const personajeSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especie: { type: String, required: true },
  habilidad: String
})
module.exports = mongoose.model('Personaje', personajeSchema, 'personajes')

// routes/personajes.js
router.get('/', async (req, res) => {
  const arrayPersonajes = await Personaje.find().sort({ nombre: 1 })
  const total = await Personaje.countDocuments()
  res.render('personajes', { titulo: 'Personajes', arrayPersonajes, total })
})
```
Resultado: «Total: 4 personajes» y tabla ordenada: Bowser, Luigi, Mario, Toad.

### Resumen U2.7

1. MongoDB: documentos en colecciones; `_id` automático. 2. Atlas: cluster gratis + usuario BD + acceso de red + cadena. 3. Secretos en `.env` (dotenv) y `.env` en `.gitignore`. 4. `mongoose.connect(process.env.MONGODB_URI)` devuelve promesa. 5. Un esquema y un modelo por colección en `models/`. 6. `await Pokemon.find()` sustituye al array fijo.

---

# U2.8 – Operaciones CRUD

## 1. CRUD en nuestra aplicación

| Operación | Método HTTP | Ruta | Mongoose |
|---|---|---|---|
| Listar (Read) | GET | `/pokemon` | `find()` |
| Formulario nuevo | GET | `/pokemon/crear` | — |
| Crear (Create) | **POST** | `/pokemon` | `create(datos)` |
| Ver uno (Read) | GET | `/pokemon/:id` | `findById(id)` |
| Editar (Update) | **PUT** | `/pokemon/:id` | `findByIdAndUpdate(id, datos)` |
| Eliminar (Delete) | **DELETE** | `/pokemon/:id` | `findByIdAndDelete(id)` |

> **`/pokemon/crear` debe ir ANTES que `/pokemon/:id`**: si no, Express pensaría que "crear" es un id.

## 2. Crear: formulario y POST

### Leer los datos del formulario (middlewares en app.js)

```js
app.use(express.static(__dirname + '/public'))
app.use(express.urlencoded({ extended: true }))   // formularios HTML → req.body
app.use(express.json())                            // JSON → req.body (editar con fetch)
```
`body-parser` **ya no hace falta**: viene incluido en Express.

### Formulario de alta

```ejs
<%- include('partials/cabecera') %>
  <h1>Nuevo Pokémon</h1>
  <% if (typeof error !== 'undefined') { %>
    <div class="alert alert-danger"><%= error %></div>
  <% } %>
  <form action="/pokemon" method="POST">
    <input class="form-control my-2" name="nombre" placeholder="Nombre" required>
    <input class="form-control my-2" name="tipo" placeholder="Tipo" required>
    <input class="form-control my-2" name="descripcion" placeholder="Descripción">
    <button class="btn btn-dark" type="submit">Agregar</button>
  </form>
<%- include('partials/pie') %>
```
`action="/pokemon" method="POST"` y los **`name` coinciden con los campos del esquema**.

### Rutas para crear

```js
// FORMULARIO -> GET /pokemon/crear (¡antes que /:id!)
router.get('/crear', (req, res) => { res.render('crear', { titulo: 'Nuevo Pokémon' }) })

// CREAR -> POST /pokemon
router.post('/', async (req, res) => {
  try {
    await Pokemon.create(req.body)         // { nombre, tipo, ... }
    res.redirect('/pokemon')
  } catch (error) {
    res.render('crear', { titulo: 'Nuevo Pokémon', error: 'Rellena nombre y tipo' })
  }
})
```
Flujo: Formulario → POST `/pokemon` → `create()` → `redirect`. Si falta un campo obligatorio, se vuelve a mostrar el formulario con un error.

## 3. Ver un Pokémon: rutas con parámetros

```js
// DETALLE -> GET /pokemon/:id
router.get('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id)
    if (!pokemon) throw new Error('No existe')
    res.render('detalle', { titulo: pokemon.nombre, pokemon, error: false })
  } catch (error) {
    res.render('detalle', { titulo: 'Error', error: true, mensaje: 'Pokémon no encontrado' })
  }
})
```
- `/pokemon/6650a1f2…` → `req.params.id = "6650a1f2…"`. Si el id no existe o no tiene formato de MongoDB, `findById` falla y se muestra el error (**try/catch**).
- En el listado: `href="/pokemon/<%= pokemon.id %>"` (`pokemon.id` es el `_id` convertido a texto).
- `detalle.ejs`: `<% if (error) { %> <p><%= mensaje %></p> <a class="btn btn-dark" href="/pokemon">Volver</a> <% } else { %> <form id="editar" data-id="<%= pokemon.id %>"> … <% } %>`

## 4. Eliminar: DELETE con fetch

- **Un `<form>` HTML solo puede enviar GET o POST.** Para DELETE y PUT se usa **`fetch`** desde el navegador.
- Con `fetch`, el servidor responde **JSON** (no `res.redirect`); la redirección la hace el JS con `window.location.href`.

```js
// ELIMINAR -> DELETE /pokemon/:id
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Pokemon.findByIdAndDelete(req.params.id)
    if (!borrado) { return res.json({ estado: false, mensaje: 'No existe' }) }
    res.json({ estado: true, mensaje: 'Pokémon eliminado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})
```
`findByIdAndDelete` devuelve `null` si no encuentra el documento.

```html
<hr>
<button class="btn btn-danger" id="eliminar" data-id="<%= pokemon.id %>">Eliminar</button>
<script>
  const btn = document.querySelector('#eliminar')
  btn?.addEventListener('click', async () => {
    const url = `/pokemon/${btn.dataset.id}`
    const resp = await fetch(url, { method: 'DELETE' })
    const res = await resp.json()
    if (res.estado) window.location.href = '/pokemon'
    else alert(res.mensaje)
  })
</script>
```
`data-id` guarda el id en el botón; en JS se lee con `btn.dataset.id`.

## 5. Editar: PUT con fetch

```ejs
<form id="editar" data-id="<%= pokemon.id %>">
  <input class="form-control my-2" name="nombre" value="<%= pokemon.nombre %>">
  <input class="form-control my-2" name="tipo" value="<%= pokemon.tipo %>">
  <input class="form-control my-2" name="descripcion" value="<%= pokemon.descripcion %>">
  <button class="btn btn-warning">Guardar cambios</button>
</form>
```
Los `value` rellenan el formulario con los datos actuales.

```js
// EDITAR -> PUT /pokemon/:id
router.put('/:id', async (req, res) => {
  try {
    await Pokemon.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    res.json({ estado: true, mensaje: 'Pokémon editado' })
  } catch (error) {
    res.json({ estado: false, mensaje: 'No se pudo editar' })
  }
})
```
- `req.body` llega como JSON → hace falta **`express.json()`**. **`runValidators: true`** aplica al editar las reglas del esquema (`required`, `min`, `max`…).

```js
const form = document.querySelector('#editar')
form?.addEventListener('submit', async (e) => {
  e.preventDefault()                                   // no recargar la página
  const datos = Object.fromEntries(new FormData(form)) // recoge todos los campos
  const resp = await fetch(`/pokemon/${form.dataset.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  })
  const res = await resp.json()
  if (res.estado) window.location.href = '/pokemon'
  else alert(res.mensaje)
})
```
- `preventDefault()` evita recargar · `new FormData(form)` recoge los campos · `JSON.stringify` + cabecera `Content-Type: application/json`.

## Práctica resuelta: mejorar el CRUD

1. **Confirmar antes de eliminar**: `if (!confirm('¿Seguro?')) return` al inicio del listener (antes del `fetch`).
2. **Campo `nivel`**: esquema `nivel: { type: Number, min: 1, max: 100 }`; input `type="number" name="nivel" min="1" max="100"` en `crear.ejs` y `detalle.ejs`; columna en `pokemon.ejs` con `<%= pokemon.nivel ?? '-' %>`. Las rutas no cambian (`req.body` ya trae `nivel`; `FormData` lo recoge).
3. **Crear sin nombre**:
```js
router.post('/', async (req, res) => {
  const datos = req.body
  if (!datos.nombre || datos.nombre.trim() === '') {
    return res.render('crear', { titulo: 'Nuevo Pokémon', datos, error: 'El nombre es obligatorio' })
  }
  try { await Pokemon.create(datos); res.redirect('/pokemon') }
  catch (error) {
    res.render('crear', { titulo: 'Nuevo Pokémon', datos, error: 'Revisa el tipo y el nivel (1-100)' })
  }
})
```
   Se devuelve `datos` para conservar lo escrito → `GET /crear` pasa `datos: {}` y los inputs llevan `value="<%= datos.nombre %>"`. Se quita `required` del input para que se vea el mensaje del servidor (la validación que no se puede saltar).
4. **Botón Volver**: `<a class="btn btn-secondary" href="/pokemon">Volver</a>` (un enlace con aspecto de botón; sin JS).

Comprobaciones: nivel 150 → «Revisa el tipo y el nivel (1-100)»; editar con 300 → alerta «No se pudo editar».

### Resumen U2.8

1. CRUD = Crear, Leer, Actualizar, Borrar ↔ POST, GET, PUT, DELETE. 2. `express.urlencoded()` y `express.json()` rellenan `req.body`. 3. `/:id` en la ruta → `req.params.id`. 4. Tras crear, `redirect` al listado. 5. DELETE y PUT desde el navegador con `fetch`: el servidor responde JSON. 6. `/crear` antes que `/:id`.


---

# CHULETA RÁPIDA (repaso de última hora)

## Conceptos que suelen caer

| Concepto | Respuesta corta |
|---|---|
| Node.js | Entorno de ejecución (runtime) de JS fuera del navegador, basado en V8 (C++) |
| ¿Framework? ¿Librería? | Ninguno de los dos |
| Modelo | Asíncrono, no bloqueante, orientado a eventos, **un solo hilo** |
| Concurrencia vs paralelismo | Concurrencia: 1 hilo alterna tareas (Node). Paralelismo: varios hilos a la vez |
| Event loop | Si la pila está vacía, saca el siguiente callback de la cola y lo mete en la pila |
| Cuándo NO usar Node | Cálculo intensivo (bloquea el único hilo) |
| Stack MEAN | MongoDB + Express + Angular + Node |
| Callback | Función pasada a otra para ejecutarla más tarde; convención `(err, datos)` |
| Promesa | Resultado futuro: pending → fulfilled (`then`) / rejected (`catch`) |
| async/await | Azúcar sobre promesas; errores con try/catch; `async` devuelve promesa |
| `Promise.all` | Espera a varias promesas a la vez |
| CommonJS vs ESM | `require`/`module.exports` vs `import`/`export` (`.mjs` o `"type":"module"`) |
| `^1.6.0` | 1.6.0 o 1.x posterior |
| `package-lock.json` | Versiones exactas instaladas |
| `node_modules` | Código de paquetes; **no se sube** (`.gitignore`) |
| `npx` | Ejecuta un paquete sin instalarlo globalmente |
| `--watch` | Reinicia al guardar (incluido en Node) |
| Buffer | Bytes de tamaño fijo (`Buffer.alloc`, `Buffer.from`) |
| Stream | Datos a trozos (chunks): `data`, `end`, `error`, `pipe` |
| EventEmitter | `on`, `once`, `emit`, `removeAllListeners`; `class X extends EventEmitter` + `super()` |
| `__dirname` vs `process.cwd()` | Carpeta del fichero vs carpeta desde donde se lanza `node` |
| `process.argv.slice(2)` | Argumentos del usuario (como texto) |
| `process.exit(1)` | Termina con error |
| `process.env.PORT \|\| 3000` | Puerto del entorno o por defecto |
| 2xx/3xx/4xx/5xx | OK / redirección / error cliente / error servidor |
| `res.end()` | Obligatorio para cerrar la respuesta en `http` |
| GET vs POST | Datos en URL vs en el cuerpo. Seguridad = HTTPS |
| Middleware | `(req, res, next)`; si no responde, `next()` |
| 404 en Express | `app.use(...)` **al final** (Express 5: no `app.get('*')`) |
| `<%= %>` / `<% %>` / `<%- %>` | Escribe escapado / ejecuta JS / escribe sin escapar (include) |
| XSS | Se evita con `<%=` |
| Router | `express.Router()` + `module.exports` + `app.use('/prefijo', require(...))` |
| MongoDB | Colección = tabla, documento = fila, campo = columna, `_id` |
| Atlas | Cluster M0 + usuario BD + Network Access (0.0.0.0/0) + cadena |
| `.env` / `.env.example` | Secretos, no se sube / plantilla, sí se sube |
| `dotenv` | `require('dotenv').config()` **primera línea** |
| Mongoose | ODM: esquema, modelo (3.er parámetro = colección), consultas con promesas |
| CRUD | POST create · GET find/findById · PUT findByIdAndUpdate · DELETE findByIdAndDelete |
| Formularios HTML | Solo GET/POST → DELETE/PUT con `fetch` |
| `req.params` / `req.body` | Parte `:id` de la URL / datos del formulario o JSON |
| `express.urlencoded` / `express.json` | Formularios / JSON → `req.body` |
| `runValidators: true` | Aplica el esquema al actualizar |

## Plantilla mínima de proyecto Express + Mongoose + EJS

```
proyecto/
├── .env  .env.example  .gitignore
├── app.js
├── package.json
├── models/pokemon.js
├── routes/web.js  routes/pokemon.js
├── public/css/estilos.css
└── views/{index,404,pokemon,crear,detalle}.ejs  partials/{cabecera,pie}.ejs
```
```js
require('dotenv').config({ quiet: true })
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
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use('/', require('./routes/web'))
app.use('/pokemon', require('./routes/pokemon'))
app.use((req, res) => { res.status(404).render('404', { titulo: 'Error 404' }) })

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))
```

## Comandos

```
node fichero.js        node --watch app.js      node            (REPL, .exit)
npm init -y            npm install x            npm i -D x      npm uninstall x
npm install            npm start                npm run dev     npx x
node -v   npm -v       Ctrl + C (parar)
```

## Errores y su causa (los más preguntados)

| Error | Causa |
|---|---|
| Sale el 3 antes que el 2 / orden raro | Asincronía: callbacks van a la cola |
| `ReferenceError: x is not defined` | Variable inexistente o nombre distinto entre `render` y vista |
| `Cannot GET /ruta` | Ruta no definida / falta `app.use` / falta `module.exports = router` |
| `/acerca` da 404 | Ruta escrita después de la 404 |
| `Failed to lookup view` | `.ejs` no está en `views/` o nombre/extensión mal |
| `/crear` se interpreta como id | `/crear` está después de `/:id` |
| `uri must be a string` | `.env` mal o `dotenv` no es la primera línea |
| `bad auth` | Usuario/contraseña de BD mal |
| `IP that isn't whitelisted` | Falta Network Access |
| Lista vacía con Mongoose | URI sin `/nombreBD` o falta el 3.er parámetro del `model` |
| `req.body` undefined | Falta `express.urlencoded()` / `express.json()` |
| Navegador "cargando" siempre | Falta `res.end()` |
| PowerShell: scripts deshabilitados | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |


---

# SIMULACRO DE EXAMEN (con soluciones)

Haz primero el simulacro sin mirar las soluciones. Las soluciones prácticas están como código en `codigo/simulacro/`.

## Parte A · Teoría (tipo test / respuesta corta)

1. ¿Qué es Node.js y qué motor usa? ¿Es un framework?
2. Diferencia entre **concurrencia** y **paralelismo**. ¿Cuál usa Node?
3. ¿Qué diferencia hay entre `fs.readFileSync` y `fs.readFile`? Indica el orden de salida de cada ejemplo.
4. Explica el event loop con las tres piezas: pila, APIs de Node y cola de callbacks.
5. ¿En qué orden salen los números?
```js
console.log('1')
setTimeout(() => console.log('2'), 0)
console.log('3')
```
6. ¿Qué es el *callback hell* y cómo se evita?
7. Estados de una promesa y métodos para reaccionar a cada uno.
8. ¿Qué devuelve una función `async`? ¿Dónde se puede usar `await`?
9. CommonJS vs módulos ES: sintaxis y cuándo se usa cada uno.
10. ¿Qué significa `^1.6.0`? ¿Para qué sirve `package-lock.json`? ¿Por qué no se sube `node_modules`?
11. Local vs global vs `npx`.
12. ¿Qué hace `process.argv.slice(2)`? ¿Qué tipo de dato llega?
13. `__dirname` vs `process.cwd()`.
14. Buffer vs stream. ¿Qué hace `pipe`? ¿Qué eventos tiene un stream de lectura?
15. `on` vs `once` en `EventEmitter`. ¿Para qué sirve `super()`?
16. Significado de los códigos 200, 201, 302, 400, 404, 500.
17. GET vs POST. ¿Es POST seguro por sí solo?
18. ¿Qué pasa si no se llama a `res.end()`?
19. ¿Qué es un middleware? ¿Por qué la 404 va la última?
20. Diferencia entre `<%= %>`, `<% %>` y `<%- %>`. ¿Cuál evita XSS?
21. ¿Cómo se conectan los routers en `app.js`? Si en el router hay `router.get('/crear')` y el prefijo es `/pokemon`, ¿qué URL resulta?
22. Equivalencias SQL ↔ MongoDB.
23. ¿Por qué no se pone la cadena de conexión en el código? ¿Qué diferencia hay entre `.env` y `.env.example`?
24. ¿Qué es Mongoose y qué es el tercer parámetro de `mongoose.model`?
25. ¿Por qué se usa `fetch` para DELETE y PUT? ¿Por qué `/crear` va antes que `/:id`?

### Soluciones Parte A

1. Entorno de ejecución de JS fuera del navegador, motor **V8** (Chrome, C++). **No** es framework ni librería.
2. Concurrencia = un hilo alterna tareas; paralelismo = varios hilos a la vez. Node: **concurrencia** (un hilo + event loop).
3. `readFileSync` es **bloqueante** (Node espera; orden 1-2-3 del código). `readFile` es **asíncrono** con callback: el "pedida la lectura" sale antes que el contenido.
4. La **pila** ejecuta el JS; las **APIs de Node** (fs, red, timers) trabajan "por detrás"; al terminar dejan su callback en la **cola**; el **event loop** mete el siguiente callback en la pila cuando está vacía.
5. `1, 3, 2`.
6. Callbacks anidados en pirámide. Se evita con funciones con nombre y, mejor, con **promesas** y **async/await**.
7. `pending` → `fulfilled` (`resolve` → `.then`) o `rejected` (`reject` → `.catch`); solo cambia una vez.
8. Una **promesa**. `await` solo dentro de funciones `async` (en CommonJS).
9. CommonJS: `module.exports` / `require` (Node + Express, extensión opcional). ESM: `export` / `import` (Angular/TS; `.mjs` o `"type": "module"`; extensión obligatoria).
10. 1.6.0 o una 1.x más moderna. `package-lock.json` guarda las versiones exactas. `node_modules` pesa cientos de MB y se regenera con `npm install`.
11. Local: `node_modules` del proyecto + `package.json`. Global (`-g`): herramientas de consola (`tsc`, `ng`). `npx`: ejecuta sin instalar globalmente.
12. Devuelve los argumentos escritos tras `node fichero.js` (quita `node` y el script). Llegan como **texto**; hay que convertir (`Number`).
13. `__dirname` = carpeta del fichero; `process.cwd()` = carpeta desde la que se ejecuta `node`.
14. Buffer = bytes de tamaño fijo; stream = datos a trozos. `pipe` conecta lectura con escritura. Eventos: `data`, `end`, `error`.
15. `on` siempre; `once` solo la primera vez. `super()` llama al constructor del padre (obligatorio al heredar).
16. 200 OK · 201 Creado · 302 Redirección · 400 Petición incorrecta · 404 No encontrado · 500 Error del servidor.
17. GET: datos en la URL; POST: en el cuerpo. No: la seguridad la da **HTTPS**.
18. El navegador se queda cargando indefinidamente.
19. Función `(req, res, next)` en medio de la petición; si no responde, `next()`. La 404 es un `app.use` sin ruta que responde a todo; si fuera antes, taparía las demás rutas.
20. `<%= %>` escribe escapado (**evita XSS**), `<% %>` ejecuta JS sin escribir, `<%- %>` escribe sin escapar (para `include`).
21. `app.use('/pokemon', require('./routes/pokemon'))` → URL `/pokemon/crear`.
22. BD↔BD, Tabla↔Colección, Fila↔Documento, Columna↔Campo, PK↔`_id`.
23. Porque cualquiera con acceso al repo vería usuario y contraseña. `.env` tiene valores reales (en `.gitignore`); `.env.example` es plantilla sin valores reales (sí se sube).
24. ODM para MongoDB con esquemas, validación y consultas. El 3.er parámetro es el **nombre exacto de la colección** en Atlas.
25. Un `<form>` solo envía GET/POST. Si `/:id` va antes, Express interpretaría "crear" como un id.

## Parte B · Predice la salida

**B1.**
```js
const fs = require('fs')
console.log('A')
fs.readFile(__filename, () => console.log('B'))
setTimeout(() => console.log('C'), 0)
console.log('D')
```
Solución: `A, D, C, B` (típico).

**B2.**
```js
const EventEmitter = require('events')
const e = new EventEmitter()
e.once('x', () => console.log('once'))
e.on('x', () => console.log('on'))
e.emit('x'); e.emit('x')
```
Solución: `once, on, on`.

**B3.**
```js
const [a, b] = process.argv.slice(2).map(Number)
console.log(a + b)
```
Ejecutado con `node t.js 4 5` → `9`. Sin `.map(Number)` sería `"45"`.

**B4.** `Buffer.byteLength('½ + ¼ = ¾')` y `'½ + ¼ = ¾'.length` → `12` y `9`.

**B5.** Con prefijo `app.use('/pokemon', router)` y `router.get('/:id')`, ¿qué es `req.params.id` para `/pokemon/hola`? → `"hola"`.

## Parte C · Ejercicios prácticos

> Soluciones ejecutables en `codigo/simulacro/`.

**C1 (core).** Crea `resumen.js`: lee `a.txt`, `b.txt` y `c.txt` **en paralelo** con `Promise.all`, y escribe en `resumen.txt` una línea por fichero con su nombre y su número de caracteres. Si algo falla, muestra el error y `process.exit(1)`.

**C2 (core + eventos).** Crea una clase `Temporizador extends EventEmitter` que emita `'segundo'` cada segundo (con el número) y `'fin'` a los N segundos (N por `process.argv`). Escucha ambos eventos y para el intervalo al final.

**C3 (http).** Servidor `http` con: `/` → "Inicio"; `/suma?a=2&b=3` → "5"; `/saludo?nombre=Ana` → "Hola Ana"; otra ruta → 404. Usa `new URL(req.url, 'http://localhost')`.

**C4 (Express + EJS).** App Express con rutas `/` y `/libros` (array fijo de libros con título, autor y año), vistas EJS con parciales, y 404 al final. En `/libros` muestra tabla con `forEach`, y el aviso "No hay libros" si el array está vacío.

**C5 (Router).** Pasa las rutas de C4 a `routes/web.js` y `routes/libros.js` con `express.Router()`.

**C6 (Mongoose + CRUD).** Modelo `Libro` (`titulo` y `autor` obligatorios, `anio` Number 1000–2100) sobre la colección `libros`. Implementa listar, crear (con validación en servidor y mensaje de error), detalle, editar (PUT con fetch) y eliminar (DELETE con fetch y `confirm`). Credenciales en `.env`.

## Parte D · Preguntas de "encuentra el fallo"

1. `app.use((req,res)=>res.status(404).send('404'))` está antes de `app.get('/contacto', …)`. → `/contacto` siempre da 404; mover la 404 al final.
2. `res.render('acerca', { companeros })` y la vista usa `equipo.forEach`. → `equipo is not defined`; mismo nombre.
3. `router.get('/:id', …)` escrito antes que `router.get('/crear', …)`. → `/crear` se trata como id.
4. `require('dotenv').config()` está en la línea 5, después de `mongoose.connect(process.env.MONGODB_URI)`. → `uri must be a string`; `dotenv` debe ir primero.
5. `fs.readFile('a.txt', (err, datos) => console.log(datos))` → imprime un **Buffer**; falta `'utf8'`.
6. Formulario HTML con `method="DELETE"` → el navegador lo trata como GET; usar `fetch`.
7. `mongoose.model('Pokemon', schema)` y la colección en Atlas es `pokemon` → Mongoose busca `pokemons`; falta el 3.er parámetro.
8. `.gitignore` no contiene `.env` → la cadena de conexión acaba en GitHub.
