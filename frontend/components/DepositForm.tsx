import { useState } from 'react';
import { deposit } from '../utils/api';

export default function DepositForm() {
  const [amount, setAmount] = useState(0);
  const [token, setToken] = useState<'USDC'|'DAI'|'USDT'>('USDC');
  const [walletAddress, setWalletAddress] = useState('');

  const handle = async () => {
    try {
      await deposit(amount, token, walletAddress);
      alert('Deposit submitted');
    } catch (error) {
      console.error(error);
      alert('Error submitting deposit');
    }
  };

  return (
    <div className="p-4 border rounded">
      <h3 className="font-medium mb-2">Deposit</h3>
      <input
        type="text"
        value={walletAddress}
        onChange={e => setWalletAddress(e.target.value)}
        className="w-full p-2 border rounded mb-2"
        placeholder="Wallet Address"
      />
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(+e.target.value)}
        className="w-full p-2 border rounded mb-2"
        placeholder="Amount"
      />
      <select
        value={token}
        onChange={e => setToken(e.target.value as 'USDC'|'DAI'|'USDT')}
        className="w-full p-2 border rounded mb-4"
      >
        <option>USDC</option><option>USDT</option><option>DAI</option>
      </select>
      <button onClick={handle} className="w-full py-2 bg-blue-600 text-white rounded">
        Deposit
      </button>
    </div>
  );
}
