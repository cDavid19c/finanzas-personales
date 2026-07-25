import pool from '../db/pool.js';

export class TransaccionRepository {
async findAllByUsuario(usuarioId) {
  try {
    const resultado = await pool.query(
          'SELECT * FROM transacciones WHERE usuario_id = $1',
      [usuarioId]
    );
    return resultado.rows;
  } catch (err) {
    console.error('🔴 REPO ERROR:', err);  // ← Ver objeto completo
    throw err;
  }
}
  async create(data, usuarioId) {
    const { tipo, monto, descripcion, fecha } = data;
    const resultado = await pool.query(
      `INSERT INTO transacciones (tipo, monto, descripcion, fecha, usuario_id)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [tipo, monto, descripcion, fecha, usuarioId]
    );
    return resultado.rows[0];
  }

  async update(id, data, usuarioId) {
    const campos = [];
    const valores = [];
    let index = 1;

    // Solo construye SQL dinámico - SIN validaciones (eso es Service)
    if (data.tipo !== undefined) {
      campos.push(`tipo = $${index}`);
      valores.push(data.tipo);
      index++;
    }
    if (data.monto !== undefined) {
      campos.push(`monto = $${index}`);
      valores.push(parseFloat(data.monto));
      index++;
    }
    if (data.descripcion !== undefined) {
      campos.push(`descripcion = $${index}`);
      valores.push(data.descripcion);
      index++;
    }
    if (data.fecha !== undefined) {
      campos.push(`fecha = $${index}`);
      valores.push(data.fecha);
      index++;
    }

    if (campos.length === 0) return null;  // Service decide qué hacer

    valores.push(id, usuarioId);
    const sql = `UPDATE transacciones SET ${campos.join(', ')} WHERE id = $${index} AND usuario_id = $${index + 1} RETURNING *`;

    const resultado = await pool.query(sql, valores);
    return resultado.rows[0] || null;
  }

  async delete(id, usuarioId) {
    const resultado = await pool.query(
      'DELETE FROM transacciones WHERE id = $1 AND usuario_id = $2 RETURNING *',
      [id, usuarioId]
    );
    return resultado.rows[0] || null;
  }

  async getBalance(usuarioId) {
    const resultado = await pool.query(
      `SELECT SUM(CASE WHEN tipo='ingreso' THEN monto ELSE -monto END) as balance
       FROM transacciones WHERE usuario_id = $1`,
      [usuarioId]
    );
    return resultado.rows[0].balance ?? 0;
  }
}