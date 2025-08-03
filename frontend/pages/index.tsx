import Link from 'next/link';
import DepositForm from '../components/DepositForm';
import WithdrawButton from '../components/WithdrawnButton';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">DecentraSave</h1>
      <div className="w-full max-w-md space-y-4">
        <DepositForm />
        <WithdrawButton />
        <Link href="/dashboard" legacyBehavior>
          <a className="block text-center text-blue-600 hover:underline">
            Go to Dashboard
          </a>
        </Link>
      </div>
    </div>
  );
}
