'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatDate, getCategoryLabel } from '@/lib/utils';

interface Blog {
    _id: string;
    title: string;
    slug: string;
    category: string;
    published: boolean;
    views: number;
    createdAt: string;
}

export default function AdminBlogPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchBlogs();
    }, []);

    async function fetchBlogs() {
        try {
            const res = await fetch('/api/admin/blog?limit=50');
            if (res.ok) {
                const data = await res.json();
                setBlogs(data.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch blogs:', error);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin ingin menghapus blog ini?')) return;
        try {
            const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setBlogs(blogs.filter((b) => b._id !== id));
            }
        } catch (error) {
            console.error('Failed to delete:', error);
        }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Kelola Blog</h1>
                <Link href="/admin/blog/new" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    + Tambah Blog
                </Link>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
                </div>
            ) : blogs.length > 0 ? (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium text-black-600">Judul</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Kategori</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Views</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Tanggal</th>
                                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {blogs.map((blog) => (
                                <tr key={blog._id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-gray-800 line-clamp-1">{blog.title}</p>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{getCategoryLabel(blog.category)}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 text-xs rounded-full ${blog.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {blog.published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{blog.views}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(blog.createdAt)}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/admin/blog/edit/${blog._id}`} className="text-blue-600 hover:underline mr-3">Edit</Link>
                                        <button onClick={() => handleDelete(blog._id)} className="text-red-600 hover:underline">Hapus</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-xl">
                    <p className="text-gray-500">Belum ada blog</p>
                </div>
            )}
        </div>
    );
}
