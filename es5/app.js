const { suma, restar } = require("./math");
const {saludar, despedida}  = require("./saludo");

saludar("Claudia");

despedida('Francisco')


//ahora crea una funcion de suma y de resta de dos valores y guardalos en un archivo llamado math.js luego llama a esa funcion desde el archivo app.js

suma(10,15)
restar(20,10)