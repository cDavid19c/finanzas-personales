// src/controllers/transaccionController.js
import { TransaccionService } from '../services/transaccionService.js';

export class TransaccionController {
  constructor(service) {
    this.service = service;
  }

  async getAll(req, res, next) {
    try {
      const usuarioId = 1;
      const data = await this.service.getAll(usuarioId);
      res.json({ data });
    } catch (err) {
      next(err);
    }
  }

  async getBalance(req, res, next) {
    try {
      const usuarioId = 1;
      const saldo = await this.service.getBalance(usuarioId);
      res.json({ saldo });  // Espec dice { saldo }, no { data }
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const usuarioId = 1;
      const data = await this.service.create(req.body, usuarioId);
      res.status(201).json({ data });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const usuarioId = 1;
      const id = req.params.id;
      const data = await this.service.update(id, req.body, usuarioId);
      res.json({ data });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const usuarioId = 1;
      const id = req.params.id;
      await this.service.delete(id, usuarioId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}