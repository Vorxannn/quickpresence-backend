'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import axios from 'axios';

export default function ScanPage() {
  const searchParams = useSearchParams();
  const nis = searchParams.get('nis');

  useEffect(() => {
    if (nis) {
      axios.post('http://localhost:3000/absen', { nis })
        .then(() => alert(`Absen NIS ${nis} sukses!`))
        .catch(() => alert('Gagal absen'));
    }
  }, [nis]);

  return (
    <main className="p-6 text-center">
      <h1 className="text-2xl font-bold">Scan QR Selesai</h1>
      <p>Menyimpan absen untuk NIS: <b>{nis}</b></p>
    </main>
  );
}