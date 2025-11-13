import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// 4-	Crea un programa que calcule el costo del estacionamiento según las horas que el vehículo estuvo en el parqueo.
// Las tarifas son:
// 1 hora → $2
// De 2 a 4 horas → $5
// Más de 4 horas → $10
// El programa debe pedir al usuario cuántas horas estuvo estacionado y mostrar el total a pagar.
// Si el usuario ingresa un número negativo o no válido, se debe mostrar un mensaje de error.

rl.question("Cuantas horas estuvo estacionado en el parqueo?", (h)=>{
    let horas = parseInt(h)
    switch(true){
        case horas < 0:
            console.log("Error: no puede ingresar numeros negativos")
            break
        case horas === 1:
            console.log("La tarifa es de $2")
            break
        case horas >= 2 && horas <= 4:
            console.log("Su tarifa es de $5")
            break
        case horas > 4 && horas <= 24:
            console.log("Su tarifa es de $10")
            break 
        default:
            console.log("Error: hora de valida")
            break

    }
    rl.close()


})

