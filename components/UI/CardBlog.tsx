import Link from 'next/link';
import Image from 'next/image';
import { formatDate, getCategoryLabel } from '@/lib/utils';

interface CardBlogProps {
    title: string;
    slug: string;
    excerpt?: string;
    coverImage?: string;
    category: string;
    publishedAt?: Date | string;
    author?: string;
}

export default function CardBlog({
    title,
    slug,
    excerpt,
    coverImage,
    category,
    publishedAt,
    author,
}: CardBlogProps) {
    return (
        <Link href={`/blog/${slug}`} className="group h-full block">
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-emerald-200 transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1">
                {/* Image */}
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                    {coverImage ? (
                        <Image
                            src={coverImage}
                            alt={title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
                            <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category badge */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-bold rounded-full shadow-md border border-emerald-100">
                        {getCategoryLabel(category)}
                    </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-3 leading-tight">
                        {title}
                    </h3>

                    {excerpt && (
                        <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">
                            {excerpt}
                        </p>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto text-xs font-medium text-gray-500">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <span>{author || 'Admin'}</span>
                        </div>
                        {publishedAt && (
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{formatDate(publishedAt)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </article>
        </Link>
    );
}
