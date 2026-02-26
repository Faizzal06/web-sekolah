import Link from 'next/link';
import Image from 'next/image';

interface CardExtracurricularProps {
    name: string;
    slug: string;
    description?: string;
    photo?: string;
    coach?: string;
    schedule?: string;
}

export default function CardExtracurricular({
    name,
    slug,
    description,
    photo,
    coach,
    schedule,
}: CardExtracurricularProps) {
    return (
        <Link href={`/extracurriculars/${slug}`} className="group h-full block">
            <div className="bg-white rounded-2xl shadow-sm border border-emerald-100/50 overflow-hidden hover:shadow-xl hover:border-emerald-300 transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1">
                {/* Image */}
                <div className="relative h-56 bg-gray-100 overflow-hidden">
                    {photo ? (
                        <Image
                            src={photo}
                            alt={name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-50 to-green-100">
                            <svg className="w-16 h-16 text-emerald-300/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors mb-3 line-clamp-1">
                        {name}
                    </h3>

                    {description && (
                        <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-1 leading-relaxed">
                            {description}
                        </p>
                    )}

                    <div className="space-y-3 pt-4 border-t border-gray-100">
                        {coach && (
                            <div className="flex items-center space-x-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <span className="font-medium truncate">{coach}</span>
                            </div>
                        )}
                        {schedule && (
                            <div className="flex items-center space-x-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span className="font-medium truncate">{schedule}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
