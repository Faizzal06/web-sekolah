import Link from 'next/link';
import { getSettings } from '@/lib/settings';

export default async function Footer() {
    const settings = await getSettings();

    const siteTitle = settings.site_title || 'MTs Nusa';
    const siteDescription = settings.site_description || 'Membentuk generasi berkarakter, berilmu, dan berprestasi dengan nilai-nilai Islam sebagai landasan pendidikan.';
    const siteLogo = settings.site_logo;

    const address = settings.contact_address || 'Jl. Pendidikan No. 123, Kota';
    const phone = settings.contact_phone || '(021) 12345678';
    const email = settings.contact_email || 'info@mts-nusa.sch.id';

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            {siteLogo ? (
                                <img src={siteLogo} alt={siteTitle} className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
                            ) : (
                                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">M</span>
                                </div>
                            )}
                            <span className="text-xl font-bold text-white">{siteTitle}</span>
                        </div>
                        <p className="text-gray-400 mb-4">
                            {siteDescription}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Tautan Cepat</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/blog" className="hover:text-green-400 transition-colors">
                                    Berita
                                </Link>
                            </li>
                            <li>
                                <Link href="/teachers" className="hover:text-green-400 transition-colors">
                                    Guru & Staff
                                </Link>
                            </li>
                            <li>
                                <Link href="/extracurriculars" className="hover:text-green-400 transition-colors">
                                    Ekstrakurikuler
                                </Link>
                            </li>
                            <li>
                                <Link href="/achievements" className="hover:text-green-400 transition-colors">
                                    Prestasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/gallery" className="hover:text-green-400 transition-colors">
                                    Galeri
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Kontak</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-start space-x-2">
                                <svg className="w-5 h-5 mt-0.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{address}</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>{phone}</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span>{email}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} {siteTitle}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
