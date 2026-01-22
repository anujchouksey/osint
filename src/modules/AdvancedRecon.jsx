import React, { useState } from 'react';
import { Search, Globe, FileText, Share2, Users, Database, Shield } from 'lucide-react';

const AdvancedRecon = () => {
    const [domain, setDomain] = useState('');
    const [username, setUsername] = useState('');
    const [activeTab, setActiveTab] = useState('domain'); // domain, user

    const dorks = {
        photon: [
            { name: "Public Emails", query: (d) => `site:${d} intext:@${d}` },
            { name: "PHP Parameters", query: (d) => `site:${d} ext:php inurl:?` },
            { name: "Subdomains (Passive)", query: (d) => `site:*.${d} -www` },
            { name: "Login Portals", query: (d) => `site:${d} inurl:login OR inurl:admin` },
        ],
        metagoofil: [
            { name: "PDF Documents", query: (d) => `site:${d} ext:pdf` },
            { name: "Office Docs (DOCX)", query: (d) => `site:${d} ext:docx OR ext:doc` },
            { name: "Excel Spreadsheets", query: (d) => `site:${d} ext:xlsx OR ext:xls` },
            { name: "Presentations", query: (d) => `site:${d} ext:pptx OR ext:ppt` },
            { name: "Config Files", query: (d) => `site:${d} ext:xml OR ext:conf OR ext:cnf OR ext:reg OR ext:inf OR ext:rdp OR ext:cfg OR ext:txt OR ext:ora OR ext:ini` },
        ],
        social: [
            { name: "Linkedin Profiles", query: (d) => `site:linkedin.com "${d}"` },
            { name: "Twitter Mentions", query: (d) => `site:twitter.com "${d}"` },
            { name: "Facebook Pages", query: (d) => `site:facebook.com "${d}"` },
        ]
    };

    const handleSearch = (query) => {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
    };

    const runMaigretSimulation = () => {
        // Simulates Maigret by checking top social sites
        const sites = [
            `https://www.instagram.com/${username}/`,
            `https://twitter.com/${username}`,
            `https://www.facebook.com/${username}`,
            `https://www.reddit.com/user/${username}`,
            `https://github.com/${username}`,
            `https://www.pinterest.com/${username}/`,
            `https://soundcloud.com/${username}`,
            `https://www.tiktok.com/@${username}`,
            `https://vimeo.com/${username}`,
            `https://medium.com/@${username}`
        ];

        // Notice: Opening too many tabs might be blocked by browser popup blockers
        // We will open 5 for now to show functionality
        sites.slice(0, 5).forEach(url => window.open(url, '_blank'));
    };

    return (
        <div className="space-y-8 animate-fade-in">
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
                <div className="bg-surface border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto shadow-2xl">
                    <div className="flex gap-4 mb-8">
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
                    </div>

                    {domain && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Photon Module */}
                            <div className="bg-background/50 p-4 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                                    <Share2 className="w-4 h-4" /> Photon (Extraction)
                                </h3>
                                <div className="space-y-2">
                                    {dorks.photon.map((dork, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSearch(dork.query(domain))}
                                            className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors flex justify-between group"
                                        >
                                            {dork.name}
                                            <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Metagoofil Module */}
                            <div className="bg-background/50 p-4 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-yellow-400 mb-4 flex items-center gap-2">
                                    <FileText className="w-4 h-4" /> Metagoofil (Files)
                                </h3>
                                <div className="space-y-2">
                                    {dorks.metagoofil.map((dork, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSearch(dork.query(domain))}
                                            className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors flex justify-between group"
                                        >
                                            {dork.name}
                                            <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Social Graph */}
                            <div className="bg-background/50 p-4 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-purple-400 mb-4 flex items-center gap-2">
                                    <Users className="w-4 h-4" /> Social Graph
                                </h3>
                                <div className="space-y-2">
                                    {dorks.social.map((dork, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSearch(dork.query(domain))}
                                            className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors flex justify-between group"
                                        >
                                            {dork.name}
                                            <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Threat Intel (Censys/GreyNoise) */}
                            <div className="bg-background/50 p-4 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-red-500 mb-4 flex items-center gap-2">
                                    <Shield className="w-4 h-4" /> Threat Intel
                                </h3>
                                <div className="space-y-2">
                                    <button
                                        onClick={() => window.open(`https://search.censys.io/search?resource=hosts&q=${domain}`, '_blank')}
                                        className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors flex justify-between group"
                                    >
                                        Censys Host Search
                                        <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                    <button
                                        onClick={() => window.open(`https://viz.greynoise.io/query?gnql=${domain}`, '_blank')}
                                        className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors flex justify-between group"
                                    >
                                        GreyNoise Analysis
                                        <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'user' && (
                <div className="bg-surface border border-white/10 rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
                    <div className="flex gap-4 mb-8">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Enter Username (e.g. johndoe)"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-background border border-white/20 rounded-xl px-5 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white transition-all"
                            />
                            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                    </div>

                    {username && (
                        <div className="space-y-6">
                            <div className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-xl text-center">
                                <h3 className="text-xl font-bold text-purple-400 mb-2">Maigret / Social-Analyzer Simulation</h3>
                                <p className="text-gray-400 text-sm mb-6">
                                    Initiate a mass-search for this username across top social networks.
                                    (Note: This requires enabling pop-ups for this site).
                                </p>
                                <button
                                    onClick={runMaigretSimulation}
                                    className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-purple-500/25"
                                >
                                    Start Mass Scan (Top 10)
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <a
                                    href={`https://www.google.com/search?q=inurl:${username}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-4 bg-background border border-white/10 rounded-xl hover:border-white/30 transition-all flex justify-between items-center"
                                >
                                    <span className="text-gray-300">Google Index Search</span>
                                    <Search className="w-4 h-4 text-gray-500" />
                                </a>
                                <a
                                    href={`https://haveibeenpwned.com/account/${username}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-4 bg-background border border-white/10 rounded-xl hover:border-white/30 transition-all flex justify-between items-center"
                                >
                                    <span className="text-gray-300">Breach Check</span>
                                    <Search className="w-4 h-4 text-gray-500" />
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdvancedRecon;
