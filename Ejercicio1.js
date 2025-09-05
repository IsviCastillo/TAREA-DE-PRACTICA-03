import readline from 'readline';
 const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
 });

console.log(".::Ejercicio 1::.")
rl.question('Presione enter para lanzar los dados: ', () => {
    const dado1 = Math.floor(Math.random() * 6) + 1;
    const dado2 = Math.floor(Math.random() * 6) + 1;
    const total = dado1 + dado2;
    console.log(`Dado 1: ${dado1}`);
    console.log(`Dado 2: ${dado2}`);
    console.log(`Total: ${total}`);
    rl.close();
});

