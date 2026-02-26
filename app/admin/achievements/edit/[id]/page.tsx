'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditAchievementPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', studentName: '', studentClass: '', level: 'school', category: 'academic', date: '', featured: false,
    });

    useEffect(() => {
        async function fetch_() {
            try {
                const res = await fetch(`/api/admin/achievements/${id}`);
                if (res.ok) { const data = await res.json(); setFormData(data.data); }
            } catch { } finally { setIsLoading(false); }
        }
        fetch_();
    }, [id]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSaving(true);
        try {
            const res = await fetch(`/api/admin/achievements/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (res.ok) router.push('/admin/achievements');
        } catch { } finally { setIsSaving(false); }
    }

    if (isLoading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" /></div>;

    return (
        <div>
            <div className="flex items-center space-x-4 mb-6">
                <Link href="/admin/achievements" className="text-gray-500 hover:text-gray-700">← Kembali</Link>
                <h1 className="text-2xl font-bold text-gray-800">Edit Prestasi</h1>
            </div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Judul Prestasi *</label>
                    <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" required />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Siswa</label>
                        <input type="text" value={formData.studentName || ''} onChange={(e) => setFormData({ ...formData, studentName: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                        <input type="text" value={formData.studentClass || ''} onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tingkat</label>
                        <select value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black">
                            <option value="school">Sekolah</option>
                            <option value="district">Kecamatan</option>
                            <option value="city">Kota/Kabupaten</option>
                            <option value="province">Provinsi</option>
                            <option value="national">Nasional</option>
                            <option value="international">Internasional</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                        <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black">
                            <option value="academic">Akademik</option>
                            <option value="sport">Olahraga</option>
                            <option value="art">Seni</option>
                            <option value="religion">Keagamaan</option>
                            <option value="other">Lainnya</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                    <textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black" rows={3} />
                </div>
                <div className="flex items-center space-x-2">
                    <input type="checkbox" id="featured" checked={formData.featured} onChange={(e) => setFormData({ ...formData, featured: e.target.checked })} className="w-4 h-4 text-green-600 rounded" />
                    <label htmlFor="featured" className="text-sm text-gray-700">Tampilkan di homepage</label>
                </div>
                <div className="flex space-x-3">
                    <button type="submit" disabled={isSaving} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">{isSaving ? 'Menyimpan...' : 'Update'}</button>
                    <Link href="/admin/achievements" className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Batal</Link>
                </div>
            </form>
        </div>
    );
}
