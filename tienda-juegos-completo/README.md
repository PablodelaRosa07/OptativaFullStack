# Práctica U2.8 · GameZone: CRUD de juegos


---

## Ejercicio 1. Alta de juegos: formulario y POST

**¿Por qué no se duplica Celeste al pulsar F5?**
Después de guardar el juego, el servidor responde con `res.redirect('/juegos')`, es decir, un código 302.
El navegador hace entonces una petición GET a `/juegos`, y esa es su última petición, no el POST.
Por eso F5 solo repite ese GET y Celeste no se vuelve a crear. Sin el `redirect`, la página sería la
respuesta a un POST y F5 reenviaría el formulario, creando otro Celeste.


## Ejercicio 2. Ver el detalle y eliminar con fetch

**¿Qué pasa si `GET /:id` va encima de `/baratos` y `/crear`, y por qué?**
Express evalúa las rutas por orden y se queda con la primera que coincide. `/:id` coincide con
cualquier texto, así que `/juegos/baratos` y `/juegos/crear` llegan a esa ruta con `id = "baratos"`
y `id = "crear"`. `findById` no puede convertir esos textos a un ObjectId, lanza un error, salta el
`catch` y se muestra «Juego no encontrado». Las rutas fijas nunca llegan a ejecutarse. Por eso van
siempre antes de `/:id`. Después de la prueba la ruta se deja otra vez debajo de ellas.


## Ejercicio 3. Editar con PUT y fetch

**¿Qué responde el servidor sin `express.json()`, qué pasa en la tabla y por qué?**
El `fetch` envía los datos como JSON en el cuerpo de la petición, pero sin el middleware
`express.json()` el servidor no lo interpreta y `req.body` queda `undefined`.
`findByIdAndUpdate(id, undefined)` no tiene nada que modificar y tampoco da error, así que encuentra
el juego y el servidor responde `{ estado: true, mensaje: 'Juego editado' }`. Pero como no se guardó
ningún cambio, la tabla sigue con el precio anterior. Después de la prueba se vuelve a dejar la línea
`app.use(express.json())`.
