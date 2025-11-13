import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// rl.question("Ingrese un numero del 1 al 3:", (num)=>{
// let numero = Number(num);

// switch(numero){
//     case 1:
//         console.log("Numero uno")
//         break
//     case 2:
//         console.log("Numero dos")
//         break
//     case 3:
//         console.log("Numero tres")
//         break
//     default:
//         console.log("Numero no valido")        

// }
// rl.close()
// })

const frutas=['manzana', 'banana', 'naranja', 'fresa' ];

function precioFrutas(fruta){
    let precio;

    switch(fruta.toLowerCase()){
        case 'manzana':
            precio= 6.00;
            break;
        case 'banana':
            precio= 0.50;
            break;
        case 'naranja':
            precio= 0.75;
            break;
        case 'fresa':
            precio= 0.85;
            break;
        default:
            precio = 0               
    }
    return precio;
}

rl.question("Ingrese el nombre de una fruta",(fruta)=>{
    const precio= precioFrutas(fruta)

    if(frutas.includes(fruta.toLowerCase())){
        console.log(`El precio de ${fruta} es $${precio.toFixed(2)}` )
    }else{
        console.log('Fruta no valida')

    }
    rl.close()
})

