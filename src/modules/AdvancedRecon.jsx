import React, { useState } from 'react';
import { Search, Globe, FileText, Share2, Users, Database, Shield, Loader2, Download, AlertTriangle, ExternalLink } from 'lucide-react';
import { fetchSubdomains, crawlPage, checkUsername, getCategoryForSite } from '../utils/osint';

const AdvancedRecon = () => {
    const [domain, setDomain] = useState('');
    const [username, setUsername] = useState('');
    const [activeTab, setActiveTab] = useState('domain'); // domain, user
    const [loading, setLoading] = useState(false);

    // Domain Intel State
    const [subdomains, setSubdomains] = useState([]);
    const [crawledData, setCrawledData] = useState({ emails: [], files: [] });

    // Maigret State
    const [maigretResults, setMaigretResults] = useState([]);

    const dorks = {
        photon: [
            { name: "Public Emails", query: (d) => `site:${d} intext:@${d}` },
            { name: "PHP Parameters", query: (d) => `site:${d} ext:php inurl:?` },
            { name: "Login Portals", query: (d) => `site:${d} inurl:login OR inurl:admin` },
        ],
        metagoofil: [
            { name: "PDF Documents", query: (d) => `site:${d} ext:pdf` },
            { name: "Office Docs (DOCX)", query: (d) => `site:${d} ext:docx OR ext:doc` },
            { name: "Excel Spreadsheets", query: (d) => `site:${d} ext:xlsx OR ext:xls` },
            { name: "Config Files", query: (d) => `site:${d} ext:xml OR ext:conf OR ext:env` },
        ]
    };

    const handleSearch = (query) => {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
    };

    const runDomainIntel = async () => {
        if (!domain) return;
        setLoading(true);
        setSubdomains([]);
        setCrawledData({ emails: [], files: [] });

        // 1. Passive Subdomain Enumeration (crt.sh)
        const subs = await fetchSubdomains(domain);
        setSubdomains(subs);

        // 2. Active Crawl (Proxied)
        // Try https://domain and https://www.domain
        const target = domain.startsWith('http') ? domain : `https://${domain}`;
        const crawlRes = await crawlPage(target);
        setCrawledData(crawlRes);

        setLoading(false);
    };

    const runMaigretSimulation = async () => {
        if (!username) return;
        setLoading(true);
        setMaigretResults([]);

        // High Value Targets for Dossier
        const targets = [
            { name: 'Instagram', uri_check: 'https://www.instagram.com/{account}/', e_code: 404, e_string: 'Page Not Found' },
            { name: 'Twitter', uri_check: 'https://twitter.com/{account}', e_code: 404, e_string: 'This account doesn\'t exist' },
            { name: 'Facebook', uri_check: 'https://www.facebook.com/{account}', e_code: 404, e_string: 'This content isn\'t available right now' },
            { name: 'GitHub', uri_check: 'https://github.com/{account}', e_code: 404, e_string: 'Not Found' },
            { name: 'Reddit', uri_check: 'https://www.reddit.com/user/{account}', e_code: 404, e_string: 'page not found' },
            { name: 'TikTok', uri_check: 'https://www.tiktok.com/@{account}', e_code: 404, e_string: 'Couldn\'t find this account' },
            { name: 'Pinterest', uri_check: 'https://www.pinterest.com/{account}/', e_code: 404, e_string: 'Page not found' },
            { name: 'SoundCloud', uri_check: 'https://soundcloud.com/{account}', e_code: 404, e_string: 'We can\'t find that user' },
            { name: 'Steam', uri_check: 'https://steamcommunity.com/id/{account}', e_code: 0, m_string: 'Steam Community ::' },
            { name: 'Twitch', uri_check: 'https://m.twitch.tv/{account}', e_code: 404, e_string: 'content not found' },
            { name: 'Spotify', uri_check: 'https://open.spotify.com/user/{account}', e_code: 404, e_string: 'Page not found' },
            { name: 'Medium', uri_check: 'https://medium.com/@{account}', e_code: 404, e_string: '404' },
            { name: 'Vimeo', uri_check: 'https://vimeo.com/{account}', e_code: 404, e_string: 'Page not found' },
            { name: 'Patreon', uri_check: 'https://www.patreon.com/{account}', e_code: 404, e_string: '404' },
            { name: 'About.me', uri_check: 'https://about.me/{account}', e_code: 404, e_string: 'page not found' }
        ];

        const results = [];
        for (const site of targets) {
            // Update UI incrementally? We can't really with simple state unless we concat.
            // Let's do batch or sequential for better UI feedback
            const res = await checkUsername(site, username);
            results.push(res);
            setMaigretResults([...results]);
            await new Promise(r => setTimeout(r, 100)); // Visual delay
        }
        setLoading(false);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <Database className="w-8 h-8 text-cyan-500" />
                    Advanced Reconnaissance
                </h2>
                <p className="text-gray-400">Advanced Passive Intelligence emulating Photon, Metagoofil, and Maigret.</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-8">
                <div className="bg-surface border border-white/10 rounded-xl p-1 flex gap-2">
                    <button
                        onClick={() => setActiveTab('domain')}
                        className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'domain' ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        Domain Intel (Photon/Metagoofil)
                    </button>
                    <button
                        onClick={() => setActiveTab('user')}
                        className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'user' ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        User Dossier (Maigret)
                    </button>
                </div>
            </div>

            {activeTab === 'domain' && (
                <div className="bg-surface border border-white/10 rounded-2xl p-8 max-w-6xl mx-auto shadow-2xl space-y-8">
                    {/* Input */}
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Enter Target Domain (e.g. tesla.com)"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                className="w-full bg-background border border-white/20 rounded-xl px-5 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-white transition-all"
                            />
                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                        <button
                            onClick={runDomainIntel}
                            disabled={loading || !domain}
                            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Search />}
                            RUN RECON
                        </button>
                    </div>

                    {/* Results Area */}
                    {(subdomains.length > 0 || crawledData.emails.length > 0 || crawledData.files.length > 0) && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Photon Results */}
                            <div className="glass p-6 rounded-xl border-l-4 border-cyan-500">
                                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                    <Share2 className="text-cyan-400" /> Subdomains ({subdomains.length})
                                </h3>
                                <div className="h-64 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                                    {subdomains.map((sub, i) => (
                                        <div key={i} className="text-xs font-mono text-gray-300 hover:text-white truncate py-1 border-b border-white/5">
                                            {sub}
                                        </div>
                                    ))}
                                    {subdomains.length === 0 && <div className="text-gray-500 italic">No subdomains found via passive scan.</div>}
                                </div>
                            </div>

                            {/* Crawl Results (Emails) */}
                            <div className="glass p-6 rounded-xl border-l-4 border-purple-500">
                                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                    <Users className="text-purple-400" /> Emails Extracted ({crawledData.emails.length})
                                </h3>
                                <div className="h-64 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                                    {crawledData.emails.map((email, i) => (
                                        <div key={i} className="text-xs font-mono text-gray-300 hover:text-white truncate py-1 border-b border-white/5">
                                            {email}
                                        </div>
                                    ))}
                                    {crawledData.emails.length === 0 && <div className="text-gray-500 italic">No emails found on landing page.</div>}
                                </div>
                            </div>

                            {/* Metagoofil Results (Files) */}
                            <div className="glass p-6 rounded-xl border-l-4 border-yellow-500">
                                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                    <FileText className="text-yellow-400" /> Files Found ({crawledData.files.length})
                                </h3>
                                <div className="h-64 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                                    {crawledData.files.map((file, i) => (
                                        <a href={file} target="_blank" rel="noopener noreferrer" key={i} className="block text-xs font-mono text-blue-400 hover:underline truncate py-1 border-b border-white/5">
                                            {file.split('/').pop()} <ExternalLink className="inline w-3 h-3 ml-1" />
                                        </a>
                                    ))}
                                    {crawledData.files.length === 0 && <div className="text-gray-500 italic">No documents linked on landing page.</div>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Dork Fallback */}
                    <div className="glass p-6 rounded-xl">
                        <h3 className="font-bold text-gray-400 mb-4 border-b border-white/10 pb-2">DEEP SEARCH (Google Dorks)</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {dorks.photon.map((d, i) => (
                                <button key={i} onClick={() => handleSearch(d.query(domain))} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-left flex justify-between items-center group transition-all">
                                    {d.name} <Search className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                                </button>
                            ))}
                            {dorks.metagoofil.map((d, i) => (
                                <button key={i} onClick={() => handleSearch(d.query(domain))} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-left flex justify-between items-center group transition-all">
                                    {d.name} <Search className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'user' && (
                <div className="bg-surface border border-white/10 rounded-2xl p-8 max-w-5xl mx-auto shadow-2xl">
                    <div className="flex gap-4 mb-8">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Enter Username for Dossier (e.g. johndoe)"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-background border border-white/20 rounded-xl px-5 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white transition-all"
                            />
                            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                        <button
                            onClick={runMaigretSimulation}
                            disabled={loading || !username}
                            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Search />}
                            BUILD DOSSIER
                        </button>
                    </div>

                    {maigretResults.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Profile Card */}
                            <div className="glass p-6 rounded-xl flex flex-col items-center text-center border-t-4 border-purple-500">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-4xl font-bold mb-4 shadow-xl">
                                    {username.substring(0, 2).toUpperCase()}
                                </div>
                                <h2 className="text-2xl font-bold">{username}</h2>
                                <p className="text-gray-400 text-sm mb-4">Target Profile Dossier</p>
                                <div className="w-full bg-white/5 rounded-lg p-3 text-left space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Accounts Found</span>
                                        <span className="font-bold text-green-400">{maigretResults.filter(r => r.status === 'found').length}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Confidence</span>
                                        <span className="font-bold text-yellow-400">High</span>
                                    </div>
                                </div>
                            </div>

                            {/* Accounts List */}
                            <div className="md:col-span-2 space-y-4">
                                <h3 className="font-bold text-gray-400 pl-2">DETECTED ACCOUNTS</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {maigretResults.filter(r => r.status === 'found').map((res, i) => (
                                        <a
                                            key={i}
                                            href={res.url}
                                            target="_blank"
                                            rel="noopener rounded"
                                            className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 hover:border-green-500/50 transition-all group"
                                        >
                                            <div className="p-2 bg-black rounded-lg">
                                                {res.category === 'social' && <Users className="w-4 h-4 text-pink-500" />}
                                                {res.category === 'tech' && <Share2 className="w-4 h-4 text-blue-500" />}
                                                {res.category === 'gaming' && <Globe className="w-4 h-4 text-green-500" />}
                                                {res.category === 'general' && <Globe className="w-4 h-4 text-gray-500" />}
                                            </div>
                                            <div className="overflow-hidden">
                                                <div className="font-bold text-sm text-gray-200 group-hover:text-white">{res.name}</div>
                                                <div className="text-xs text-green-500/70 font-mono truncate">{res.url}</div>
                                            </div>
                                            <ExternalLink className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    ))}
                                    {maigretResults.filter(r => r.status === 'found').length === 0 && !loading && (
                                        <div className="col-span-full text-center py-10 text-gray-500">No profiles found in the designated target list.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdvancedRecon;
