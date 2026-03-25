"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require('readline');
// Configuración de la interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// 1. ABSTRACCIÓN: Base de las figuras
class Figura {
}
// 2. HERENCIA: Implementaciones específicas
class Cuadrado extends Figura {
    constructor(lado) {
        super();
        this.lado = lado;
    }
    calcularArea() {
        return this.lado * this.lado;
    }
    calcularPerimetro() {
        return 4 * this.lado;
    }
}
class Circulo extends Figura {
    constructor(radio) {
        super();
        this.radio = radio;
    }
    calcularArea() {
        return Math.PI * this.radio * this.radio;
    }
    calcularPerimetro() {
        return 2 * Math.PI * this.radio;
    }
}
// 3. INTERACCIÓN Y POLIMORFISMO
console.log("=== CALCULADORA DE FIGURAS ===");
rl.question("Seleccione figura (1: Cuadrado, 2: Círculo): ", (opcion) => {
    if (opcion === "1") {
        rl.question("Ingrese el lado del cuadrado: ", (ladoInput) => {
            const lado = parseFloat(ladoInput);
            const figura = new Cuadrado(lado);
            mostrarResultado(figura);
        });
    }
    else if (opcion === "2") {
        rl.question("Ingrese el radio del círculo: ", (radioInput) => {
            const radio = parseFloat(radioInput);
            const figura = new Circulo(radio);
            mostrarResultado(figura);
        });
    }
    else {
        console.log("Opción no válida.");
        rl.close();
    }
});
// Función polimórfica
function mostrarResultado(f) {
    console.log("\nRESULTADOS:");
    console.log("Área: " + f.calcularArea().toFixed(2));
    console.log("Perímetro: " + f.calcularPerimetro().toFixed(2));
    rl.close();
}
//# sourceMappingURL=Ej2.js.map