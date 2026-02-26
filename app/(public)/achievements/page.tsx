import Header from '@/components/Layout/Header';
import CardAchievement from '@/components/UI/CardAchievement';
import { getLevelLabel, getCategoryLabel } from '@/lib/utils';

async function getAchievements(level?: string, category?: string) {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        let url = `${baseUrl}/api/achievements?limit=50`;
        if (level) url += `&level=${level}`;
        if (category) url += `&category=${category}`;
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch {
        return [];
    }
}

interface AchievementsPageProps {
    searchParams: Promise<{ level?: string; category?: string }>;
}

export default async function AchievementsPage({ searchParams }: AchievementsPageProps) {
    const params = await searchParams;
    const achievements = await getAchievements(params.level, params.category);

    const levels = ['school', 'district', 'province', 'national', 'international'];
    const categories = ['academic', 'sport', 'art', 'other'];

    return (
        <div>
            <Header
                title="Prestasi Siswa"
                subtitle="Kebanggaan MTs Nusa di berbagai bidang"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Filters */}
                <div className="mb-8 space-y-4">
                    {/* Level Filter */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-600 mb-2">Tingkat:</h3>
                        <div className="flex flex-wrap gap-2">
                            <a
                                href="/achievements"
                                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${!params.level && !params.category
                                        ? 'bg-green-600 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                Semua
                            </a>
                            {levels.map((level) => (
                                <a
                                    key={level}
                                    href={`/achievements?level=${level}${params.category ? `&category=${params.category}` : ''}`}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${params.level === level
                                            ? 'bg-green-600 text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {getLevelLabel(level)}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-600 mb-2">Kategori:</h3>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <a
                                    key={cat}
                                    href={`/achievements?category=${cat}${params.level ? `&level=${params.level}` : ''}`}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${params.category === cat
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {getCategoryLabel(cat)}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Achievements Grid */}
                {achievements.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {achievements.map((achievement: any) => (
                            <CardAchievement
                                key={achievement._id}
                                title={achievement.title}
                                description={achievement.description}
                                studentName={achievement.studentName}
                                studentClass={achievement.studentClass}
                                level={achievement.level}
                                category={achievement.category}
                                date={achievement.date}
                                photo={achievement.photo}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <p className="text-gray-500">Belum ada data prestasi</p>
                    </div>
                )}
            </div>
        </div>
    );
}
