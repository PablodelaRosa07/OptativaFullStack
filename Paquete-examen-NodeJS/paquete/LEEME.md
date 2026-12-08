# Paquete de examen · Node.js (U2.1 – U2.8)

## Qué hay aquí

| Carpeta / fichero | Para qué |
|---|---|
| `apuntes/APUNTES.html` | **Todos los apuntes en un solo fichero**, con índice lateral y buscador (Ctrl + F). Ábrelo en el navegador, funciona sin internet. |
| `apuntes/APUNTES.md` | Lo mismo en Markdown (se abre en VS Code con Ctrl + Shift + V). |
| `codigo/u2.1` … `codigo/u2.5` | Todos los ejemplos y ejercicios de las diapositivas, ya escritos y ejecutables. |
| `codigo/proyectos/pokemon-app` | Proyecto completo: Express + EJS + Router + Mongoose + CRUD (U2.5–U2.8). |
| `codigo/proyectos/mariobros` | Práctica de personajes de Mario Bros (U2.7). |
| `codigo/simulacro` | Soluciones del simulacro (C1–C6). El enunciado está al final de los apuntes. |

## Cómo ejecutar

- Scripts sueltos (u2.1 a u2.4): entra en la carpeta y `node nombre.js`. Hazlo **desde la carpeta del ejercicio**, porque leen `archivo.txt`, `a.txt`, etc. por ruta relativa.
- Proyectos Express (u2.5 en adelante): dentro del proyecto, `npm install` y después `npm run dev`.
- Proyectos con MongoDB: copia `.env.example` a `.env` y pon tu cadena de Atlas (acabada en `/pokemon`, `/mariobros` o `/biblioteca`).

## IMPORTANTE antes del examen

1. Haz `npm install` en `pokemon-app` y `mariobros` **ahora, con internet**, para tener `node_modules` en tu PC (en el examen puede que no haya red).
2. Comprueba que tienes Node instalado: `node -v`.
3. Ten tu cadena de conexión de Atlas y tu usuario de BD a mano, y la IP permitida en Network Access.
4. Pregunta al profesor qué se puede llevar exactamente (¿solo ficheros locales? ¿se puede usar internet? ¿Atlas?).
