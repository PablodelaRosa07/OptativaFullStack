const express = require('express');
const router = express.Router();

const arrayPeliculas = [
    {id: 'p01', titulo: 'El viaje de Chihiro', genero: 'Animación', duracion: 125, nota: 8.6},
    {id: 'p02', titulo: 'Origen', genero: 'Ciencia ficción', duracion: 148, nota: 8.8},
    {id: 'p03', titulo: 'Toy Story', genero: 'Animación', duracion: 81, nota: 8.3},
    {id: 'p04', titulo: 'Campeones', genero: 'Comedia', duracion: 124, nota: 6.9},
    {id: 'p05', titulo: 'Ocho apellidos vascos', genero: 'Comedia', duracion: 98, nota: 6.4}
]

router.get('/', function (req, res){
    res.render('peliculas',{
        titulo: 'Cartelera',
        peliculas: arrayPeliculas
    });
});

router.get('/largas', function (req, res) {
    const peliculasLargas = [];
    let i = 0;

    while (i < arrayPeliculas.length){
        if (arrayPeliculas[i].duracion > 120){
            peliculasLargas.push(arrayPeliculas[i]);
        }
        i = i+1;
    }

    res.render('peliculas', {
        titulo: 'Películas de más de 2 horas',
        peliculas: peliculasLargas
    });
});

module.exports = router;