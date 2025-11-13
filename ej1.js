import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// import readline from 'readline'
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

console.log("===Menu de operaciones===")
console.log("1  Sumar")
console.log("2  Restar")
console.log("3  Multiplicar")
console.log("4  Dividir")
console.log("5  Salir")

rl.question("Ingrese una opcion(1 - 5)", (option) => {
    let opcion = Number(option)
    let resultado = 0
    //fuction
    function Sumar(num1, num2) {
        resultado = num1 + num2
        return resultado

    }

    function Restar(num1, num2) {
        resultado = num1 - num2
        return resultado;

    }

    function Multiplicar(num1, num2) {
        resultado = num1 * num2
        return resultado;
    }

    function Dividir(num1, num2) {
        resultado = num1 % num2
        return resultado;
    }


    switch (opcion) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:

            rl.question("Ingrese el valor de un numero", (num1) => {
                rl.question("Ingrese el valor del segundo numero", (num2) => {
                    const a = parseFloat(num1)
                    const b = parseFloat(num2)

                    switch (opcion) {
                        case 1:
                            console.log("El resultado de la suma es: ", Sumar(a, b))
                            break
                        case 2:
                            console.log("El resultado de la resta es: ", Restar(a, b))
                            break
                        case 3:
                            console.log("El resultado de la multiplicacion es: ", Multiplicar(a, b))
                            break
                        case 4:
                            console.log("El resultado de la division es: ", Dividir(a, b))
                            break
                        case 5:
                            console.log("Chau chau")
                            break
                        default:
                            console.log("Numero no valido")
                            rl.close()

                    }

                })
            })

    }
})
