import Header from '@/components/Layout/Header';
import CardTeacher from '@/components/UI/CardTeacher';

async function getTeachers() {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/teachers?limit=50`, { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch {
        return [];
    }
}

export default async function TeachersPage() {
    const teachers = await getTeachers();

    return (
        <div>
            <Header
                title="Guru & Staff"
                subtitle="Tim pengajar profesional dan berdedikasi"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {teachers.length > 0 ? (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {teachers.map((teacher: any) => (
                            <CardTeacher
                                key={teacher._id}
                                name={teacher.name}
                                position={teacher.position}
                                subject={teacher.subject}
                                photo={teacher.photo}
                                education={teacher.education}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="text-gray-500">Belum ada data guru</p>
                    </div>
                )}
            </div>
        </div>
    );
}
