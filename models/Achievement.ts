import mongoose, { Schema, Model } from 'mongoose';
import type { IAchievement } from '@/types/models';

const AchievementSchema = new Schema<IAchievement>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        description: {
            type: String,
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
        },
        studentName: {
            type: String,
            trim: true,
        },
        studentClass: {
            type: String,
            trim: true,
        },
        level: {
            type: String,
            enum: ['school', 'district', 'province', 'national', 'international'],
            default: 'school',
        },
        category: {
            type: String,
            enum: ['academic', 'sport', 'art', 'other'],
            default: 'academic',
        },
        date: {
            type: Date,
        },
        photo: {
            type: String,
        },
        photoPublicId: {
            type: String,
        },
        certificateUrl: {
            type: String,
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
AchievementSchema.index({ level: 1 });
AchievementSchema.index({ category: 1 });
AchievementSchema.index({ featured: 1 });
AchievementSchema.index({ date: -1 });

const Achievement: Model<IAchievement> =
    mongoose.models.Achievement ||
    mongoose.model<IAchievement>('Achievement', AchievementSchema);

export default Achievement;
