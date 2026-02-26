import Header from '@/components/Layout/Header';
import CardExtracurricular from '@/components/UI/CardExtracurricular';

async function getExtracurriculars() {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/extracurriculars?limit=50`, { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch {
        return [];
    }
}

export default async function ExtracurricularsPage() {
    const extracurriculars = await getExtracurriculars();

    return (
        <div>
            <Header
                title="Ekstrakurikuler"
                subtitle="Kembangkan bakat dan minat melalui berbagai kegiatan"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {extracurriculars.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {extracurriculars.map((ekskul: any) => (
                            <CardExtracurricular
                                key={ekskul._id}
                                name={ekskul.name}
                                slug={ekskul.slug}
                                description={ekskul.description}
                                photo={ekskul.photo}
                                coach={ekskul.coach}
                                schedule={ekskul.schedule}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-gray-500">Belum ada data ekstrakurikuler</p>
                    </div>
                )}
            </div>
        </div>
    );
}
