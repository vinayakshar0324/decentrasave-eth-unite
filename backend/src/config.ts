import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 4000;
export const MONGODB_URI = process.env.MONGODB_URI!;
export const ONEINCH = process.env['1INCH_API_URL']!;
export const STARKNET_RPC = process.env.STARKNET_RPC_URL!;
export const MONAD_RPC = process.env.MONAD_RPC_URL!;
export const USDC_CONTRACT_ADDRESS = process.env.USDC_CONTRACT_ADDRESS!;
