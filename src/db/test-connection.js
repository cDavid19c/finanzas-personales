import "dotenv/config"
import pool from './pool.js'

try {
  const resultado = await pool.query("SELECT NOW()")
  console.log("✅ Conexión exitosa a PostgreSQL:", resultado.rows[0].now)
} catch (error) {
  console.error("❌ Error de conexión:", error.message)
} finally {
  await pool.end()
}