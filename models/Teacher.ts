import mongoose, { Schema, Model } from 'mongoose';
import type { ITeacher } from '@/types/models';

const TeacherSchema = new Schema<ITeacher>(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        nip: {
            type: String,
            unique: true,
            sparse: true, // Allow multiple null values
            trim: true,
        },
        position: {
            type: String,
            required: [true, 'Position is required'],
            trim: true,
        },
        subject: {
            type: String,
            trim: true,
        },
        photo: {
            type: String,
        },
        photoPublicId: {
            type: String,
        },
        bio: {
            type: String,
            maxlength: [1000, 'Bio cannot exceed 1000 characters'],
        },
        education: {
            type: String,
            trim: true,
        },
        email: {
            type: String,
            trim: true,
            lowercase: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        order: {
            type: Number,
            default: 0,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes (nip index is already created by unique: true)
TeacherSchema.index({ isActive: 1, order: 1 });
TeacherSchema.index({ position: 1 });

const Teacher: Model<ITeacher> =
    mongoose.models.Teacher || mongoose.model<ITeacher>('Teacher', TeacherSchema);

export default Teacher;
