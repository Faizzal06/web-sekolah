import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getExtracurricular(slug: string) {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/extracurriculars/${slug}`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = await res.json();
        return data.data;
    } catch {
        return null;
    }
}

interface ExtracurricularDetailPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ExtracurricularDetailPage({ params }: ExtracurricularDetailPageProps) {
    const { slug } = await params;
    const ekskul = await getExtracurricular(slug);

    if (!ekskul) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section - Gradient Background */}
            <div className="relative bg-gradient-to-br from-green-900 via-emerald-800 to-green-700 pt-32 pb-48 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Background Decorations */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                </div>

                <div className="relative max-w-7xl mx-auto">
                    {/* Breadcrumbs / Back Link */}
                    <Link
                        href="/extracurriculars"
                        className="inline-flex items-center text-emerald-100 hover:text-white mb-8 transition-colors group"
                    >
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mr-3 group-hover:bg-white/20 transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </div>
                        <span className="font-medium">Kembali ke Daftar Ekstrakurikuler</span>
                    </Link>

                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-emerald-900/30 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-emerald-500/20">
                            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-sm font-medium text-emerald-100">Ekstrakurikuler Unggulan</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            {ekskul.name}
                        </h1>
                        {ekskul.description && (
                            <p className="text-xl text-emerald-100/90 leading-relaxed max-w-2xl">
                                {ekskul.description}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content - Overlapping Card */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Featured Image */}
                        {ekskul.photo && (
                            <div className="relative h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                                <Image
                                    src={ekskul.photo}
                                    alt={ekskul.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    priority
                                />
                            </div>
                        )}

                        {/* About Section */}
                        {ekskul.longDescription && (
                            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1 h-8 bg-emerald-600 rounded-full" />
                                    <h2 className="text-2xl font-bold text-gray-900">Tentang Kegiatan</h2>
                                </div>
                                <div
                                    className="prose prose-lg prose-emerald max-w-none text-gray-600"
                                    dangerouslySetInnerHTML={{ __html: ekskul.longDescription }}
                                />
                            </div>
                        )}

                        {/* Prerequisites */}
                        {ekskul.requirements && ekskul.requirements.length > 0 && (
                            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1 h-8 bg-emerald-600 rounded-full" />
                                    <h2 className="text-2xl font-bold text-gray-900">Persyaratan Anggota</h2>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {ekskul.requirements.map((req: string, index: number) => (
                                        <div key={index} className="flex items-center gap-3 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-gray-700 font-medium">{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Achievements */}
                        {ekskul.achievements && ekskul.achievements.length > 0 && (
                            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1 h-8 bg-amber-500 rounded-full" />
                                    <h2 className="text-2xl font-bold text-gray-900">Prestasi Terbaru</h2>
                                </div>
                                <div className="space-y-4">
                                    {ekskul.achievements.map((achievement: string, index: number) => (
                                        <div key={index} className="flex items-start gap-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100 transition-colors hover:bg-amber-50">
                                            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                                                <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">Pencapaian Gemilang</h3>
                                                <p className="text-gray-600">{achievement}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Sidebar Info */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-xl border border-emerald-100 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
                                Informasi Kegiatan
                            </h3>

                            <div className="space-y-6">
                                {/* Coach */}
                                {ekskul.coach && (
                                    <div className="group">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                                                <svg className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium mb-1">Pembina</p>
                                                <p className="text-gray-900 font-bold">{ekskul.coach}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Schedule */}
                                {ekskul.schedule && (
                                    <div className="group">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-600 transition-colors duration-300">
                                                <svg className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium mb-1">Jadwal Latihan</p>
                                                <p className="text-gray-900 font-bold">{ekskul.schedule}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Location */}
                                {ekskul.location && (
                                    <div className="group">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-600 transition-colors duration-300">
                                                <svg className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium mb-1">Lokasi</p>
                                                <p className="text-gray-900 font-bold">{ekskul.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <hr className="my-6 border-gray-100" />

                            <div className="text-center">
                                <Link
                                    href="/contact"
                                    className="block w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    Daftar Sekarang
                                </Link>
                                <p className="text-xs text-gray-500 mt-3">
                                    Hubungi kami untuk informasi lebih lanjut
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
