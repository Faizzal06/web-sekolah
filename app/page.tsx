import Link from 'next/link';
import CardBlog from '@/components/UI/CardBlog';
import CardAchievement from '@/components/UI/CardAchievement';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';
import { getSettings } from '@/lib/settings';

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
  const [blogs, achievements, settings] = await Promise.all([
    fetchData('blog?limit=3'),
    fetchData('achievements?featured=true&limit=4'),
    getSettings(),
  ]);

  const siteTitle = settings.site_title || 'MTs Nusa';
  const heroTitle = settings.hero_title || 'Selamat Datang di MTs Nusa';
  const heroSubtitle = settings.hero_subtitle || 'Membentuk generasi berkarakter, berilmu, dan berprestasi dengan nilai-nilai Islam sebagai landasan pendidikan.';
  const heroImage = settings.hero_image;
  const aboutShort = settings.about_short || 'MTs Nusa berkomitmen untuk memberikan pendidikan yang berkualitas dengan mengutamakan pembentukan karakter Islami. Kami memadukan kurikulum nasional dengan pendidikan agama yang komprehensif.';
  const siteLogo = settings.site_logo;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar settings={settings} />
      <main className="flex-1">
        {/* Hero Section - Modern dengan efek parallax */}
        <section className="relative bg-gradient-to-br from-green-900 via-emerald-800 to-green-700 text-white overflow-hidden h-[95vh]">
          {/* Background dengan efek overlay modern */}
          <div className="absolute inset-0 z-0">
            {heroImage ? (
              <div className="relative w-full h-full">
                <img
                  src={heroImage}
                  alt="Hero Background"
                  className="w-full h-full object-cover object-center scale-105 animate-zoom-in"
                  style={{ animationDuration: '20s' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-800/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 to-emerald-800/40" />
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-green-700" />
            )}
            {/* Efek dekorasi */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-600/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
          </div>

          {/* Konten Hero */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="py-24 md:py-32">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-emerald-100">Pendidikan Berbasis Islam Terbaik</span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  {heroTitle}
                  <span className="block text-3xl md:text-4xl lg:text-5xl font-normal text-emerald-200 mt-2">
                    Madrasah Terpadu Berkualitas
                  </span>
                </h1>

                <p className="text-xl text-green-100 max-w-2xl mb-10 leading-relaxed">
                  {heroSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-800 font-bold rounded-xl hover:bg-green-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl group"
                  >
                    <span>Eksplor Sekolah Kami</span>
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/80 text-white font-bold rounded-xl hover:bg-white/10 hover:border-white backdrop-blur-sm transition-all duration-300"
                  >
                    Berita Terbaru
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* Stats Section - Desain Modern */}
        <section className="py-16 bg-white relative">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/20 to-white" />

          <div className="relative max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '500+', label: 'Siswa Aktif', icon: '👨‍🎓' },
                { value: '50+', label: 'Guru & Staff', icon: '👩‍🏫' },
                { value: '20+', label: 'Ekstrakurikuler', icon: '⚽' },
                { value: '100+', label: 'Prestasi', icon: '🏆' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{stat.icon}</div>
                    <div>
                      <div className="text-3xl md:text-4xl font-bold text-green-700 group-hover:text-green-800 transition-colors">
                        {stat.value}
                      </div>
                      <div className="text-gray-600 text-sm font-medium mt-1">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section - Desain Asimetris Modern */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden">
          {/* Dekorasi background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/10 rounded-full -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-300/5 rounded-full -translate-x-48 translate-y-48" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Konten teks */}
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-emerald-500/10 rounded-lg rotate-12" />
                <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-green-400/10 rounded-full" />

                <div className="relative">
                  <span className="inline-block text-emerald-600 font-semibold tracking-wider mb-4">TENTANG KAMI</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                    Membentuk <span className="text-green-700">Generasi Unggul</span> Berlandaskan Iman
                  </h2>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {aboutShort}
                  </p>

                  <div className="space-y-4 mb-10">
                    {[
                      'Kurikulum terpadu dan komprehensif',
                      'Tenaga pengajar profesional dan berkualitas',
                      'Fasilitas lengkap dan modern',
                      'Beragam kegiatan ekstrakurikuler',
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-4 group">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                          <svg className="w-5 h-5 text-emerald-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-3 text-green-700 font-bold hover:text-green-800 group"
                  >
                    <span className="relative">
                      Pelajari Lebih Lanjut
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300" />
                    </span>
                    <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Gambar/Logo */}
              <div className="relative">
                <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-500">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                      {siteLogo ? (
                        <div className="mb-8 transform group-hover:scale-110 transition-transform duration-700">
                          <div className="relative w-48 h-48">
                            <img
                              src={siteLogo}
                              alt={siteTitle}
                              className="w-full h-full object-contain drop-shadow-2xl"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center mb-8 backdrop-blur-sm">
                          <span className="text-white text-6xl font-bold">M</span>
                        </div>
                      )}
                      <h3 className="text-white text-3xl font-bold text-center mb-4">{siteTitle}</h3>
                      <p className="text-emerald-100 text-center text-lg max-w-md">
                        Madrasah Tsanawiyah Unggulan dengan Pendidikan Holistik Berbasis Nilai Islam
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest News Section */}
        {blogs && blogs.length > 0 && (
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="inline-block text-emerald-600 font-semibold tracking-wider mb-3">INFORMASI TERKINI</span>
                <div className="flex justify-between items-center">
                  <h2 className="text-4xl font-bold text-gray-900">Berita & Kegiatan</h2>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 group"
                  >
                    Lihat Semua
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog: any) => (
                  <div key={blog._id} className="group">
                    <CardBlog
                      title={blog.title}
                      slug={blog.slug}
                      excerpt={blog.excerpt}
                      coverImage={blog.coverImage}
                      category={blog.category}
                      publishedAt={blog.publishedAt}
                      author={blog.author}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {achievements && achievements.length > 0 && (
          <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="inline-block text-emerald-600 font-semibold tracking-wider mb-3">PRESTASI MEMBANGGAKAN</span>
                <div className="flex justify-between items-center">
                  <h2 className="text-4xl font-bold text-gray-900">Prestasi Siswa</h2>
                  <Link
                    href="/achievements"
                    className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 group"
                  >
                    Lihat Semua
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {achievements.map((achievement: any) => (
                  <div key={achievement._id} className="transform hover:-translate-y-2 transition-transform duration-300">
                    <CardAchievement
                      title={achievement.title}
                      description={achievement.description}
                      studentName={achievement.studentName}
                      studentClass={achievement.studentClass}
                      level={achievement.level}
                      category={achievement.category}
                      date={achievement.date}
                      photo={achievement.photo}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section - Modern dengan efek gradient */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          {/* Background dengan gradient animasi */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-emerald-800 to-green-700">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/10 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/10 to-transparent" />
          </div>

          {/* Efek partikel */}
          <div className="absolute inset-0">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
              <div className="w-2 h-2 bg-emerald-300 rounded-full animate-ping" />
              <span className="text-lg font-semibold text-white">Bergabung Bersama Kami</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Siap Membentuk <span className="text-emerald-300">Masa Depan</span> yang Lebih Baik?
            </h2>

            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Daftarkan putra/putri Anda sekarang dan berikan pendidikan terbaik untuk mengasah potensi mereka secara maksimal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/admission"
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-green-800 font-bold rounded-xl hover:bg-emerald-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl group"
              >
                <span>Daftar Sekarang</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                Hubungi Kami
              </Link>
            </div>

            <p className="text-emerald-200/80 text-sm mt-8">
              Pendaftaran Tahun Ajaran 2026/2027 telah dibuka
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}