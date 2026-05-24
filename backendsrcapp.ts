import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middlewares/errorHandler';
import authRoutes from './routes/authRoutes';
import jobRoutes from './routes/jobRoutes';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/jobs', jobRoutes);
// app.use('/api/v1/candidates', candidateRoutes);
// app.use('/api/v1/applications', applicationRoutes);
// app.use('/api/v1/employers', employerRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;