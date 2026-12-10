/*
Ejercicio 3: Detectar y corregir errores de examen en Express + EJS + Mongoose (U2.5 – U2.8)
Enunciado: Encuentra los 4 fallos en este fragmento de código y explica cómo arreglarlos:
*/

app.use(function (req, res) {
    res.status(404).render('404', { titulo: 'No encontrado' })
})

app.get('/pokemon/crear', function (req, res) {
    res.render('crear', { titulo: 'Crear' })
})

app.get('/pokemon/:id', async function (req, res) {
    const p = await Pokemon.findById(req.params.id)
    res.render('detalle', { pokemon: p })
})

app.post('/pokemon', async function (req, res) {
    try {
        await Pokemon.create(req.body)
        res.redirect('/pokemon')
    } catch (error) {
        res.render('crear', {
            titulo: 'Crear',
            error: 'Revisa los datos del formulario'
        })
    }
})


/* 
Solución:El middleware 404 está puesto al principio: al no llamar a next(), intercepta todas las peticiones antes de llegar a las rutas. Debe ir siempre al final.   GET /pokemon/:id va antes que GET /pokemon/crear: Express interpretaría "crear" como el :id. Hay que poner /pokemon/crear antes de /pokemon/:id.   await dentro de POST /pokemon sin async: falta la palabra clave async en la función de la ruta (y conviene envolverlo en try/catch para manejar errores de validación).   Faltan middlewares de cuerpo en app.js: sin app.use(express.urlencoded({ extended: true })) y app.use(express.json()), req.body llegaría vacío (undefined).
*/