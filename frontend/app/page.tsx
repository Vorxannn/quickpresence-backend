'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

interface Siswa {
  id: number;
  nis: string;
  nama: string;
  kelas: string;
  no_hp: string;
}

export default function Home() {
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [form, setForm] = useState({ nis: '', nama: '', kelas: '', no_hp: '' });

  
  const fetchSiswa = async () => {
    const { data } = await axios.get('http://localhost:3000/siswa');
    setSiswa(data);
  };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post('http://localhost:3000/siswa', form);
    setForm({ nis: '', nama: '', kelas: '', no_hp: '' });
    fetchSiswa();
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">QuickPresence SMK</h1>

      
      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input
          className="border px-2 py-1 w-full"
          placeholder="NIS"
          value={form.nis}
          onChange={(e) => setForm({ ...form, nis: e.target.value })}
          required
        />
        <input
          className="border px-2 py-1 w-full"
          placeholder="Nama"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          required
        />
        <input
          className="border px-2 py-1 w-full"
          placeholder="Kelas"
          value={form.kelas}
          onChange={(e) => setForm({ ...form, kelas: e.target.value })}
          required
        />
        <input
          className="border px-2 py-1 w-full"
          placeholder="No HP"
          value={form.no_hp}
          onChange={(e) => setForm({ ...form, no_hp: e.target.value })}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-1 rounded"
        >
          Tambah
        </button>
      </form>

      
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2">NIS</th>
            <th className="border px-2">Nama</th>
            <th className="border px-2">Kelas</th>
            <th className="border px-2">No HP</th>
          </tr>
        </thead>
        <tbody>
          {siswa.map((s) => (
            <tr key={s.id}>
              <td className="border px-2">{s.nis}</td>
              <td className="border px-2">{s.nama}</td>
              <td className="border px-2">{s.kelas}</td>
              <td className="border px-2">{s.no_hp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}