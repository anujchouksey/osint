import React, { useState, useEffect } from 'react';
import { Search, User, ExternalLink, CheckCircle, XCircle, AlertCircle, Globe, Link, Database, Terminal, Ghost, Heart, Gamepad2, Code, Shield, Download, Copy, Filter, Users, BarChart3, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { checkUsername, getCategoryForSite } from '../utils/osint';

const UsernameIntel = () => {
    const [username, setUsername] = useState('');
    const [bulkUsernames, setBulkUsernames] = useState('');
    const [isBulkMode, setIsBulkMode] = useState(false);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [db, setDb] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchFilter, setSearchFilter] = useState('');
    const [sortBy, setSortBy] = useState('name'); // name, category
    const [showStats, setShowStats] = useState(true);

    // Fetch WhatsMyName DB on mount
    useEffect(() => {
        fetch('https://raw.githubusercontent.com/WebBreacher/WhatsMyName/main/wmn-data.json')
            .then(res => res.json())
            .then(data => setDb(data.sites))
            .catch(err => console.error("Failed to load WMN DB", err));
    }, []);

    const categories = [
        { id: 'all', label: 'All Sites', icon: Globe, count: 0 },
        { id: 'social', label: 'Social Media', icon: Ghost, count: 0 },
        { id: 'tech', label: 'Dev & Tech', icon: Code, count: 0 },
        { id: 'gaming', label: 'Gaming', icon: Gamepad2, count: 0 },
        { id: 'dating', label: 'Dating', icon: Heart, count: 0 },
        { id: 'finance', label: 'Finance', icon: BarChart3, count: 0 },
    ];

    // Calculate category counts
    useEffect(() => {
        if (!db) return;
        const keywords = {
            social: ['social', 'facebook', 'twitter', 'instagram', 'tiktok', 'snapchat', 'linkedin', 'reddit'],
            tech: ['git', 'code', 'stack', 'dev', 'hack', 'npm', 'docker'],
            gaming: ['game', 'steam', 'twitch', 'xbox', 'play', 'roblox', 'discord'],
            dating: ['date', 'tinder', 'bumble', 'match', 'hinge'],
            finance: ['pay', 'cash', 'venmo', 'bank', 'crypto', 'coin']
        };

        categories.forEach(cat => {
            if (cat.id === 'all') {
                cat.count = db.length;
            } else {
                cat.count = db.filter(site =>
                    keywords[cat.id]?.some(k => site.name.toLowerCase().includes(k))
                ).length;
            }
        });
    }, [db]);



    const runUsernameScan = async () => {
        const usernamesToScan = isBulkMode
            ? bulkUsernames.split('\n').filter(u => u.trim())
            : [username];

        if (usernamesToScan.length === 0 || !db) return;

        setLoading(true);
        setResults([]); // Clear previous results

        // High-value targets for default "quick scan"
        const highValueTargets = [
            'Facebook', 'Twitter', 'Instagram', 'TikTok', 'GitHub', 'Reddit',
            'YouTube', 'Steam', 'Twitch', 'Pinterest', 'Spotify'
        ];

        let targetList = db;
        if (activeCategory !== 'all') {
            const keywords = {
                social: ['social', 'facebook', 'twitter', 'instagram', 'tiktok', 'snapchat', 'linkedin', 'reddit'],
                tech: ['git', 'code', 'stack', 'dev', 'hack', 'npm', 'docker'],
                gaming: ['game', 'steam', 'twitch', 'xbox', 'play', 'roblox', 'discord'],
                dating: ['date', 'tinder', 'bumble', 'match', 'hinge'],
                finance: ['pay', 'cash', 'venmo', 'bank', 'crypto', 'coin']
            };
            targetList = db.filter(site =>
                keywords[activeCategory]?.some(k => site.name.toLowerCase().includes(k))
            );
        } else {
            targetList = db.filter(site => highValueTargets.some(t => site.name.toLowerCase().includes(t.toLowerCase())));
            const others = db.filter(site => !highValueTargets.some(t => site.name.toLowerCase().includes(t.toLowerCase()))).slice(0, 40);
            targetList = [...targetList, ...others];
        }

        // Initialize Results with 'scanning' state
        const initialResults = [];
        for (const user of usernamesToScan) {
            initialResults.push(...targetList.map(site => ({
                username: user,
                name: site.name,
                url: site.uri_check.replace('{account}', user.trim()),
                status: 'scanning',
                category: getCategoryForSite(site.name)
            })));
        }
        setResults(initialResults);

        // Process in Batches
        const BATCH_SIZE = 5;

        for (const user of usernamesToScan) {
            for (let i = 0; i < targetList.length; i += BATCH_SIZE) {
                const batch = targetList.slice(i, i + BATCH_SIZE);
                const promises = batch.map(site => checkUsername(site, user));
                const outcomes = await Promise.all(promises);

                // Update State Incrementally
                setResults(prev => {
                    const newRes = [...prev];
                    outcomes.forEach(outcome => {
                        const idx = newRes.findIndex(r => r.name === outcome.name && r.username === outcome.username);
                        if (idx !== -1) newRes[idx] = outcome;
                    });
                    return newRes;
                });

                // Small delay to be polite
                await new Promise(r => setTimeout(r, 200));
            }
        }

        setLoading(false);
    };



    const exportToJSON = () => {
        const dataStr = JSON.stringify(results, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `username-scan-${Date.now()}.json`;
        link.click();
    };

    const exportToCSV = () => {
        const headers = ['Username', 'Platform', 'URL', 'Category', 'Status'];
        const rows = results.map(r => [r.username, r.name, r.url, r.category, r.status]);
        const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
        const dataBlob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `username-scan-${Date.now()}.csv`;
        link.click();
    };

    const copyAllURLs = () => {
        const urls = results.filter(r => r.status === 'found').map(r => r.url).join('\n');
        navigator.clipboard.writeText(urls);
    };

    const filteredResults = results
        .filter(r => searchFilter ? r.name.toLowerCase().includes(searchFilter.toLowerCase()) : true)
        .sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'category') return a.category.localeCompare(b.category);
            return 0;
        });

    const stats = {
        total: filteredResults.length,
        found: filteredResults.filter(r => r.status === 'found').length,
        categories: [...new Set(filteredResults.map(r => r.category))].length,
        usernames: [...new Set(filteredResults.map(r => r.username))].length
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isBulkMode) runUsernameScan();
    };

    return (
        <div className="space-y-8 animate-fade-in relative min-h-screen pb-20">
            {/* Header */}
            <div className="text-center space-y-4 pt-4">
                <h2 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
                    UNIVERSAL IDENTITY
                </h2>
                <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">
                    WhatsMyName Integration // <span className="text-green-400">{db ? `${db.length} Sites` : 'LOADING...'}</span>
                </p>
            </div>

            {/* Mode Toggle */}
            <div className="max-w-3xl mx-auto flex justify-center gap-2">
                <button
                    onClick={() => setIsBulkMode(false)}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${!isBulkMode
                        ? 'bg-primary text-white shadow-glow'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                    <User className="w-4 h-4 inline mr-2" />
                    Single
                </button>
                <button
                    onClick={() => setIsBulkMode(true)}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${isBulkMode
                        ? 'bg-primary text-white shadow-glow'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                    <Users className="w-4 h-4 inline mr-2" />
                    Bulk
                </button>
            </div>

            {/* Input Section */}
            <div className="max-w-3xl mx-auto space-y-6">
                {!isBulkMode ? (
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative flex items-center glass p-2">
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
                                onClick={runUsernameScan}
                                disabled={loading || !db}
                                className="bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-95 transition-all text-sm uppercase tracking-wider flex items-center gap-2"
                            >
                                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> SCANNING...</> : <><Search className="w-4 h-4" /> START SCAN</>}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative glass p-4">
                            <label className="block text-sm font-bold text-gray-400 mb-2">
                                <Users className="w-4 h-4 inline mr-2" />
                                Bulk Usernames (one per line)
                            </label>
                            <textarea
                                placeholder="username1&#10;username2&#10;username3"
                                value={bulkUsernames}
                                onChange={(e) => setBulkUsernames(e.target.value)}
                                rows={5}
                                className="w-full bg-black/50 border border-white/10 rounded-lg text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder-gray-600 font-mono text-sm"
                            />
                            <button
                                onClick={runUsernameScan}
                                disabled={loading || !db}
                                className="mt-3 w-full bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-95 transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                            >
                                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> SCANNING...</> : <><Search className="w-4 h-4" /> SCAN ALL</>}
                            </button>
                        </div>
                    </div>
                )}

                {/* Category Filters */}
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
                            {cat.count > 0 && <span className="text-xs opacity-60">({cat.count})</span>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Statistics Panel */}
            {results.length > 0 && (
                <div className="max-w-7xl mx-auto px-4">
                    <button
                        onClick={() => setShowStats(!showStats)}
                        className="w-full glass p-4 flex items-center justify-between hover:bg-white/10 transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <BarChart3 className="w-5 h-5 text-primary" />
                            <span className="font-bold">Scan Statistics</span>
                        </div>
                        {showStats ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>

                    {showStats && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div className="glass p-4 text-center">
                                <div className="text-3xl font-black text-primary">{stats.total}</div>
                                <div className="text-xs text-gray-400 mt-1">Total Results</div>
                            </div>
                            <div className="glass p-4 text-center">
                                <div className="text-3xl font-black text-green-400">{stats.found}</div>
                                <div className="text-xs text-gray-400 mt-1">Profiles Found</div>
                            </div>
                            <div className="glass p-4 text-center">
                                <div className="text-3xl font-black text-purple-400">{stats.categories}</div>
                                <div className="text-xs text-gray-400 mt-1">Categories</div>
                            </div>
                            <div className="glass p-4 text-center">
                                <div className="text-3xl font-black text-blue-400">{stats.usernames}</div>
                                <div className="text-xs text-gray-400 mt-1">Usernames</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Action Bar */}
            {results.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex gap-2 flex-1">
                        <input
                            type="text"
                            placeholder="Filter by platform name..."
                            value={searchFilter}
                            onChange={(e) => setSearchFilter(e.target.value)}
                            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="category">Sort by Category</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={exportToJSON}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" /> JSON
                        </button>
                        <button
                            onClick={exportToCSV}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" /> CSV
                        </button>
                        <button
                            onClick={copyAllURLs}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
                        >
                            <Copy className="w-4 h-4" /> Copy Found URLs
                        </button>
                    </div>
                </div>
            )}

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
                {filteredResults.map((res, i) => (
                    <div
                        key={i}
                        onClick={() => window.open(res.url, '_blank')}
                        className={`glass p-4 border transition-all cursor-pointer group active:scale-95 ${res.status === 'found' ? 'border-green-500/30 hover:bg-green-500/10' :
                            res.status === 'not_found' ? 'border-white/5 hover:bg-white/5 opacity-60' :
                                res.status === 'scanning' ? 'border-primary/30 animate-pulse' :
                                    'border-red-500/30'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-black rounded-lg">
                                {res.category === 'social' && <Ghost className="w-5 h-5 text-pink-500" />}
                                {res.category === 'tech' && <Code className="w-5 h-5 text-blue-500" />}
                                {res.category === 'gaming' && <Gamepad2 className="w-5 h-5 text-green-500" />}
                                {res.category === 'dating' && <Heart className="w-5 h-5 text-red-500" />}
                                {res.category === 'finance' && <BarChart3 className="w-5 h-5 text-yellow-500" />}
                                {res.category === 'general' && <Globe className="w-5 h-5 text-purple-500" />}
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-bold text-lg text-white group-hover:text-purple-300 truncate">{res.name}</h3>
                        {isBulkMode && <div className="text-xs text-gray-500 mt-1">@{res.username}</div>}
                        <div className="flex items-center gap-2 mt-2">
                            {res.status === 'found' && (
                                <>
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-xs text-green-400 font-mono tracking-wider">FOUND</span>
                                </>
                            )}
                            {res.status === 'not_found' && (
                                <span className="text-xs text-gray-500 font-mono tracking-wider">NOT FOUND</span>
                            )}
                            {res.status === 'scanning' && (
                                <span className="text-xs text-primary font-mono tracking-wider">SCANNING...</span>
                            )}
                            {res.status === 'error' && (
                                <span className="text-xs text-red-500 font-mono tracking-wider">ERROR ({res.error || 'Check Manually'})</span>
                            )}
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
            <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur border-t border-white/10 p-4 flex justify-between items-center text-xs text-gray-500 font-mono z-50">
                <div>STATUS: {db ? `CONNECTED TO WMN_DB (${db.length} sites)` : 'INITIALIZING...'}</div>
                <div className="flex gap-4">
                    <span>SCANNED: {results.length}</span>
                    <span>FOUND: {stats.found}</span>
                </div>
            </div>
        </div>
    );
};

export default UsernameIntel;
