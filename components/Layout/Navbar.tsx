'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { SettingsMap } from '@/lib/settings';

const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/blog', label: 'Berita' },
    { href: '/teachers', label: 'Guru' },
    { href: '/extracurriculars', label: 'Ekstrakurikuler' },
    { href: '/achievements', label: 'Prestasi' },
    { href: '/gallery', label: 'Galeri' },
    { href: '/about', label: 'Tentang' },
];

interface NavbarProps {
    settings?: SettingsMap;
}

export default function Navbar({ settings }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const siteTitle = settings?.site_title || 'MTs Nusa';
    const siteLogo = settings?.site_logo;

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            {siteLogo ? (
                                <img src={siteLogo} alt={siteTitle} className="w-10 h-10 object-contain" />
                            ) : (
                                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">M</span>
                                </div>
                            )}
                            <span className="text-xl font-bold text-gray-800">{siteTitle}</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3 py-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-gray-600 hover:text-green-600 hover:bg-green-50"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block px-3 py-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
