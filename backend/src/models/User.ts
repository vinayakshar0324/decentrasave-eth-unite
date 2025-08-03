import { Schema, model } from 'mongoose';

interface IUser {
  auth0Id: string;
  walletAddress: string;
}

const userSchema = new Schema<IUser>({
  auth0Id: { type: String, required: true, unique: true },
  walletAddress: { type: String, required: true }
});

export default model<IUser>('User', userSchema);
