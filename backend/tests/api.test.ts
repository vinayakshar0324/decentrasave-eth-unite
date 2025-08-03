import request from 'supertest';
import { app } from '../src/index';
import mongoose from 'mongoose';

// Mock axios for 1inch API calls
jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({ data: { tx: { transaction_hash: '0xmockedTxHash' } } })),
}));

// Mock mongoose connection
jest.mock('mongoose', () => ({
  connect: jest.fn(() => Promise.resolve()),
  model: jest.fn(() => ({
    create: jest.fn(() => Promise.resolve()),
    findOneAndUpdate: jest.fn(() => Promise.resolve()),
  })),
  Schema: jest.fn(),
}));

describe('API Endpoints', () => {
  // ... (rest of your tests)
  it('POST /api/deposit', async () => {
    const res = await request(app)
      .post('/api/deposit')
      .send({ userId: 'u1', amount: 10, token: 'USDC', walletAddress: '0xmockWalletAddress' });
    expect(res.status).toBe(200);
    expect(res.body.txHash).toBeDefined();
  });

  it('GET /api/balance', async () => {
    const res = await request(app)
      .get('/api/balance')
      .query({ address: '0xABC' });
    expect(res.status).toBe(200);
    expect(res.body.balance).toBeDefined();
  });
});
