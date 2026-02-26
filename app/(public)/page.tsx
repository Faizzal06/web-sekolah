import Link from 'next/link';
import Image from 'next/image';
import CardBlog from '@/components/UI/CardBlog';
import CardAchievement from '@/components/UI/CardAchievement';

// Helper function to fetch data
async function fetchData(endpoint: string) {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/${endpoint}`, {
            cache: 'no-store',
        });
        if (!res.ok) return null;
        const data = await res.json();
        return data.data;
    } catch {
        return null;
    }
}

export default async function HomePage() {
    // Fetch data in parallel
    const [blogs, achievements] = await Promise.all([
        fetchData('blog?limit=3'),
        fetchData('achievements?featured=true&limit=4'),
    ]);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Selamat Datang di
                            <span className="block text-green-200">MTs Nusa</span>
                        </h1>
                        <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto mb-8">
                            Membentuk generasi berkarakter, berilmu, dan berprestasi dengan nilai-nilai Islam sebagai landasan pendidikan.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/about"
                                className="inline-flex items-center justify-center px-6 py-3 bg-white text-green-700 font-semibold rounded-lg hover:bg-green-50 transition-colors"
                            >
                                Tentang Kami
                            </Link>
                            <Link
                                href="/blog"
                                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                            >
                                Berita Terbaru
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white py-12 -mt-8 relative z-10">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white rounded-2xl shadow-xl p-8">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-green-600">500+</div>
                            <div className="text-gray-600 mt-1">Siswa Aktif</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-green-600">50+</div>
                            <div className="text-gray-600 mt-1">Guru & Staff</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-green-600">20+</div>
                            <div className="text-gray-600 mt-1">Ekstrakurikuler</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-green-600">100+</div>
                            <div className="text-gray-600 mt-1">Prestasi</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 md:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                                Pendidikan Berkualitas dengan Nilai Islami
                            </h2>
                            <p className="text-gray-600 mb-6">
                                MTs Nusa berkomitmen untuk memberikan pendidikan yang berkualitas dengan
                                mengutamakan pembentukan karakter Islami. Kami memadukan kurikulum nasional
                                dengan pendidikan agama yang komprehensif.
                            </p>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start space-x-3">
                                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Kurikulum terpadu dan komprehensif</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Tenaga pengajar profesional dan berkualitas</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Fasilitas lengkap dan modern</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Beragam kegiatan ekstrakurikuler</span>
                                </li>
                            </ul>
                            <Link
                                href="/about"
                                className="inline-flex items-center mt-6 text-green-600 font-semibold hover:text-green-700"
                            >
                                Pelajari Lebih Lanjut
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                        <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl bg-green-100">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-white text-4xl font-bold">M</span>
                                    </div>
                                    <p className="text-green-800 font-semibold">MTs Nusa</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest News Section */}
            {blogs && blogs.length > 0 && (
                <section className="py-16 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-800">Berita Terbaru</h2>
                            <Link
                                href="/blog"
                                className="text-green-600 font-semibold hover:text-green-700 flex items-center"
                            >
                                Lihat Semua
                                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {blogs.map((blog: any) => (
                                <CardBlog
                                    key={blog._id}
                                    title={blog.title}
                                    slug={blog.slug}
                                    excerpt={blog.excerpt}
                                    coverImage={blog.coverImage}
                                    category={blog.category}
                                    publishedAt={blog.publishedAt}
                                    author={blog.author}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Achievements Section */}
            {achievements && achievements.length > 0 && (
                <section className="py-16 md:py-24 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-800">Prestasi Terbaru</h2>
                            <Link
                                href="/achievements"
                                className="text-green-600 font-semibold hover:text-green-700 flex items-center"
                            >
                                Lihat Semua
                                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {achievements.map((achievement: any) => (
                                <CardAchievement
                                    key={achievement._id}
                                    title={achievement.title}
                                    description={achievement.description}
                                    studentName={achievement.studentName}
                                    studentClass={achievement.studentClass}
                                    level={achievement.level}
                                    category={achievement.category}
                                    date={achievement.date}
                                    photo={achievement.photo}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-green-700">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Tertarik Bergabung dengan MTs Nusa?
                    </h2>
                    <p className="text-green-100 text-lg mb-8">
                        Daftarkan putra/putri Anda sekarang dan berikan pendidikan terbaik untuk masa depan mereka.
                    </p>
                    <Link
                        href="/about"
                        className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-700 font-semibold rounded-lg hover:bg-green-50 transition-colors"
                    >
                        Hubungi Kami
                    </Link>
                </div>
            </section>
        </div>
    );
}
