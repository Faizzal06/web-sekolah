import mongoose, { Schema, Model } from 'mongoose';
import type { IExtracurricular } from '@/types/models';
import { generateSlug } from '@/lib/utils';

const ExtracurricularSchema = new Schema<IExtracurricular>(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        slug: {
            type: String,
            unique: true,
            trim: true,
            lowercase: true,
        },
        description: {
            type: String,
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        longDescription: {
            type: String,
        },
        coach: {
            type: String,
            trim: true,
        },
        schedule: {
            type: String,
            trim: true,
        },
        location: {
            type: String,
            trim: true,
        },
        photo: {
            type: String,
        },
        photoPublicId: {
            type: String,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        requirements: [{
            type: String,
            trim: true,
        }],
        achievements: [{
            type: String,
            trim: true,
        }],
    },
    {
        timestamps: true,
    }
);

// Generate slug before saving
ExtracurricularSchema.pre('save', function () {
    if (this.isModified('name') && !this.slug) {
        this.slug = generateSlug(this.name);
    }
});

// Indexes (slug index is already created by unique: true)
ExtracurricularSchema.index({ isActive: 1 });

const Extracurricular: Model<IExtracurricular> =
    mongoose.models.Extracurricular ||
    mongoose.model<IExtracurricular>('Extracurricular', ExtracurricularSchema);

export default Extracurricular;
