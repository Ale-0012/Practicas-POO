const readline = require('readline');

// Configuración de la interfaz de comunicación con el usuario
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. ABSTRACCIÓN: El "Molde" de lo que es un Transporte
abstract class Transporte {
    constructor(protected nombre: string) {}

    // Método abstracto: Obliga a las hijas a definir cómo calculan el costo
    abstract calcularCosto(distancia: number): number;

    // Método concreto: Todos los transportes muestran el detalle igual
    public mostrarDetalle(distancia: number): void {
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

    override calcularCosto(distancia: number): number {
        return distancia * 0.50;
    }
}

class Uber extends Transporte {
    constructor() {
        super("Uber");
    }

    override calcularCosto(distancia: number): number {
        return distancia * 0.75;
    }
}

// 3. INTERACCIÓN Y POLIMORFISMO
console.log("=== SISTEMA DE TRANSPORTE ===");

rl.question("Seleccione transporte (1: Taxi, 2: Uber): ", (opcion: string) => {
    rl.question("Ingrese la distancia en km: ", (distanciaInput: string) => {

        const distancia = parseFloat(distanciaInput);
        let miTransporte: Transporte; // Polimorfismo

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
function finalizarViaje(t: Transporte, distancia: number) {
    console.log("\nCalculando costo del viaje...");
    t.mostrarDetalle(distancia);
    rl.close();
}