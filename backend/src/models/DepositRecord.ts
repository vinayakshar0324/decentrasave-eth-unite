import { Schema, model } from 'mongoose';

interface IDeposit {
  userId: string;
  amount: number;
  token: string;
  txHash: string;
  timestamp: Date;
}

const depositSchema = new Schema<IDeposit>({
  userId: String,
  amount: Number,
  token: String,
  txHash: String,
  timestamp: { type: Date, default: Date.now }
});

export default model<IDeposit>('Deposit', depositSchema);
