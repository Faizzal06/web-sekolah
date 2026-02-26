import mongoose, { Schema, Model } from 'mongoose';
import type { IBlog } from '@/types/models';
import { generateSlug } from '@/lib/utils';

const BlogSchema = new Schema<IBlog>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        slug: {
            type: String,
            unique: true,
            trim: true,
            lowercase: true,
        },
        content: {
            type: String,
            required: [true, 'Content is required'],
        },
        excerpt: {
            type: String,
            maxlength: [500, 'Excerpt cannot exceed 500 characters'],
        },
        coverImage: {
            type: String,
        },
        coverImagePublicId: {
            type: String,
        },
        author: {
            type: String,
            default: 'Admin Sekolah',
        },
        category: {
            type: String,
            enum: ['berita', 'pengumuman', 'artikel'],
            default: 'berita',
        },
        tags: [{
            type: String,
            trim: true,
        }],
        published: {
            type: Boolean,
            default: false,
        },
        views: {
            type: Number,
            default: 0,
        },
        metaTitle: {
            type: String,
            maxlength: [70, 'Meta title cannot exceed 70 characters'],
        },
        metaDescription: {
            type: String,
            maxlength: [160, 'Meta description cannot exceed 160 characters'],
        },
        publishedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Generate slug before saving
BlogSchema.pre('save', function () {
    if (this.isModified('title') && !this.slug) {
        this.slug = generateSlug(this.title) + '-' + Date.now().toString(36);
    }

    // Set publishedAt when publishing
    if (this.isModified('published') && this.published && !this.publishedAt) {
        this.publishedAt = new Date();
    }
});

// Indexes (slug index is already created by unique: true)
BlogSchema.index({ published: 1, publishedAt: -1 });
BlogSchema.index({ category: 1 });
BlogSchema.index({ tags: 1 });

const Blog: Model<IBlog> =
    mongoose.models.Blog || mongoose.model<IBlog>('Blog', BlogSchema);

export default Blog;
