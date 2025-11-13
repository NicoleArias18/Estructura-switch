import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// 2-	Crea una función que muestre un saludo según la hora del día en que se encuentre.
// •	6 a 11:00am : Buenos días
// •	12 a 17 pm : Buenas tardes
// •	18 a 23 pm: Buenas noches
// •	0 a 5: a dormir

function saludoHoraDia(){
    
    rl.question("Ingrese la hora del dia",(hora)=>{
        let horaDia = parseFloat(hora)
        let saludo;

        switch(true){
            case horaDia >= 6 && horaDia <= 11:
                saludo ="Buenos dias"
                break
            case horaDia >= 12 && horaDia <= 17:
                saludo ="Buenas tardes"
                break
            case horaDia >= 18 && horaDia <= 23:
                saludo ="Buenas noches"
                break
            case horaDia >= 0 && horaDia <= 5:
                saludo ="a dormir"
                break
            default:
                saludo ="Esa hora no existe" 
                break               
        }
        console.log(saludo)
        rl.close()  
    })
    
}

saludoHoraDia()
