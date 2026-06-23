import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import morgan from 'morgan';
import taskRoute from './routes/task.route';
import authRoute from './routes/auth.route';
import { errorHandler } from './middlewares/error.middleware';
import { protect } from './middlewares/auth.middleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoute);
app.use('/api/tasks', protect, taskRoute);

// Error Handler
app.use(errorHandler);

// DB Connect & Start Server
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    connectRedis();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));