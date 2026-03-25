"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require('readline');
// Configuración de la interfaz de comunicación con el usuario
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// 1. ABSTRACCIÓN: El "Molde" de lo que es un Transporte
class Transporte {
    constructor(nombre) {
        this.nombre = nombre;
    }
    // Método concreto: Todos los transportes muestran el detalle igual
    mostrarDetalle(distancia) {
        const total = this.calcularCosto(distancia);
        console.log("------------------------------");
        console.log("DETALLE DEL VIAJE:");
        console.log("Transporte: " + this.nombre);
        console.log("Distancia: " + distancia + " km");
        console.log("Total a pagar: $" + total.toFixed(2));
        console.log("------------------------------");
    }
}
// 2. HERENCIA: Implementaciones específicas
class Taxi extends Transporte {
    constructor() {
        super("Taxi");
    }
    calcularCosto(distancia) {
        return distancia * 0.50;
    }
}
class Uber extends Transporte {
    constructor() {
        super("Uber");
    }
    calcularCosto(distancia) {
        return distancia * 0.75;
    }
}
// 3. INTERACCIÓN Y POLIMORFISMO
console.log("=== SISTEMA DE TRANSPORTE ===");
rl.question("Seleccione transporte (1: Taxi, 2: Uber): ", (opcion) => {
    rl.question("Ingrese la distancia en km: ", (distanciaInput) => {
        const distancia = parseFloat(distanciaInput);
        let miTransporte; // Polimorfismo
        if (opcion === "1") {
            miTransporte = new Taxi();
            finalizarViaje(miTransporte, distancia);
        }
        else if (opcion === "2") {
            miTransporte = new Uber();
            finalizarViaje(miTransporte, distancia);
        }
        else {
            console.log("Opción no válida.");
            rl.close();
        }
    });
});
// Función polimórfica
function finalizarViaje(t, distancia) {
    console.log("\nCalculando costo del viaje...");
    t.mostrarDetalle(distancia);
    rl.close();
}
//# sourceMappingURL=Ej1.js.map