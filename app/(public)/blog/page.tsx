import Header from '@/components/Layout/Header';
import CardBlog from '@/components/UI/CardBlog';
import { getCategoryLabel } from '@/lib/utils';

async function getBlogs(category?: string) {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const url = category
            ? `${baseUrl}/api/blog?category=${category}&limit=20`
            : `${baseUrl}/api/blog?limit=20`;
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch {
        return [];
    }
}

interface BlogPageProps {
    searchParams: Promise<{ category?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
    const params = await searchParams;
    const blogs = await getBlogs(params.category);
    const categories = ['berita', 'pengumuman', 'artikel'];

    return (
        <div>
            <Header
                title="Berita & Pengumuman"
                subtitle="Ikuti perkembangan terbaru dari MTs Nusa"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <a
                        href="/blog"
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!params.category
                                ? 'bg-green-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        Semua
                    </a>
                    {categories.map((cat) => (
                        <a
                            key={cat}
                            href={`/blog?category=${cat}`}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${params.category === cat
                                    ? 'bg-green-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {getCategoryLabel(cat)}
                        </a>
                    ))}
                </div>

                {/* Blog Grid */}
                {blogs.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog: any) => (
                            <CardBlog
                                key={blog._id}
                                title={blog.title}
                                slug={blog.slug}
                                excerpt={blog.excerpt}
                                coverImage={blog.coverImage}
                                category={blog.category}
                                publishedAt={blog.publishedAt}
                                author={blog.author}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                        <p className="text-gray-500">Belum ada berita</p>
                    </div>
                )}
            </div>
        </div>
    );
}
