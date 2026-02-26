'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Teacher {
    _id: string;
    name: string;
    nip?: string;
    position: string;
    isActive: boolean;
}

export default function AdminTeachersPage() {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTeachers();
    }, []);

    async function fetchTeachers() {
        try {
            const res = await fetch('/api/admin/teachers?limit=50');
            if (res.ok) {
                const data = await res.json();
                setTeachers(data.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch:', error);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin ingin menghapus data guru ini?')) return;
        try {
            const res = await fetch(`/api/admin/teachers/${id}`, { method: 'DELETE' });
            if (res.ok) setTeachers(teachers.filter((t) => t._id !== id));
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Kelola Guru</h1>
                <Link href="/admin/teachers/new" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    + Tambah Guru
                </Link>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
                </div>
            ) : teachers.length > 0 ? (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nama</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">NIP</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Jabatan</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {teachers.map((teacher) => (
                                <tr key={teacher._id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800">{teacher.name}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{teacher.nip || '-'}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{teacher.position}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 text-xs rounded-full ${teacher.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {teacher.isActive ? 'Aktif' : 'Nonaktif'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/admin/teachers/edit/${teacher._id}`} className="text-blue-600 hover:underline mr-3">Edit</Link>
                                        <button onClick={() => handleDelete(teacher._id)} className="text-red-600 hover:underline">Hapus</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-xl">
                    <p className="text-gray-500">Belum ada data guru</p>
                </div>
            )}
        </div>
    );
}
