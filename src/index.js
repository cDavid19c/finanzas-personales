// src/index.js

// Estructura semántica de una transacción (Modelo mental):
// {
//   id: string (UUID o timestamp para unicidad),
//   description: string,
//   amount: number (positivo para ingresos, negativo para egresos),
//   type: 'income' | 'expense',
//   date: string (ISO 8601 YYYY-MM-DD)
// }

const transactionsDatabase = [];

/**
 * Añade una nueva transacción a la base de datos local.
 * @param {Object} transaction - Objeto de transacción a insertar.
 */
function addTransaction(transaction) {
  // TODO: Implementar validación de datos en el futuro
  transactionsDatabase.push(transaction);
}

// Transacción de prueba inicial para verificar el modelo
const testTransaction = {
  id: "tx-" + Date.now(),
  description: "Pago de suscripción de internet",
  amount: 45.50,
  type: "expense",
  date: new Date().toISOString().split('T') // Formato YYYY-MM-DD
};

addTransaction(testTransaction);
console.log("Base de datos de transacciones inicializada:", transactionsDatabase);