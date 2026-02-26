import Header from '@/components/Layout/Header';
import CardGallery from '@/components/UI/CardGallery';

async function getGallery() {
    try {
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/gallery?limit=50`, { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch {
        return [];
    }
}

export default async function GalleryPage() {
    const gallery = await getGallery();

    return (
        <div>
            <Header title="Galeri Foto" subtitle="Dokumentasi kegiatan dan momen berharga" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {gallery.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {gallery.map((item: any) => (
                            <CardGallery
                                key={item._id}
                                title={item.title}
                                imageUrl={item.imageUrl}
                                thumbnailUrl={item.thumbnailUrl}
                                category={item.category}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-gray-500">Belum ada foto di galeri</p>
                    </div>
                )}
            </div>
        </div>
    );
}
