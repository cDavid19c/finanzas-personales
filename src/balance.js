

export function verHistorialySaldo(baseDatos) {
  if (baseDatos.length === 0) {
    return "No hay transacciones registradas.";
  } else {
    const saldo = baseDatos.reduce((acumular, t) => {
      if (t.tipo === "ingreso") {
        return acumular + t.monto;
      }
      if (t.tipo === "gasto") {
        return acumular - t.monto;
      }
      return acumular; // Retorno por defecto para evitar NaN
    }, 0);
    return saldo;
  }
}