import axios from 'axios';

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL;

export const deposit = (amount: number, token: string, walletAddress: string) =>
  axios.post(`${BACKEND}/api/deposit`, { amount, token, walletAddress });

export const withdraw = (amount: number, token: string, walletAddress: string) =>
  axios.post(`${BACKEND}/api/withdraw`, { amount, token, walletAddress });

export const fetchBalance = (address: string) =>
  axios.get(`${BACKEND}/api/balance`, { params: { address } });
