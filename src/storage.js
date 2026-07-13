import { readFile, writeFile } from "fs/promises";
import "dotenv/config"
const RUTA_ARCHIVO = process.env.DATA_FILE

async function guardarDatos(datos) {
  const informacion = JSON.stringify(datos, null, 2);
  await writeFile(RUTA_ARCHIVO, informacion);
}

async function cargarDatos() {
  try {
    // Intentamos leer el archivo asíncronamente
    const informacion = await readFile(RUTA_ARCHIVO, "utf8");

    if (informacion.trim() === "") {
      return [];
    }

    return JSON.parse(informacion);
  } catch (error) {
    // Si el error es 'ENOENT' significa que el archivo físico no existe
    if (error.code === "ENOENT") {
      console.log("📂 El archivo data.json no existe. Creando uno nuevo...");
      await guardarDatos([]); // Creamos el archivo con un array vacío
      return [];
    }

    // Si ocurre otro error, lo propagamos
    throw error;
  }
}
async function guardarReporte(nombreArchivo, contenidoTexto){
    await writeFile(nombreArchivo, contenidoTexto, "utf8")
}

export { guardarDatos, cargarDatos, guardarReporte };