// src/index.js
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { cargarDatos, guardarDatos, guardarReporte } from './storage.js';
import { hacerTransaccion, editarTransaccion, eliminarTransaccion } from './transacciones.js';
import { verHistorialySaldo } from './balance.js';
import { exportarReporte } from './reportes.js';

const rl = readline.createInterface({ input, output });
let baseDatos = await cargarDatos();




await cargarDatos(); // Cargamos los datos del disco duro antes de arrancar

async function iniciarMenu() {
  let continuar = true;
  while (continuar) {
    console.log("\n=================================");
    console.log("   💵 BILLETERA PERSONAL v0.1 💵   ");
    console.log("=================================");
    console.log("1. Registrar Transacción");
    console.log("2. Ver Historial y Saldo");
    console.log("3. Editar Transacción");
    console.log("4. Eliminar Transacción");
    console.log("5. Salir");
    console.log("6. Exportar Reporte");
    console.log("=================================");

    const opcion = await rl.question("Elige una opción (1-6): ");

    switch (opcion.trim()) {
      case "1":
        console.log("\n[Acción] -> Registrar nueva transacción");
        const nuevaTransaccion = await hacerTransaccion();
        baseDatos.push(nuevaTransaccion);
        await guardarDatos(baseDatos);
        console.log("✅ Transacción registrada con éxito:");
        console.table([nuevaTransaccion]);
        break;

      case "2":
        console.log("\n[Acción] -> Ver Historial y Saldo");
        const saldo = verHistorialySaldo(baseDatos);
        console.log("---------------------------------");
        console.log("💰 Tu saldo neto actual es: $" + saldo);
        console.log("---------------------------------");
        if (typeof saldo === "number") {
          console.table(baseDatos);
        }
        break;

      case "3":
        console.log("\n[Acción] -> Editar Transacción");
        console.table(baseDatos);
        await editarTransaccion(baseDatos);
        break;

      case "4":
        console.log("\n[Acción] -> Eliminar Transacción");
        console.table(baseDatos);
        baseDatos = await eliminarTransaccion(baseDatos);
       
        break;

      case "5":
        console.log("\n👋 Gracias por usar el programa. ¡Cerrando billetera de forma segura!");
        continuar = false;
        break;

      case "6":
        console.log("\n[Acción] -> Exportar reporte mensual");
        await exportarReporte(baseDatos)
        break;


      default:
        console.log("\n🚨 Opción inválida. Por favor, elige un número del 1 al 5.");
    }
  }
  rl.close();
}

iniciarMenu();