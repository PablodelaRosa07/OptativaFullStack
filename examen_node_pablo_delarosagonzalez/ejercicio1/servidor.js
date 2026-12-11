const http = require('http')
const fs = require('node:fs');
const path = require('node:path');


const arrayPeliculas = [
    {id: 'p01', titulo: 'El viaje de Chihiro', genero: 'Animación', duracion: 125, nota: 8.6},
    {id: 'p02', titulo: 'Origen', genero: 'Ciencia ficción', duracion: 148, nota: 8.8},
    {id: 'p03', titulo: 'Toy Story', genero: 'Animación', duracion: 81, nota: 8.3},
    {id: 'p04', titulo: 'Campeones', genero: 'Comedia', duracion: 124, nota: 6.9},
    {id: 'p05', titulo: 'Ocho apellidos vascos', genero: 'Comedia', duracion: 98, nota: 6.4}
]

let puerto = process.env.PORT
if (!puerto){
    puerto = 3000;
}

const servidor = http.createServer(function (req, res){
    console.log(req.method + ' ' +req.url);

    const urlObjeto = new URL(req.url, 'http://localhost');
    const ruta = urlObjeto.pathname;

    if (req.method === 'GET' && ruta === '/'){
        const rutaArchivo = path.join(__dirname, 'paginas', 'index.html');

        fs.readFile(rutaIndex, 'utf-8', function (error, datos){
            if (error) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'text/plain; charset=utf<8');
                res.end('el servidor no puede caerse');
            } else {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf<8');
                res.end(datos);
            }
        });
    } else if (req.method === 'GET' && ruta === '/peliculas'){
        const generoBuscado = urlObjeto.searchParams.get('genero');
        const resultado = [];

        if (generoBuscado){
            let i = 0;
            while (i < arrayPeliculas.length){
                if (arrayPeliculas[i].genero === generoBuscado){
                    resultado.push(arrayPeliculas[i]);
                }
                i = i+1;
            }
        } else {
            let i = 0;
            while (i < arrayPeliculas.length){
                resultado.push(arrayPeliculas[i]);
                i = i+1;
            }
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf<8');
        res.end(JSON.stringify(resultado, null, 2));
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf<8');
        res.end('<!DOCTYPE html><html lang="es"><head><meta charset="utf=8"><title>Error 404</title></head><body><h1><a href="/">Volver al inicio</a></body></html>');
    }
});

servidor.listen(puerto, function (){
    console.log('Servidor escuchando en http//localhost:' +puerto)
});

