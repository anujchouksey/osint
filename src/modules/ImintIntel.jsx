import React, { useState } from 'react';
import { Image, Camera, Search, ExternalLink, Eye } from 'lucide-react';

const ImintIntel = () => {
    const [imageUrl, setImageUrl] = useState('');

    const engines = [
        { name: 'Google Lens', url: (u) => `https://images.google.com/searchbyimage?image_url=${encodeURIComponent(u)}&client=app`, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { name: 'Yandex Images', url: (u) => `https://yandex.com/images/search?rpt=imageview&url=${encodeURIComponent(u)}`, color: 'text-red-500', bg: 'bg-red-500/10' },
        { name: 'TinEye', url: (u) => `https://tineye.com/search?url=${encodeURIComponent(u)}`, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { name: 'Bing Visual', url: (u) => `https://www.bing.com/images/search?view=detailv2&iss=sbi&form=SBIHMP&sbisrc=UrlPaste&q=imgurl:${encodeURIComponent(u)}`, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold">Image Intelligence (IMINT)</h2>
                <p className="text-gray-400">Perform reverse image searches across multiple engines to locate sources, profiles, and metadata.</p>
            </div>

            <div className="bg-surface border border-white/10 rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
                <div className="flex flex-col gap-6">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Paste Image Address (URL) here..."
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full bg-background border border-white/20 rounded-xl px-5 py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white text-lg transition-all"
                        />
                        <Camera className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
                        {imageUrl && (
                            <button
                                onClick={() => setImageUrl('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {imageUrl && (
                        <div className="flex justify-center my-4">
                            <img src={imageUrl} alt="Preview" className="max-h-48 rounded-lg border border-white/10 shadow-lg object-contain" onError={(e) => e.target.style.display = 'none'} />
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {engines.map((engine) => (
                            <a
                                key={engine.name}
                                href={imageUrl ? engine.url(imageUrl.trim()) : '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center justify-between p-4 rounded-xl border border-white/10 transition-all ${imageUrl ? 'hover:scale-[1.02] hover:border-white/30 cursor-pointer' : 'opacity-50 cursor-not-allowed'} ${engine.bg}`}
                            >
                                <div className="flex items-center gap-3">
                                    <Search className={`w-5 h-5 ${engine.color}`} />
                                    <span className="font-bold text-white">{engine.name}</span>
                                </div>
                                <ExternalLink className="w-4 h-4 text-gray-400" />
                            </a>
                        ))}
                    </div>

                    <div className="text-xs text-center text-gray-500 mt-2">
                        <Eye className="w-3 h-3 inline mr-1" />
                        Privacy Note: Images are sent directly to the respective search engines.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImintIntel;
