import mongoose, { Schema, Model } from 'mongoose';
import type { ISetting } from '@/types/models';

const SettingSchema = new Schema<ISetting>(
    {
        key: {
            type: String,
            required: [true, 'Key is required'],
            unique: true,
            trim: true,
            lowercase: true,
        },
        value: {
            type: String,
            default: '',
        },
        type: {
            type: String,
            enum: ['text', 'html', 'json', 'image'],
            default: 'text',
        },
        label: {
            type: String,
            trim: true,
        },
        group: {
            type: String,
            enum: ['general', 'homepage', 'contact', 'social'],
            default: 'general',
        },
    },
    {
        timestamps: true,
    }
);

// Indexes (key index is already created by unique: true)
SettingSchema.index({ group: 1 });

// Static methods
SettingSchema.statics.getValue = async function (key: string): Promise<string | null> {
    const setting = await this.findOne({ key });
    return setting?.value || null;
};

SettingSchema.statics.setValue = async function (
    key: string,
    value: string,
    options?: { type?: string; label?: string; group?: string }
): Promise<ISetting> {
    return this.findOneAndUpdate(
        { key },
        { value, ...options },
        { upsert: true, new: true }
    );
};

SettingSchema.statics.getByGroup = async function (group: string): Promise<ISetting[]> {
    return this.find({ group }).sort({ key: 1 });
};

const Setting: Model<ISetting> =
    mongoose.models.Setting || mongoose.model<ISetting>('Setting', SettingSchema);

export default Setting;
