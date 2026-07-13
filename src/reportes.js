import readline from "readline/promises"
import {stdin as input, stdout as output} from "process"
import { guardarReporte } from "./storage.js";
const rl = readline.createInterface({input, output})

export async function exportarReporte(baseDatos) {
  const mes = await rl.question("Ingrese el mes que quiere exportar: ");

  const mesFiltrado = baseDatos.filter(
    t => mes === t.fecha.split("/")[1]
  );

  if (mesFiltrado.length === 0) {
    console.log("No existen transacciones en ese mes.");
    return;
  }

  const resultado = mesFiltrado.reduce(
    (acc, t) => {
      if (t.tipo === "ingreso") {
        acc.ingresos += t.monto;
      } else if (t.tipo === "gasto") {
        acc.gastos += t.monto;
      }

      acc.total = acc.ingresos - acc.gastos;
      return acc;
    },
    {
      ingresos: 0,
      gastos: 0,
      total: 0,
    }
  );

  const reporteTexto = `
==============================
      REPORTE MENSUAL
==============================

Mes: ${mes}

Ingresos: $${resultado.ingresos}
Gastos:   $${resultado.gastos}
------------------------------
Balance:  $${resultado.total}
`;

  const nombre = `./reporte-${mes}.txt`;
  const encabezado = "id,tipo,monto,descripcion,fecha";
const lineas = mesFiltrado.map(t => Object.values(t).join(","));
const csv = [encabezado, ...lineas].join("\n");
await guardarReporte(`./reporte-${mes}.csv`, csv);
  try{

  await guardarReporte(nombre, reporteTexto);

  console.log("Reporte exportado correctamente.");
  }catch(error){
    console.log("Hubo un error")
  }
}