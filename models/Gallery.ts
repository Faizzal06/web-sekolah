import mongoose, { Schema, Model } from 'mongoose';
import type { IGallery } from '@/types/models';

const GallerySchema = new Schema<IGallery>(
    {
        title: {
            type: String,
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        imageUrl: {
            type: String,
            required: [true, 'Image URL is required'],
        },
        publicId: {
            type: String,
            required: [true, 'Public ID is required'],
        },
        thumbnailUrl: {
            type: String,
        },
        category: {
            type: String,
            enum: ['academic', 'sport', 'event', 'achievement'],
            default: 'event',
        },
        description: {
            type: String,
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        tags: [{
            type: String,
            trim: true,
        }],
        date: {
            type: Date,
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
GallerySchema.index({ category: 1 });
GallerySchema.index({ featured: 1 });
GallerySchema.index({ date: -1 });
GallerySchema.index({ tags: 1 });

const Gallery: Model<IGallery> =
    mongoose.models.Gallery || mongoose.model<IGallery>('Gallery', GallerySchema);

export default Gallery;
