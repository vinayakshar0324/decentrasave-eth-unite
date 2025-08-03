import { Request, Response } from 'express';
import axios from 'axios';
import { MONAD_RPC } from '../config';

export async function withdraw(req: Request, res: Response) {
  try {
    const { userId, amount, token } = req.body;
    const payload = {
      jsonrpc: '2.0',
      method: 'monad_withdraw',
      params: { userId, amount, token }
    };
    const rpcRes = await axios.post(MONAD_RPC, payload);
    res.json({ jobId: rpcRes.data.result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred during the withdrawal process.' });
  }
}
