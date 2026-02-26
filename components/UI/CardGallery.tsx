import Image from 'next/image';
import { getCategoryLabel } from '@/lib/utils';

interface CardGalleryProps {
    title?: string;
    imageUrl: string;
    thumbnailUrl?: string;
    category: string;
    onClick?: () => void;
}

export default function CardGallery({
    title,
    imageUrl,
    thumbnailUrl,
    category,
    onClick,
}: CardGalleryProps) {
    return (
        <div
            className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-square bg-gray-100 border border-gray-100 hover:border-emerald-300 transition-all duration-300 shadow-sm hover:shadow-xl"
            onClick={onClick}
        >
            <Image
                src={thumbnailUrl || imageUrl}
                alt={title || 'Gallery image'}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {title && (
                        <p className="text-white font-medium line-clamp-2 mb-2">{title}</p>
                    )}
                    <span className="inline-block px-3 py-1 bg-emerald-600/90 backdrop-blur-sm text-white text-xs font-bold rounded-full border border-emerald-400">
                        {getCategoryLabel(category)}
                    </span>
                </div>
            </div>

            {/* Zoom icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 text-white transform scale-50 group-hover:scale-100 transition-transform duration-300 delay-75">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
