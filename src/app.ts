import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import articleRoutes from './routes/articleRoutes';
import userRoutes from './routes/userRoutes';
import interactionRoutes from './routes/interactionRoutes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/articles', articleRoutes);
app.use('/users', userRoutes);
app.use('/interactions', interactionRoutes);

app.use(errorHandler);

export default app;