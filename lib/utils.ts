import { clsx, type ClassValue } from 'clsx';

// Combine class names (simple implementation without clsx dependency)
export function cn(...inputs: ClassValue[]): string {
    return inputs
        .filter(Boolean)
        .map((input) => {
            if (typeof input === 'string') return input;
            if (Array.isArray(input)) return cn(...input);
            if (typeof input === 'object' && input !== null) {
                return Object.entries(input)
                    .filter(([, value]) => Boolean(value))
                    .map(([key]) => key)
                    .join(' ');
            }
            return '';
        })
        .join(' ');
}

// Generate URL-friendly slug from text
export function generateSlug(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Generate unique slug with timestamp
export function generateUniqueSlug(text: string): string {
    const baseSlug = generateSlug(text);
    const timestamp = Date.now().toString(36);
    return `${baseSlug}-${timestamp}`;
}

// Format date to Indonesian locale
export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...options,
    });
}

// Format date to relative time (e.g., "2 hari yang lalu")
export function formatRelativeTime(date: Date | string): string {
    const d = new Date(date);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Baru saja';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} hari yang lalu`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)} minggu yang lalu`;

    return formatDate(d);
}

// Truncate text to specified length
export function truncateText(text: string, maxLength: number = 100): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
}

// Generate excerpt from HTML content
export function generateExcerpt(html: string, maxLength: number = 200): string {
    // Remove HTML tags
    const text = html.replace(/<[^>]*>/g, '').trim();
    return truncateText(text, maxLength);
}

// Validate email format
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number (Indonesian format)
export function isValidPhone(phone: string): boolean {
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

// Capitalize first letter of each word
export function capitalizeWords(text: string): string {
    return text
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Level labels in Indonesian
export const LEVEL_LABELS: Record<string, string> = {
    school: 'Tingkat Sekolah',
    district: 'Tingkat Kabupaten/Kota',
    province: 'Tingkat Provinsi',
    national: 'Tingkat Nasional',
    international: 'Tingkat Internasional',
};

// Category labels in Indonesian
export const CATEGORY_LABELS: Record<string, string> = {
    academic: 'Akademik',
    sport: 'Olahraga',
    art: 'Seni',
    other: 'Lainnya',
    berita: 'Berita',
    pengumuman: 'Pengumuman',
    artikel: 'Artikel',
    event: 'Acara',
    achievement: 'Prestasi',
};

// Get label for level
export function getLevelLabel(level: string): string {
    return LEVEL_LABELS[level] || level;
}

// Get label for category
export function getCategoryLabel(category: string): string {
    return CATEGORY_LABELS[category] || category;
}
