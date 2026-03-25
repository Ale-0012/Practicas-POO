const readline = require('readline');

// Configuración de la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. ABSTRACCIÓN: Base de las figuras
abstract class Figura {
    abstract calcularArea(): number;
    abstract calcularPerimetro(): number;
}

// 2. HERENCIA: Implementaciones específicas

class Cuadrado extends Figura {
    constructor(private lado: number) {
        super();
    }

    override calcularArea(): number {
        return this.lado * this.lado;
    }

    override calcularPerimetro(): number {
        return 4 * this.lado;
    }
}

class Circulo extends Figura {
    constructor(private radio: number) {
        super();
    }

    override calcularArea(): number {
        return Math.PI * this.radio * this.radio;
    }

    override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

// 3. INTERACCIÓN Y POLIMORFISMO
console.log("=== CALCULADORA DE FIGURAS ===");

rl.question("Seleccione figura (1: Cuadrado, 2: Círculo): ", (opcion: string) => {

    if (opcion === "1") {
        rl.question("Ingrese el lado del cuadrado: ", (ladoInput: string) => {
            const lado = parseFloat(ladoInput);
            const figura: Figura = new Cuadrado(lado);
            mostrarResultado(figura);
        });
    }
    else if (opcion === "2") {
        rl.question("Ingrese el radio del círculo: ", (radioInput: string) => {
            const radio = parseFloat(radioInput);
            const figura: Figura = new Circulo(radio);
            mostrarResultado(figura);
        });
    }
    else {
        console.log("Opción no válida.");
        rl.close();
    }
});

// Función polimórfica
function mostrarResultado(f: Figura) {
    console.log("\nRESULTADOS:");
    console.log("Área: " + f.calcularArea().toFixed(2));
    console.log("Perímetro: " + f.calcularPerimetro().toFixed(2));
    rl.close();
}