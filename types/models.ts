import { Types } from 'mongoose';
import type {
    BlogCategory,
    GalleryCategory,
    AchievementCategory,
    AchievementLevel,
    AdminRole,
    SettingGroup,
    SettingType,
} from './index';

// Base document interface with MongoDB fields
export interface BaseDocument {
    _id: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

// Admin model
export interface IAdmin extends BaseDocument {
    username: string;
    password: string;
    email?: string;
    role: AdminRole;
    lastLogin?: Date;
}

export interface IAdminInput {
    username: string;
    password: string;
    email?: string;
    role?: AdminRole;
}

// Blog model
export interface IBlog extends BaseDocument {
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    coverImage?: string;
    coverImagePublicId?: string;
    author: string;
    category: BlogCategory;
    tags: string[];
    published: boolean;
    views: number;
    metaTitle?: string;
    metaDescription?: string;
    publishedAt?: Date;
}

export interface IBlogInput {
    title: string;
    slug?: string;
    content: string;
    excerpt?: string;
    coverImage?: string;
    coverImagePublicId?: string;
    author?: string;
    category?: BlogCategory;
    tags?: string[];
    published?: boolean;
    metaTitle?: string;
    metaDescription?: string;
}

// Teacher model
export interface ITeacher extends BaseDocument {
    name: string;
    nip?: string;
    position: string;
    subject?: string;
    photo?: string;
    photoPublicId?: string;
    bio?: string;
    education?: string;
    email?: string;
    phone?: string;
    order: number;
    isActive: boolean;
}

export interface ITeacherInput {
    name: string;
    nip?: string;
    position: string;
    subject?: string;
    photo?: string;
    photoPublicId?: string;
    bio?: string;
    education?: string;
    email?: string;
    phone?: string;
    order?: number;
    isActive?: boolean;
}

// Gallery model
export interface IGallery extends BaseDocument {
    title?: string;
    imageUrl: string;
    publicId: string;
    thumbnailUrl?: string;
    category: GalleryCategory;
    description?: string;
    tags: string[];
    date?: Date;
    featured: boolean;
}

export interface IGalleryInput {
    title?: string;
    imageUrl: string;
    publicId: string;
    thumbnailUrl?: string;
    category?: GalleryCategory;
    description?: string;
    tags?: string[];
    date?: Date;
    featured?: boolean;
}

// Extracurricular model
export interface IExtracurricular extends BaseDocument {
    name: string;
    slug: string;
    description?: string;
    longDescription?: string;
    coach?: string;
    schedule?: string;
    location?: string;
    photo?: string;
    photoPublicId?: string;
    isActive: boolean;
    requirements: string[];
    achievements: string[];
}

export interface IExtracurricularInput {
    name: string;
    slug?: string;
    description?: string;
    longDescription?: string;
    coach?: string;
    schedule?: string;
    location?: string;
    photo?: string;
    photoPublicId?: string;
    isActive?: boolean;
    requirements?: string[];
    achievements?: string[];
}

// Achievement model
export interface IAchievement extends BaseDocument {
    title: string;
    description?: string;
    studentName?: string;
    studentClass?: string;
    level: AchievementLevel;
    category: AchievementCategory;
    date?: Date;
    photo?: string;
    photoPublicId?: string;
    certificateUrl?: string;
    featured: boolean;
}

export interface IAchievementInput {
    title: string;
    description?: string;
    studentName?: string;
    studentClass?: string;
    level?: AchievementLevel;
    category?: AchievementCategory;
    date?: Date;
    photo?: string;
    photoPublicId?: string;
    certificateUrl?: string;
    featured?: boolean;
}

// Setting model
export interface ISetting extends BaseDocument {
    key: string;
    value: string;
    type: SettingType;
    label?: string;
    group: SettingGroup;
}

export interface ISettingInput {
    key: string;
    value: string;
    type?: SettingType;
    label?: string;
    group?: SettingGroup;
}

// Utility type to convert document to plain object (for API responses)
export type DocumentToObject<T extends BaseDocument> = Omit<T, '_id'> & {
    _id: string;
};
