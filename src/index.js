import 'dotenv/config' 
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import PG from 'pg';
import transaccionesRoutes from './routes/transacciones.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: 'http://localhost:5173' }));

app.use('/transacciones', transaccionesRoutes);
app.use(errorHandler);

app.listen(3000, () => console.log('🚀 Servidor en puerto 3000'));