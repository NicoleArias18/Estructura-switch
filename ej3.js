import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// 3-	Un cine desea automatizar el cálculo del precio de entrada según la edad del cliente.
// Las tarifas son las siguientes:
// •	Niños menores de 12 años: pagan $3.00
// •	Adultos de 12 a 59 años: pagan $5.00
// •	Adultos mayores de 60 años o más: pagan $2.50
// El programa debe:
// Pedir al usuario su edad.
// Mostrar en pantalla el precio que debe pagar.
// Mostrar un mensaje de error si la edad es negativa o no válida

rl.question("Ingrese su edad por favor",(ed)=>{
    let edad = parseInt(ed)
    switch(true){
        case edad < 0:
            console.log("Error: Edad no valida, no ingrese numeros negativos") 
            break
        case edad < 12:
            console.log("Su tarifa es de $3.00")
            break
        case edad >= 12 && edad <=59:
            console.log("Su tarifa es de $5.00")
            break
        case edad >= 60 && edad < 100:
            console.log("Su tarifa es de $2.50") 
            break
        default:
            console.log("Error: edad no valida")
            break
    }
    rl.close()
})
