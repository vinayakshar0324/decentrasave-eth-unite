import { useEffect, useState } from 'react';
import YieldChart from '../components/YieldChart';
import { fetchBalance } from '../utils/api';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!address) return;
    const poll = setInterval(async () => {
      const res = await fetchBalance(address);
      setData(res.data);
    }, 15000);
    return () => clearInterval(poll);
  }, [address]);

  if (!data) return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Yield Dashboard</h2>
      <input
        type="text"
        value={address}
        onChange={e => setAddress(e.target.value)}
        className="w-full p-2 border rounded mb-2"
        placeholder="Enter Wallet Address to view Dashboard"
      />
      <p>Loading...</p>
    </div>
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Yield Dashboard</h2>
      <input
        type="text"
        value={address}
        onChange={e => setAddress(e.target.value)}
        className="w-full p-2 border rounded mb-2"
        placeholder="Enter Wallet Address to view Dashboard"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 border rounded">Total Balance: {data.balance}</div>
        <div className="p-4 border rounded">Accrued Interest: {data.interest}</div>
        <div className="p-4 border rounded">Projected APY: {data.apy}%</div>
      </div>
      <YieldChart data={data.history} />
    </div>
  );
}
