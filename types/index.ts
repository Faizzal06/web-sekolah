// API Response types
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    pagination?: PaginationInfo;
}

export interface PaginationInfo {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface PaginationParams {
    page?: number;
    limit?: number;
}

// Form state types
export interface FormState<T> {
    data: T;
    errors: Partial<Record<keyof T, string>>;
    isSubmitting: boolean;
    isValid: boolean;
}

// Auth types
export interface LoginCredentials {
    username: string;
    password: string;
}

export interface AuthUser {
    userId: string;
    username: string;
    role: 'admin' | 'editor';
}

export interface AuthSession extends AuthUser {
    expires: Date;
}

// Dashboard stats
export interface DashboardStats {
    totalBlogs: number;
    totalTeachers: number;
    totalGallery: number;
    totalExtracurriculars: number;
    totalAchievements: number;
    publishedBlogs: number;
    activeTeachers: number;
    featuredAchievements: number;
}

// Activity log
export interface Activity {
    id: string;
    type: 'create' | 'update' | 'delete';
    resource: string;
    resourceId: string;
    title: string;
    timestamp: Date;
    user: string;
}

// Image upload result
export interface UploadResult {
    url: string;
    publicId: string;
    thumbnailUrl?: string;
}

// Setting groups
export type SettingGroup = 'general' | 'homepage' | 'contact' | 'social';
export type SettingType = 'text' | 'html' | 'json' | 'image';

// Category types
export type BlogCategory = 'berita' | 'pengumuman' | 'artikel';
export type GalleryCategory = 'academic' | 'sport' | 'event' | 'achievement';
export type AchievementCategory = 'academic' | 'sport' | 'art' | 'other';
export type AchievementLevel = 'school' | 'district' | 'province' | 'national' | 'international';
export type AdminRole = 'admin' | 'editor';
