const http = require('http')

const servidor = http.createServer(function (req, res) {
    const url = new URL(req.url, 'http://localhost')

    if (req.method === 'GET' && url.pathname === '/saludo') {
        const nombre = url.searchParams.get('nombre') || 'invitado'
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        return res.end('<h1>Hola ' + nombre + '</h1>')
    }

    if (req.method === 'POST' && url.pathname === '/enviar') {
        let cuerpo = ''
        req.on('data', function (chunk) {
            cuerpo = cuerpo + chunk
        })
        req.on('end', function () {
            const datos = Object.fromEntries(new URLSearchParams(cuerpo))
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
            res.end(JSON.stringify(datos))
        })
        return
    }

    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<h1>404 No encontrado</h1>')
})

servidor.listen(3000, function () {
    console.log('Servidor en http://localhost:3000')
})