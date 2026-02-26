'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { getCategoryLabel } from '@/lib/utils';

interface GalleryItem { _id: string; title?: string; imageUrl: string; category: string; description?: string; }

const CATEGORIES = [
    { value: 'event', label: 'Acara' },
    { value: 'academic', label: 'Akademik' },
    { value: 'sport', label: 'Olahraga' },
    { value: 'achievement', label: 'Prestasi' },
];

export default function AdminGalleryPage() {
    const [gallery, setGallery] = useState<GalleryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState('');
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    // Upload form state
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('event');
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { fetchGallery(); }, []);

    async function fetchGallery() {
        try {
            const res = await fetch('/api/admin/gallery?limit=50');
            if (res.ok) { const data = await res.json(); setGallery(data.data || []); }
        } catch { } finally { setIsLoading(false); }
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin ingin menghapus?')) return;
        try {
            const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' });
            if (res.ok) setGallery(gallery.filter((g) => g._id !== id));
        } catch { }
    }

    // File handling
    const handleFileSelect = useCallback((files: FileList | null) => {
        if (!files) return;
        const fileArray = Array.from(files).filter(file => file.type.startsWith('image/'));
        if (fileArray.length === 0) {
            setMessage({ type: 'error', text: 'Hanya file gambar yang diperbolehkan' });
            return;
        }
        setSelectedFiles(prev => [...prev, ...fileArray]);

        // Generate previews
        fileArray.forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviews(prev => [...prev, e.target?.result as string]);
            };
            reader.readAsDataURL(file);
        });
    }, []);

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const clearAll = () => {
        setSelectedFiles([]);
        setPreviews([]);
        setTitle('');
        setDescription('');
        setCategory('event');
    };

    // Drag & drop handlers
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileSelect(e.dataTransfer.files);
    };

    // Upload handler
    async function handleUpload() {
        if (selectedFiles.length === 0) {
            setMessage({ type: 'error', text: 'Pilih gambar terlebih dahulu' });
            return;
        }

        setIsUploading(true);
        setMessage(null);
        let successCount = 0;

        try {
            for (let i = 0; i < selectedFiles.length; i++) {
                setUploadProgress(`Mengunggah ${i + 1}/${selectedFiles.length}...`);

                // Convert file to base64
                const base64 = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.readAsDataURL(selectedFiles[i]);
                });

                // Upload to Cloudinary
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ image: base64, folder: 'gallery', withThumbnail: true }),
                });

                if (!uploadRes.ok) throw new Error('Upload gagal');
                const uploadData = await uploadRes.json();

                // Save to gallery database
                const galleryRes = await fetch('/api/admin/gallery', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        title: title || selectedFiles[i].name.replace(/\.[^/.]+$/, ''),
                        imageUrl: uploadData.data.url,
                        publicId: uploadData.data.publicId,
                        thumbnailUrl: uploadData.data.thumbnailUrl,
                        category,
                        description,
                    }),
                });

                if (galleryRes.ok) {
                    const newItem = await galleryRes.json();
                    setGallery(prev => [newItem.data, ...prev]);
                    successCount++;
                }
            }

            setMessage({ type: 'success', text: `${successCount} gambar berhasil diunggah!` });
            clearAll();
        } catch (error) {
            setMessage({ type: 'error', text: 'Gagal mengunggah gambar' });
        } finally {
            setIsUploading(false);
            setUploadProgress('');
        }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Kelola Galeri</h1>
            </div>

            {/* Upload Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Upload Gambar Baru</h2>

                {message && (
                    <div className={`mb-4 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {message.text}
                    </div>
                )}

                {/* Drop Zone */}
                <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${isDragging
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
                        }`}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleFileSelect(e.target.files)}
                        className="hidden"
                    />
                    <svg className="w-12 h-12 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-600 font-medium">Klik atau seret gambar ke sini</p>
                    <p className="text-sm text-gray-400 mt-1">Mendukung JPG, PNG, GIF (maks 10MB)</p>
                </div>

                {/* Preview Grid */}
                {previews.length > 0 && (
                    <div className="mt-4">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-medium text-gray-700">{previews.length} gambar dipilih</p>
                            <button onClick={clearAll} className="text-sm text-red-600 hover:text-red-700">Hapus Semua</button>
                        </div>
                        <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                            {previews.map((src, idx) => (
                                <div key={idx} className="relative aspect-square group">
                                    <img src={src} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover rounded-lg" />
                                    <button
                                        onClick={() => removeFile(idx)}
                                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Form Fields */}
                {previews.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Judul (Opsional)</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Judul gambar"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi (Opsional)</label>
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Deskripsi singkat"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                            />
                        </div>
                    </div>
                )}

                {/* Upload Button */}
                {previews.length > 0 && (
                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={handleUpload}
                            disabled={isUploading}
                            className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isUploading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    {uploadProgress}
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                    </svg>
                                    Upload {previews.length} Gambar
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>

            {/* Gallery Grid */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Gambar di Galeri ({gallery.length})</h2>

                {isLoading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" /></div>
                ) : gallery.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {gallery.map((item) => (
                            <div key={item._id} className="relative group bg-gray-50 rounded-lg overflow-hidden">
                                <img src={item.imageUrl} alt={item.title || 'Gallery'} className="w-full h-40 object-cover" />
                                <div className="p-3">
                                    <p className="text-sm font-medium text-gray-800 truncate">{item.title || 'Untitled'}</p>
                                    <p className="text-xs text-gray-500">{getCategoryLabel(item.category)}</p>
                                </div>
                                <button onClick={() => handleDelete(item._id)} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12"><p className="text-gray-500">Belum ada gambar di galeri</p></div>
                )}
            </div>
        </div>
    );
}

