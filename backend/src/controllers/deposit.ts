import { Request, Response } from 'express';
import axios from 'axios';
import DepositRecord from '../models/DepositRecord';
import { ONEINCH, STARKNET_RPC } from '../config';
import { RpcProvider, Account, ec, stark } from 'starknet';

export async function deposit(req: Request, res: Response) {
  try {
    const { userId, amount, token, walletAddress } = req.body;
    // 1. Call 1inch to get swap data
    const swapRes = await axios.get(`${ONEINCH}/swap`, {
      params: {
        fromTokenSymbol: token,
        toTokenSymbol: 'USDC',
        amount: amount * 1e6,
        fromAddress: walletAddress,
        slippage: 1
      }
    });

    // 2. Send swap TX via starknet.js
    const provider = new RpcProvider({ nodeUrl: STARKNET_RPC });
    const privateKey = stark.randomAddress();
    const publicKey = ec.starkCurve.getStarkKey(privateKey);
    const account = new Account(provider, walletAddress, privateKey);
    const tx = await account.execute(swapRes.data.tx);

    // 3. Save record
    await DepositRecord.create({
      userId, amount, token, txHash: tx.transaction_hash
    });

    res.json({ txHash: tx.transaction_hash });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred during the deposit process.' });
  }
}
