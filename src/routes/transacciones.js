import { TransaccionRepository } from '../repositories/transaccionRepository.js';
import { TransaccionService } from '../services/transaccionService.js';
import { TransaccionController } from '../controllers/transaccionController.js';
import { validarTransaccionMiddleware } from '../middleware/validacion.js';
import express from 'express';

// Instanciar cadena de dependencias (DI manual)
const repo = new TransaccionRepository();
const service = new TransaccionService(repo);
const controller = new TransaccionController(service);

const router = express.Router();

router.get('/', controller.getAll.bind(controller));
router.post('/', validarTransaccionMiddleware, controller.create.bind(controller));
router.put('/:id', controller.update.bind(controller));
router.delete('/:id', controller.delete.bind(controller));
router.get('/balance', controller.getBalance.bind(controller));

export default router;