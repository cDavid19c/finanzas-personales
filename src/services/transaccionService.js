// src/services/transaccionService.js
import { TransaccionRepository } from '../repositories/transaccionRepository.js';

export class TransaccionService {
  // ============================================
  // CONSTRUCTOR: Se ejecuta UNA VEZ al hacer new TransaccionService()
  // ============================================
  constructor(repo) {
    // Creamos UNA instancia del Repository (la "despensa")
    // this.repo = la llave para acceder a esa despensa desde cualquier método
    this.repo = repo;
  }

  // ============================================
  // READ: Obtener todas las transacciones de un usuario
  // ============================================
  async getAll(usuarioId) {
    // Delegamos 100% al repository - el service no sabe SQL
    return this.repo.findAllByUsuario(usuarioId);
  }

  // ============================================
  // READ: Calcular balance (ingresos - gastos)
  // ============================================
  async getBalance(usuarioId) {
    return this.repo.getBalance(usuarioId);
  }

  // ============================================
  // CREATE: Registrar nueva transacción
  // ============================================
  async create(data, usuarioId) {
    // 1. VALIDAR reglas de negocio ANTES de tocar BD
    this.validarDatos(data);

    // 2. CONVERTIR fecha dd/mm/yyyy → YYYY-MM-DD para PostgreSQL
    const dataConFechaISO = { ...data, fecha: this.convertirFechaISO(data.fecha) };

    // 3. DELEGAR al repository (él sabe SQL)
    const resultado = await this.repo.create(dataConFechaISO, usuarioId);

    // 4. RETORNAR lo que devuelve el repo (el objeto creado con su ID)
    return resultado;
  }

  // ============================================
  // UPDATE: Modificar transacción existente
  // ============================================
  async update(id, data, usuarioId) {
    // 1. Validar SOLO los campos que vienen (parciales)
    this.validarDatosParciales(data);

    // 2. CONVERTIR fecha si viene en el payload
    const dataConFechaISO = data.fecha ? { ...data, fecha: this.convertirFechaISO(data.fecha) } : data;

    // 3. Delegar al repo
    const resultado = await this.repo.update(id, dataConFechaISO, usuarioId);

    // 4. Si repo retorna null = no existe → ERROR de negocio
    if (!resultado) {
      throw new Error('Transacción no encontrada');
    }

    return resultado;
  }

  // ============================================
  // DELETE: Eliminar transacción
  // ============================================
  async delete(id, usuarioId) {
    const resultado = await this.repo.delete(id, usuarioId);

    if (!resultado) {
      throw new Error('Transacción no encontrada');
    }

    // Podrías retornar true, o el objeto borrado, o nada
    return resultado;
  }

  // ============================================
  // VALIDACIONES PRIVADAS (solo las usa ESTE service)
  // ============================================

  // Validación COMPLETA (para CREATE - todo obligatorio)
  validarDatos({ tipo, monto, descripcion, fecha }) {
    // Tipo
    if (!tipo || !['ingreso', 'gasto'].includes(tipo)) {
      throw new Error('Tipo debe ser "ingreso" o "gasto"');
    }

    // Monto: número, positivo, no NaN
    const montoNum = Number(monto);
    if (isNaN(montoNum) || montoNum <= 0) {
      throw new Error('Monto debe ser número positivo');
    }

    // Descripción: string no vacío
    if (!descripcion || descripcion.trim() === '') {
      throw new Error('Descripción requerida');
    }

    // Fecha: formato dd/mm/yyyy y fecha real
    if (!this.esFechaValida(fecha)) {
      throw new Error('Fecha inválida (formato dd/mm/yyyy)');
    }
  }

  // Validación PARCIAL (para UPDATE - solo lo que viene)
  validarDatosParciales(data) {
    if (data.tipo !== undefined && !['ingreso', 'gasto'].includes(data.tipo)) {
      throw new Error('Tipo debe ser "ingreso" o "gasto"');
    }

    if (data.monto !== undefined) {
      const m = Number(data.monto);
      if (isNaN(m) || m <= 0) throw new Error('Monto debe ser número positivo');
    }

    if (data.descripcion !== undefined && !data.descripcion?.trim()) {
      throw new Error('Descripción no puede estar vacía');
    }

    if (data.fecha !== undefined && !this.esFechaValida(data.fecha)) {
      throw new Error('Fecha inválida');
    }
  }

  // Utilidad PURA: solo valida formato, sin side effects
  // La usa Service, la usará Middleware, la usará Test
  esFechaValida(fecha) {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!regex.test(fecha)) return false;

    const [dia, mes, anio] = fecha.split('/').map(Number);
    const fechaObj = new Date(anio, mes - 1, dia);

    return (
      fechaObj.getFullYear() === anio &&
      fechaObj.getMonth() === mes - 1 &&
      fechaObj.getDate() === dia
    );
  }

  // Convierte fecha dd/mm/yyyy → YYYY-MM-DD para PostgreSQL
  convertirFechaISO(fecha) {
    const [dia, mes, anio] = fecha.split('/');
    return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
  }
}