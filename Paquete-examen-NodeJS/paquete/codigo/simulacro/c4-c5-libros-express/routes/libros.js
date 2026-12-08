const express = require('express')
const router = express.Router()

// Para probar el aviso "No hay libros": deja el array vacío
const arrayLibros = [
  { id: 'l1', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', anio: 1605 },
  { id: 'l2', titulo: 'La Regenta', autor: 'Leopoldo Alas Clarín', anio: 1885 },
  { id: 'l3', titulo: 'Platero y yo', autor: 'Juan Ramón Jiménez', anio: 1914 }
]

router.get('/', (req, res) => {
  res.render('libros', { titulo: 'Libros', arrayLibros })
})

module.exports = router
