import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Models
import Admin from '../models/Admin';
import Setting from '../models/Setting';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/school_db';

const defaultSettings = [
    // General
    { key: 'site_title', value: 'MTs Nusa', type: 'text', label: 'Nama Situs', group: 'general' },
    { key: 'site_description', value: 'Website resmi MTs Nusa - Membentuk generasi berkarakter dan berprestasi', type: 'text', label: 'Deskripsi Situs', group: 'general' },
    { key: 'site_logo', value: '', type: 'image', label: 'Logo Situs', group: 'general' },

    // Homepage
    { key: 'hero_title', value: 'Selamat Datang di MTs Nusa', type: 'text', label: 'Judul Hero', group: 'homepage' },
    { key: 'hero_subtitle', value: 'Membentuk generasi berkarakter, berilmu, dan berprestasi', type: 'text', label: 'Subjudul Hero', group: 'homepage' },
    { key: 'hero_image', value: '', type: 'image', label: 'Gambar Hero', group: 'homepage' },
    { key: 'about_short', value: 'MTs Nusa adalah madrasah tsanawiyah yang berkomitmen memberikan pendidikan berkualitas dengan nilai-nilai Islam.', type: 'text', label: 'Tentang Singkat', group: 'homepage' },
    { key: 'registration_info', value: '<p>Pendaftaran siswa baru dibuka setiap tahun ajaran baru. Silakan hubungi kami untuk informasi lebih lanjut.</p>', type: 'html', label: 'Info Pendaftaran', group: 'homepage' },
    { key: 'registration_link', value: '', type: 'text', label: 'Link Pendaftaran', group: 'homepage' },

    // Contact
    { key: 'contact_address', value: 'Jl. Pendidikan No. 123, Kota', type: 'text', label: 'Alamat', group: 'contact' },
    { key: 'contact_phone', value: '(021) 12345678', type: 'text', label: 'Telepon', group: 'contact' },
    { key: 'contact_email', value: 'info@mts-nusa.sch.id', type: 'text', label: 'Email', group: 'contact' },
    { key: 'contact_whatsapp', value: '+6281234567890', type: 'text', label: 'WhatsApp', group: 'contact' },
    { key: 'contact_maps', value: '', type: 'text', label: 'Google Maps Embed URL', group: 'contact' },

    // Social media
    { key: 'social_facebook', value: '', type: 'text', label: 'Facebook URL', group: 'social' },
    { key: 'social_instagram', value: '', type: 'text', label: 'Instagram URL', group: 'social' },
    { key: 'social_youtube', value: '', type: 'text', label: 'YouTube URL', group: 'social' },
    { key: 'social_twitter', value: '', type: 'text', label: 'Twitter/X URL', group: 'social' },
];

async function initDatabase() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Create admin user if not exists
        const adminUsername = process.env.ADMIN_INITIAL_USERNAME || 'admin';
        const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'ChangeThis123!';

        const existingAdmin = await Admin.findOne({ username: adminUsername });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash(adminPassword, 12);
            await Admin.create({
                username: adminUsername,
                password: hashedPassword,
                email: 'admin@mts-nusa.sch.id',
                role: 'admin',
            });
            console.log(`✅ Admin user created (username: ${adminUsername})`);
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        // Create default settings
        console.log('📝 Initializing settings...');
        for (const setting of defaultSettings) {
            await Setting.findOneAndUpdate(
                { key: setting.key },
                setting,
                { upsert: true }
            );
        }
        console.log(`✅ ${defaultSettings.length} settings initialized`);

        console.log('\n🎉 Database initialization complete!');
        console.log('\nYou can now run: npm run dev');

    } catch (error) {
        console.error('❌ Error initializing database:', error);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from MongoDB');
        process.exit(0);
    }
}

// Run if called directly
initDatabase();
