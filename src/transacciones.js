import readline from "readline/promises"
import {stdin as input, stdout as output} from "process"
import { guardarDatos } from "./storage.js";

const rl = readline.createInterface({input, output})



export function validarTransaccion( descripcion, monto, tipo, fecha){
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
       // Verifica el formato
    if (!regex.test(fecha)) {
        console.log("❌ Fecha inválida. Use el formato dd/mm/yyyy.");
        return false;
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
        return false
    }

      if(descripcion.trim() === ""){
    console.log("Por favor ingrese una descripcion valida")
    return false
      }
       monto = parseFloat(monto)
  if(monto < 1||isNaN(monto)){
    console.log("Valor no valido")
    return false
  }
  if(tipo!=="ingreso"&&tipo!=="gasto"){
    console.log("Por favor ingrese un tipo valido")
    return false
    }

    return true;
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

