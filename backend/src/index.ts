import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { PORT, MONGODB_URI } from './config';
import depositRoutes from './routes/deposit';
import balanceRoutes from './routes/balance';
import withdrawRoutes from './routes/withdraw';
import userRoutes from './routes/users';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGODB_URI).then(() => {
  console.log('MongoDB connected');
});

app.use('/api/deposit', depositRoutes);
app.use('/api/balance', balanceRoutes);
app.use('/api/withdraw', withdrawRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

export { app };
