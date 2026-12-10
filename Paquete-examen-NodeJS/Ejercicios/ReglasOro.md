CommonJS (require / module.exports) es lo que se usa en los proyectos de Node + Express del temario; import / export corresponde a módulos ES (como en TypeScript/Angular) o requiere "type": "module" / .mjs.

npm install vs npm install -g vs npx: local guarda en node_modules y package.json; -g instala globalmente; npx ejecuta sin instalar globalmente. Nunca se sube node_modules ni .env a GitHub (sí .env.example y package.json).

EJS: <%= %> escapa HTML (seguro frente a XSS), <% %> ejecuta JavaScript (condicionales y bucles), y <%- %> inserta HTML sin escapar (como include).

Fetch (PUT / DELETE): el servidor responde con res.json({ estado: ..., mensaje: ... }) y la redirección la hace el cliente con window.location.href = '/pokemon'.