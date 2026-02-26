import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
    secure_url: string;
    public_id: string;
    width: number;
    height: number;
    format: string;
}

export async function uploadImage(
    file: string,
    folder: string = 'school-website'
): Promise<UploadResult> {
    try {
        const result = await cloudinary.uploader.upload(file, {
            folder,
            resource_type: 'image',
            transformation: [
                { width: 1200, height: 800, crop: 'limit' },
                { quality: 'auto' },
                { fetch_format: 'auto' },
            ],
        });

        return {
            secure_url: result.secure_url,
            public_id: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
        };
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw new Error('Failed to upload image');
    }
}

export async function uploadImageWithThumbnail(
    file: string,
    folder: string = 'school-website'
): Promise<{ main: UploadResult; thumbnail: string }> {
    const mainResult = await uploadImage(file, folder);

    // Generate thumbnail URL
    const thumbnailUrl = cloudinary.url(mainResult.public_id, {
        width: 300,
        height: 200,
        crop: 'fill',
        quality: 'auto',
        fetch_format: 'auto',
    });

    return {
        main: mainResult,
        thumbnail: thumbnailUrl,
    };
}

export async function deleteImage(publicId: string): Promise<boolean> {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result.result === 'ok';
    } catch (error) {
        console.error('Cloudinary delete error:', error);
        return false;
    }
}

export function getOptimizedUrl(publicId: string, options?: {
    width?: number;
    height?: number;
    crop?: string;
}): string {
    return cloudinary.url(publicId, {
        width: options?.width || 800,
        height: options?.height,
        crop: options?.crop || 'limit',
        quality: 'auto',
        fetch_format: 'auto',
    });
}

export default cloudinary;
