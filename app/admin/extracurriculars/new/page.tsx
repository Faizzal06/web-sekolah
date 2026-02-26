'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewExtracurricularPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '', description: '', coach: '', schedule: '', location: '', isActive: true,
    });

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch('/api/admin/extracurriculars', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (res.ok) router.push('/admin/extracurriculars');
        } catch { } finally { setIsLoading(false); }
    }

    return (
        <div>
            <div className="flex items-center space-x-4 mb-6">
                <Link href="/admin/extracurriculars" className="text-gray-500 hover:text-gray-700">← Kembali</Link>
                <h1 className="text-2xl font-bold text-gray-800">Tambah Ekstrakurikuler</h1>
            </div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pembina</label>
                        <input type="text" value={formData.coach} onChange={(e) => setFormData({ ...formData, coach: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Jadwal</label>
                        <input type="text" value={formData.schedule} onChange={(e) => setFormData({ ...formData, schedule: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" placeholder="Senin, 14:00 - 16:00" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" rows={4} />
                </div>
                <div className="flex space-x-3">
                    <button type="submit" disabled={isLoading} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">{isLoading ? 'Menyimpan...' : 'Simpan'}</button>
                    <Link href="/admin/extracurriculars" className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Batal</Link>
                </div>
            </form>
        </div>
    );
}
