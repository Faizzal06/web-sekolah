import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import Teacher from '@/models/Teacher';
import Gallery from '@/models/Gallery';
import Extracurricular from '@/models/Extracurricular';
import Achievement from '@/models/Achievement';
import { requireAuth } from '@/lib/auth';
import { successResponse, handleApiError } from '@/lib/api';
import type { DashboardStats } from '@/types';

// GET - Get dashboard stats
export async function GET() {
    return handleApiError(async () => {
        await requireAuth();

        await dbConnect();

        const [
            totalBlogs,
            publishedBlogs,
            totalTeachers,
            activeTeachers,
            totalGallery,
            totalExtracurriculars,
            totalAchievements,
            featuredAchievements,
        ] = await Promise.all([
            Blog.countDocuments({}),
            Blog.countDocuments({ published: true }),
            Teacher.countDocuments({}),
            Teacher.countDocuments({ isActive: true }),
            Gallery.countDocuments({}),
            Extracurricular.countDocuments({}),
            Achievement.countDocuments({}),
            Achievement.countDocuments({ featured: true }),
        ]);

        const stats: DashboardStats = {
            totalBlogs,
            publishedBlogs,
            totalTeachers,
            activeTeachers,
            totalGallery,
            totalExtracurriculars,
            totalAchievements,
            featuredAchievements,
        };

        return successResponse(stats);
    });
}
