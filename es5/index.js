const fs = require('fs')

const tareas = `
1. Aprender JS
2. Aprende Typescript
3. Aprender React
4. Aprender AWS
5. Aprender de MCP
6. Aprender N8N
7. Aprender Ingles

`

const mensaje = "este es un saludo desde Word"

const tareasObj = [
    {text: "Ir al gimnasio"},
  {text: "Ir al Supermercado"},
   {text: "Ir al Colegio"},
    {text: "Regresar a la casa"},
]

/* tareasObj.forEach(item=>{
    console.log(item)
}) */


//Creando un archivo
/* fs.writeFileSync('tareas.txt', tareas)
fs.writeFileSync('ejemplo.txt', "hola mundo desde JS")
fs.writeFileSync('mensaje.doc', mensaje)
fs.writeFileSync('tareas.json', JSON.stringify(tareasObj)) */


//Leer
//const leerMensaje = fs.readFileSync('saludo.txt', 'utf8')

/* console.log(leerMensaje) */

/* const leerEjemplo = fs.readFileSync('ejemplo.txt', 'utf-8')
console.log(leerEjemplo)
 */
/* const leerMensaje = fs.readFileSync('tareas.txt', 'utf8')
console.log(leerMensaje) */


const leerMensaje = JSON.parse(fs.readFileSync('tareas.json', 'utf8'))
//console.log(leerMensaje)
 
leerMensaje.forEach(item=>{
    console.log(item)
})
