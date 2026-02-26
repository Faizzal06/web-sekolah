'use client';

import { useEffect, useState } from 'react';

interface Setting { key: string; value: string; label?: string; type: string; group: string; }

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState<Setting[]>([]);
    const [originalSettings, setOriginalSettings] = useState<Setting[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => { fetch_(); }, []);

    async function fetch_() {
        try {
            const res = await fetch('/api/admin/settings');
            if (res.ok) {
                const data = await res.json();
                const settingsData = data.data.settings || [];
                setSettings(settingsData);
                setOriginalSettings(JSON.parse(JSON.stringify(settingsData)));
            }
        } catch { } finally { setIsLoading(false); }
    }

    function updateValue(key: string, value: string) {
        setSettings(settings.map((s) => s.key === key ? { ...s, value } : s));
    }

    // Check if there are unsaved changes
    const hasChanges = JSON.stringify(settings) !== JSON.stringify(originalSettings);

    async function handleSaveAll() {
        setIsSaving(true);
        setMessage(null);

        try {
            // Find changed settings
            const changedSettings = settings.filter((s) => {
                const original = originalSettings.find((o) => o.key === s.key);
                return original && original.value !== s.value;
            });

            // Save all changed settings
            await Promise.all(
                changedSettings.map((s) =>
                    fetch(`/api/admin/settings/${s.key}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ value: s.value }),
                    })
                )
            );

            // Update original settings to match current
            setOriginalSettings(JSON.parse(JSON.stringify(settings)));
            setMessage({ type: 'success', text: 'Pengaturan berhasil disimpan!' });

            // Clear message after 3 seconds
            setTimeout(() => setMessage(null), 3000);
        } catch {
            setMessage({ type: 'error', text: 'Gagal menyimpan pengaturan' });
        } finally {
            setIsSaving(false);
        }
    }

    const groups = ['general', 'homepage', 'contact', 'social'];
    const groupLabels: Record<string, string> = {
        general: 'Umum', homepage: 'Homepage', contact: 'Kontak', social: 'Media Sosial',
    };

    if (isLoading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" /></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Pengaturan Website</h1>
                <button
                    onClick={handleSaveAll}
                    disabled={isSaving || !hasChanges}
                    className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${hasChanges
                        ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {isSaving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Simpan Perubahan
                        </>
                    )}
                </button>
            </div>

            {message && (
                <div className={`mb-4 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    {message.text}
                </div>
            )}

            {hasChanges && (
                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
                    ⚠️ Ada perubahan yang belum disimpan
                </div>
            )}

            {groups.map((group) => {
                const groupSettings = settings.filter((s) => s.group === group);
                if (groupSettings.length === 0) return null;
                return (
                    <div key={group} className="bg-white rounded-xl shadow-sm p-6 mb-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">{groupLabels[group]}</h2>
                        <div className="space-y-4">
                            {groupSettings.map((setting) => {
                                const originalSetting = originalSettings.find((o) => o.key === setting.key);
                                const isChanged = originalSetting && originalSetting.value !== setting.value;
                                return (
                                    <div key={setting.key}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {setting.label || setting.key}
                                            {isChanged && <span className="ml-2 text-yellow-600 text-xs">• Belum disimpan</span>}
                                        </label>
                                        {setting.type === 'html' ? (
                                            <textarea
                                                value={setting.value}
                                                onChange={(e) => updateValue(setting.key, e.target.value)}
                                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-black ${isChanged ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'}`}
                                                rows={3}
                                            />
                                        ) : setting.type === 'image' ? (
                                            <div className="space-y-3">
                                                {setting.value && (
                                                    <div className="relative w-full max-w-xs aspect-video bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                                        <img src={setting.value} alt={setting.label} className="w-full h-full object-contain" />
                                                        <button
                                                            onClick={() => updateValue(setting.key, '')}
                                                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                            title="Hapus gambar"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-3">
                                                    <label className="cursor-pointer px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                                        Upload Gambar
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={async (e) => {
                                                                const file = e.target.files?.[0];
                                                                if (!file) return;

                                                                setMessage({ type: 'success', text: 'Mengupload gambar...' });
                                                                try {
                                                                    const reader = new FileReader();
                                                                    reader.readAsDataURL(file);
                                                                    reader.onload = async () => {
                                                                        const base64 = reader.result;
                                                                        const res = await fetch('/api/upload', {
                                                                            method: 'POST',
                                                                            headers: { 'Content-Type': 'application/json' },
                                                                            body: JSON.stringify({ image: base64, folder: 'settings' }),
                                                                        });

                                                                        if (res.ok) {
                                                                            const data = await res.json();
                                                                            updateValue(setting.key, data.data.url);
                                                                            setMessage({ type: 'success', text: 'Gambar berhasil diupload!' });
                                                                            setTimeout(() => setMessage(null), 3000);
                                                                        } else {
                                                                            setMessage({ type: 'error', text: 'Gagal mengupload gambar' });
                                                                        }
                                                                    };
                                                                } catch {
                                                                    setMessage({ type: 'error', text: 'Terjadi kesalahan saat upload' });
                                                                }
                                                            }}
                                                        />
                                                    </label>
                                                    <span className="text-xs text-gray-500">Rekomen: PNG/JPG, maks 2MB</span>
                                                </div>
                                                <input
                                                    type="text"
                                                    value={setting.value}
                                                    onChange={(e) => updateValue(setting.key, e.target.value)}
                                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-black text-sm ${isChanged ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'}`}
                                                    placeholder="Atau masukkan URL gambar..."
                                                />
                                            </div>
                                        ) : (
                                            <input
                                                type="text"
                                                value={setting.value}
                                                onChange={(e) => updateValue(setting.key, e.target.value)}
                                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-black ${isChanged ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'}`}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

