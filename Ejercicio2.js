import readline from 'readline';
 const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
 });

 console.log(".::Ejercicio 2::.")
 rl.question('Ingrese el primer numero:', (num1) => {
    rl.question('Ingrese el segundo numero:', (num2) => {
        console.log(`Suma: ${Number(num1) + Number(num2)}`);
        console.log(`Resta: ${Number(num1) - Number(num2)}`);
        console.log(`Multiplicación: ${Number(num1) * Number(num2)}`);
        console.log(`División: ${Number(num1) / Number(num2)}`);
        rl.close();
    })
 })

