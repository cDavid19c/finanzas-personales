export function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message);
console.error('❌ ERROR COMPLETO:', err);  // ← añade esta línea
console.error('❌ Error:', err.message);
  // Errores de validación conocidos
  if (err.message.includes('Tipo debe ser') ||
      err.message.includes('Monto debe ser') ||
      err.message.includes('Descripción') ||
      err.message.includes('Fecha inválida')) {
    return res.status(400).json({ error: err.message });
  }

  if (err.message === 'Transacción no encontrada') {
    return res.status(404).json({ error: err.message });
  }

  // Fallback
  res.status(500).json({ error: 'Error interno del servidor' });
}