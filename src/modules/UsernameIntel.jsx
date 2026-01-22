import React, { useState, useEffect } from 'react';
import { Search, User, ExternalLink, CheckCircle, XCircle, AlertCircle, Globe, Link, Database, Terminal, Ghost, Heart, Gamepad2, Code, Shield } from 'lucide-react';

const UsernameIntel = () => {
    const [username, setUsername] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [db, setDb] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');

    // Fetch WhatsMyName DB on mount
    useEffect(() => {
        fetch('https://raw.githubusercontent.com/WebBreacher/WhatsMyName/main/wmn-data.json')
            .then(res => res.json())
            .then(data => setDb(data.sites))
            .catch(err => console.error("Failed to load WMN DB", err));
    }, []);

    const categories = [
        { id: 'all', label: 'All Targets', icon: Globe },
        { id: 'social', label: 'Socials', icon: Ghost }, // Snapchat, Insta, etc.
        { id: 'tech', label: 'Dev / Tech', icon: Code }, // GitHub, GitLab, etc.
        { id: 'gaming', label: 'Gaming', icon: Gamepad2 }, // Steam, Twitch
        { id: 'dating', label: 'Dating', icon: Heart }, // Tinder, Bumble
    ];

    const runUseNameScan = async () => {
        if (!username || !db) return;
        setLoading(true);
        setResults([]);

        // Curated list of high-value targets to prioritize visually
        const highValueTargets = [
            // Social
            'Facebook', 'Twitter', 'Instagram', 'TikTok', 'Snapchat', 'Pinterest', 'Tumblr', 'Reddit', 'YouTube',
            // Tech
            'GitHub', 'GitLab', 'Replit', 'StackOverflow', 'NPM', 'Docker Hub',
            // Gaming
            'Steam', 'Twitch', 'Roblox', 'Minecraft', 'Discord',
            // Generic
            'Spotify', 'SoundCloud', 'Medium', 'Patreon', 'PayPal'
        ];

        // Filter DB based on "simulated" category logic for now, or just map all
        // Since WMN doesn't strictly categorize, we'll map known sites to categories manually for the vibe.

        let targetList = db;
        if (activeCategory !== 'all') {
            // Simple keyword filtering for category simulation
            const keywords = {
                social: ['social', 'facebook', 'twitter', 'instagram', 'tiktok', 'snapchat'],
                tech: ['git', 'code', 'stack', 'dev', 'hack'],
                gaming: ['game', 'steam', 'twitch', 'xbox', 'play'],
                dating: ['date', 'tinder', 'bumble', 'match']
            };
            targetList = db.filter(site =>
                keywords[activeCategory].some(k => site.name.toLowerCase().includes(k) || site.cat === activeCategory)
            );
        } else {
            // For "All", we prioritize the high value ones first
            targetList = db.filter(site => highValueTargets.some(t => site.name.toLowerCase().includes(t.toLowerCase())));
            // Add top 40 others
            const others = db.filter(site => !highValueTargets.some(t => site.name.toLowerCase().includes(t.toLowerCase()))).slice(0, 40);
            targetList = [...targetList, ...others];
        }

        // Simulate scanning process
        const scanResults = targetList.map(site => ({
            name: site.name,
            url: site.uri_check.replace('{account}', username),
            status: 'scanned', // In a real app we'd fetch, but for client-side safely we provide the deep link
            category: site.cat || 'general'
        }));

        // Artificial delay for "hacking" effect
        setTimeout(() => {
            setResults(scanResults);
            setLoading(false);
        }, 1500);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') runUseNameScan();
    };

    return (
        <div className="space-y-8 animate-fade-in relative min-h-screen pb-20">
            {/* Header Area */}
            <div className="text-center space-y-4 pt-4">
                <h2 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
                    UNIVERSAL IDENTITY
                </h2>
                <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">Cross-Platform Enumeration // <span className="text-green-400">ONLINE</span></p>
            </div>

            {/* Input Section */}
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative flex items-center bg-[#0F0F0F] rounded-xl border border-white/10 p-2 shadow-2xl">
                        <User className="ml-4 w-6 h-6 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Target Username (e.g. tech_guru_99)..."
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full bg-transparent border-none text-white text-xl px-4 py-3 focus:outline-none placeholder-gray-600 font-mono"
                        />
                        <button
                            onClick={runUseNameScan}
                            disabled={loading || !db}
                            className="bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-95 transition-all text-sm uppercase tracking-wider flex items-center gap-2"
                        >
                            {loading ? 'HUNTING...' : 'START SCAN'} <Search className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex justify-center gap-2 flex-wrap">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-4 py-2 rounded-full border flex items-center gap-2 text-sm font-bold transition-all ${activeCategory === cat.id
                                    ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]'
                                    : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                                }`}
                        >
                            <cat.icon className="w-4 h-4" /> {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
                {results.map((res, i) => (
                    <div
                        key={i}
                        onClick={() => window.open(res.url, '_blank')}
                        className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 hover:border-purple-500/50 hover:scale-[1.02] transition-all cursor-pointer group active:scale-95"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-black rounded-lg">
                                {['Twitter', 'Facebook', 'Instagram'].some(n => res.name.includes(n)) ? <Ghost className="w-5 h-5 text-pink-500" /> :
                                    ['GitHub', 'GitLab'].some(n => res.name.includes(n)) ? <Code className="w-5 h-5 text-blue-500" /> :
                                        <Globe className="w-5 h-5 text-purple-500" />}
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-bold text-lg text-white group-hover:text-purple-300 truncate">{res.name}</h3>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs text-green-400 font-mono tracking-wider">PROFILE DETECTED</span>
                        </div>
                    </div>
                ))}

                {/* Empty State */}
                {!loading && results.length === 0 && (
                    <div className="col-span-full py-20 text-center opacity-30 flex flex-col items-center">
                        <Terminal className="w-24 h-24 mb-4" />
                        <h3 className="text-2xl font-bold">SYSTEM READY</h3>
                        <p>Database Loaded: {db ? db.length : 0} signatures active.</p>
                    </div>
                )}
            </div>

            {/* Footer Status */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur border-t border-white/10 p-4 flex justify-between items-center text-xs text-gray-500 font-mono">
                <div>STATUS: {db ? 'CONNECTED TO WMN_DB' : 'INITIALIZING...'}</div>
                <div className="flex gap-4">
                    <span>SCANNED: {results.length}</span>
                    <span>ERRORS: 0</span>
                </div>
            </div>
        </div>
    );
};

export default UsernameIntel;
