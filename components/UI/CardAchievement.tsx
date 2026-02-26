import Image from 'next/image';
import { formatDate, getLevelLabel, getCategoryLabel } from '@/lib/utils';

interface CardAchievementProps {
    title: string;
    description?: string;
    studentName?: string;
    studentClass?: string;
    level: string;
    category: string;
    date?: Date | string;
    photo?: string;
}

export default function CardAchievement({
    title,
    description,
    studentName,
    studentClass,
    level,
    category,
    date,
    photo,
}: CardAchievementProps) {
    return (
        <div className="group bg-white rounded-2xl shadow-sm border border-emerald-100/50 overflow-hidden hover:shadow-xl hover:border-emerald-300 transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1">
            {/* Image */}
            <div className="relative h-56 bg-gray-100 overflow-hidden">
                {photo ? (
                    <Image
                        src={photo}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
                        <svg className="w-16 h-16 text-amber-300/50" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    </div>
                )}
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-bold rounded-full shadow-lg border border-emerald-100">
                        {getLevelLabel(level)}
                    </span>
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-bold rounded-full shadow-lg border border-blue-100">
                        {getCategoryLabel(category)}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 line-clamp-2 leading-tight">
                        {title}
                    </h3>
                    {date && (
                        <div className="flex items-center text-xs text-gray-500 font-medium">
                            <svg className="w-4 h-4 mr-1.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {formatDate(date)}
                        </div>
                    )}
                </div>

                {description && (
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                        {description}
                    </p>
                )}

                <div className="mt-auto pt-4 border-t border-gray-100">
                    {studentName && (
                        <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs mr-3">
                                {studentName.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900 line-clamp-1">{studentName}</p>
                                {studentClass && (
                                    <p className="text-xs text-gray-500">{studentClass}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
