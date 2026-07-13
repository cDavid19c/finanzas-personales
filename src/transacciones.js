import readline from "readline/promises"
import {stdin as input, stdout as output} from "process"
import { guardarDatos } from "./storage.js";

const rl = readline.createInterface({input, output})



export async function hacerTransaccion() {
  const id = Date.now().toString();
  let descripcion
  let monto
  let tipo
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;

let fecha;

while (true) {
    fecha = await rl.question("Ingrese una fecha (dd/mm/yyyy): ");

    // Verifica el formato
    if (!regex.test(fecha)) {
        console.log("❌ Fecha inválida. Use el formato dd/mm/yyyy.");
        continue;
    }

    // Verifica que la fecha exista
    const [dia, mes, anio] = fecha.split("/").map(Number);

    const fechaObj = new Date(anio, mes - 1, dia);

    const esValida =
        fechaObj.getFullYear() === anio &&
        fechaObj.getMonth() === mes - 1 &&
        fechaObj.getDate() === dia;

    if (!esValida) {
        console.log("❌ Esa fecha no existe.");
        continue;
    }

    break; // Sale del bucle si todo está correcto
}

console.log("Fecha ingresada:", fecha);
  do{
  descripcion = await rl.question("Ingrese una descripción: ");
  if(descripcion.trim() === ""){
    console.log("Por favor ingrese una descripcion valida")
  }
  }while(descripcion.trim()==="");
  do{
   monto = await rl.question("Ingrese el monto: ");
  monto = parseFloat(monto)
  if(monto < 1||isNaN(monto)){
    console.log("Valor no valido")
  }
}while(monto < 1||isNaN(monto));
  do{
  tipo = await rl.question("Ingrese el tipo de transacción (ingreso/gasto): ");
    if(tipo!=="ingreso"&&tipo!=="gasto"){
    console.log("Por favor ingrese un tipo valido")
    }
  }while(tipo!=="ingreso"&&tipo!=="gasto");
  return {
    id,
    fecha,
    descripcion,
    monto,
    tipo: tipo.trim().toLowerCase() // Asegura que se guarde en minúsculas y sin espacios
  };
}



export async function editarTransaccion(baseDatos) {
  const idBuscado = await rl.question("Ingrese el ID de la transacción a editar: ");
  const transaccion = baseDatos.find(t => t.id === idBuscado);

  if (!transaccion) {
    console.log("🚨 ERROR: No existe esa transacción.");
    return;
  }

  const nuevaDescripcion = await rl.question(`Nueva descripción (${transaccion.descripcion}): `);
  const nuevoMonto = await rl.question(`Nuevo monto (${transaccion.monto}): `);

  if (nuevaDescripcion.trim() !== "") {
    transaccion.descripcion = nuevaDescripcion.trim();
  }

  if (nuevoMonto.trim() !== "") {
    transaccion.monto = parseFloat(nuevoMonto);
  }
  try{
  // ¡La persistencia que faltaba!
  await guardarDatos(baseDatos);
  console.log("✅ Transacción editada con éxito.");
  }catch(error){
    console.log("Hubo un problema")
  }
}

export async function eliminarTransaccion(baseDatos) {
  const id = await rl.question("Seleccione el ID de la transacción a eliminar: ");
  
  // Validamos si el ID existe antes de filtrar (evitando la "eliminación fantasma")
  const existe = baseDatos.some(t => t.id === id);
  if (!existe) {
    console.log("🚨 ERROR: No se encontró ninguna transacción con ese ID.")
    return baseDatos
  }

  const nuevabaseDatos = baseDatos.filter(t => t.id !== id);
  
  try {
    guardarDatos(nuevabaseDatos);
    console.log("✅ Transacción eliminada con éxito.")
    return nuevabaseDatos
  } catch (error) {
    console.log("🚨 ERROR: No se pudo guardar la eliminación en el disco.");
    return baseDatos
  }
}

