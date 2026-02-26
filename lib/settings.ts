import dbConnect from '@/lib/mongodb';
import Setting from '@/models/Setting';

export type SettingsMap = Record<string, string>;

export async function getSettings(): Promise<SettingsMap> {
    try {
        await dbConnect();
        const settings = await Setting.find({}).lean();

        return settings.reduce((acc, setting) => {
            acc[setting.key] = setting.value;
            return acc;
        }, {} as SettingsMap);
    } catch (error) {
        console.error('Error fetching settings:', error);
        return {};
    }
}

export async function getSetting(key: string, defaultValue: string = ''): Promise<string> {
    try {
        await dbConnect();
        const setting = await Setting.findOne({ key }).lean();
        return setting?.value || defaultValue;
    } catch (error) {
        console.error(`Error fetching setting ${key}:`, error);
        return defaultValue;
    }
}
