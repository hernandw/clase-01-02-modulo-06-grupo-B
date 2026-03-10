//const fs = require('fs')
import fs from 'fs'
//const suma = require('./math)
import {suma, resta} from './math.js'



fs.writeFileSync('saludo.txt', 'Hola desde aqui')

const mensaje = fs.readFileSync('mensaje.txt', 'utf8')

console.log(mensaje)

suma(30,50)

resta(15,5)