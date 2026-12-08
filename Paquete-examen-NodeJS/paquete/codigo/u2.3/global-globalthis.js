// El objeto global: globalThis
console.log(typeof window) // 'undefined' en Node
console.log(globalThis.setTimeout === setTimeout) // true

const curso = '2º DAM' // NO es global: es del módulo
console.log(globalThis.curso) // undefined

globalThis.version = '1.0' // SÍ es global (evítalo)
console.log(version) // 1.0
