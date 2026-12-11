const express = require('express');
const path = require('node:path');

const peliculasRouter = require('.routes/peliculas');

const app = express ();

let puerto = process.env.PORT;
if (!puerto) {
    puerto = 3000;
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(function (req, res, next){
    const ahora = new Date();
    const hora = ahora.toTimeString().split(' ')[0];
    console.log('[' +hora+ '] ' +req.method+ ' ' +req.url);
    next();
});

app.get('/', function(req, res){
    res.render('index', {
        titulo: 'Inicio'
    });
});

app.use('/pelliculas', peliculasRouter);

app.use(function (req, res){
    res.status(404).render('404', {
        titulo: 'Página no encontrada'
    });
});

app.listen(puerto, function(){
    console.log('Servidor en http://localhost:' +puerto);
});