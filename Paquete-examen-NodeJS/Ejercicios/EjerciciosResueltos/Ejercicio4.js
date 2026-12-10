/*
Ejercicio 4: Plantilla EJS con condicional, bucle y fetch PUT/DELETE (U2.5, U2.6, U2.8)
Enunciado: Escribe una vista views/detalle.ejs que incluya partials/cabecera y partials/pie, muestre un mensaje de error si error es true, o si no, muestre un formulario para editar (PUT) con nombre y nivel, un botón para eliminar (DELETE) con confirmación, y un enlace para volver a /pokemon.
*/


const form = document.querySelector('#editar')
        if (form) {
            form.addEventListener('submit', async function (e) {
                e.preventDefault()
                const datos = Object.fromEntries(new FormData(form))
                const resp = await fetch('/pokemon/' + form.dataset.id, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(datos)
                })
                const res = await resp.json()
                if (res.estado) {
                    window.location.href = '/pokemon'
                } else {
                    alert(res.mensaje)
                }
            })
        }

        const btnEliminar = document.querySelector('#eliminar')
        if (btnEliminar) {
            btnEliminar.addEventListener('click', async function () {
                if (!confirm('¿Seguro que quieres eliminar este Pokémon?')) {
                    return
                }
                const resp = await fetch('/pokemon/' + btnEliminar.dataset.id, {
                    method: 'DELETE'
                })
                const res = await resp.json()
                if (res.estado) {
                    window.location.href = '/pokemon'
                } else {
                    alert(res.mensaje)
                }
            })
        }