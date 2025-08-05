 import {ModelEmpleados, ModelDesempleados} from "../models/empleados.model.js"

 ModelEmpleados.create({
    name:"Alan",
    edad:23,
    sueldo:24000
 },
 {
    name:"ale",
    edad:45,
    sueldo:70000
 })
 ModelDesempleados.create({
    name:"val",
    edad:13,
    sueldo: 555555
 })

 export const test = ()=>{
    console.log("funcion para llamar el controlador desde app.js")
 }