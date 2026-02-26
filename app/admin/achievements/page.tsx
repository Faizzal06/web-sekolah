'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getLevelLabel, getCategoryLabel } from '@/lib/utils';

interface Achievement { _id: string; title: string; level: string; category: string; featured: boolean; }

export default function AdminAchievementsPage() {
    const [items, setItems] = useState<Achievement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => { fetch_(); }, []);

    async function fetch_() {
        try {
            const res = await fetch('/api/admin/achievements?limit=50');
            if (res.ok) { const data = await res.json(); setItems(data.data || []); }
        } catch { } finally { setIsLoading(false); }
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin?')) return;
        try {
            const res = await fetch(`/api/admin/achievements/${id}`, { method: 'DELETE' });
            if (res.ok) setItems(items.filter((i) => i._id !== id));
        } catch { }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Kelola Prestasi</h1>
                <Link href="/admin/achievements/new" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">+ Tambah</Link>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" /></div>
            ) : items.length > 0 ? (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Judul</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Tingkat</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Kategori</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Featured</th>
                                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {items.map((item) => (
                                <tr key={item._id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800">{item.title}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{getLevelLabel(item.level)}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{getCategoryLabel(item.category)}</td>
                                    <td className="px-4 py-3">{item.featured ? '⭐' : '-'}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/admin/achievements/edit/${item._id}`} className="text-blue-600 hover:underline mr-3">Edit</Link>
                                        <button onClick={() => handleDelete(item._id)} className="text-red-600 hover:underline">Hapus</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-xl"><p className="text-gray-500">Belum ada data</p></div>
            )}
        </div>
    );
}
