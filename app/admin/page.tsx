'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { DashboardStats } from '@/types';

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await fetch('/api/admin/stats');
                if (res.ok) {
                    const data = await res.json();
                    setStats(data.data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Blog', value: stats?.totalBlogs || 0, published: stats?.publishedBlogs || 0, href: '/admin/blog', color: 'blue' },
        { label: 'Total Guru', value: stats?.totalTeachers || 0, active: stats?.activeTeachers || 0, href: '/admin/teachers', color: 'green' },
        { label: 'Total Galeri', value: stats?.totalGallery || 0, href: '/admin/gallery', color: 'purple' },
        { label: 'Total Ekskul', value: stats?.totalExtracurriculars || 0, href: '/admin/extracurriculars', color: 'orange' },
        { label: 'Total Prestasi', value: stats?.totalAchievements || 0, featured: stats?.featuredAchievements || 0, href: '/admin/achievements', color: 'yellow' },
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-8">Dashboard</h1>

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {statCards.map((card) => (
                        <Link
                            key={card.label}
                            href={card.href}
                            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-gray-500 text-sm font-medium">{card.label}</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{card.value}</p>
                            {'published' in card && (
                                <p className="text-sm text-gray-500 mt-1">{card.published} dipublish</p>
                            )}
                            {'active' in card && (
                                <p className="text-sm text-gray-500 mt-1">{card.active} aktif</p>
                            )}
                            {'featured' in card && (
                                <p className="text-sm text-gray-500 mt-1">{card.featured} unggulan</p>
                            )}
                        </Link>
                    ))}
                </div>
            )}

            <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Aksi Cepat</h2>
                    <div className="space-y-2">
                        <Link href="/admin/blog/new" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <span className="text-gray-700">Tambah Blog Baru</span>
                        </Link>
                        <Link href="/admin/teachers" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <span className="text-gray-700">Tambah Guru Baru</span>
                        </Link>
                        <Link href="/admin/gallery" className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <span className="text-gray-700">Upload Galeri</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
