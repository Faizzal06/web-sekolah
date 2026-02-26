'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewTeacherPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '', nip: '', position: '', subject: '', bio: '', education: '', email: '', phone: '', isActive: true,
    });

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch('/api/admin/teachers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (res.ok) router.push('/admin/teachers');
        } catch (error) {
            console.error('Failed:', error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            <div className="flex items-center space-x-4 mb-6">
                <Link href="/admin/teachers" className="text-gray-500 hover:text-gray-700">← Kembali</Link>
                <h1 className="text-2xl font-bold text-gray-800">Tambah Guru Baru</h1>
            </div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">NIP</label>
                        <input type="text" value={formData.nip} onChange={(e) => setFormData({ ...formData, nip: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan *</label>
                        <input type="text" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mata Pelajaran</label>
                        <input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pendidikan</label>
                        <input type="text" value={formData.education} onChange={(e) => setFormData({ ...formData, education: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" rows={3} />
                </div>
                <div className="flex space-x-3">
                    <button type="submit" disabled={isLoading} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">
                        {isLoading ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <Link href="/admin/teachers" className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Batal</Link>
                </div>
            </form>
        </div>
    );
}
