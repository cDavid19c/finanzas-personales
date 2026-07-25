import "dotenv/config"
import pool from './pool.js'

try {
  const resultado = await pool.query(
    `INSERT INTO usuarios (email, password_hash, nombre)
     VALUES ($1, $2, $3)
     RETURNING id, email, nombre`,
    ['demo@test.com', 'hash_temporal_demo', 'Usuario Demo']
  )
  console.log("✅ Usuario creado:", resultado.rows[0])
} catch (error) {
  console.error("❌ Error al crear usuario:", error.message)
} finally {
  await pool.end()
}