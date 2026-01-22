import React, { useState } from 'react';
import { Search, User, ExternalLink, CheckCircle, XCircle, AlertCircle, Globe, Link } from 'lucide-react';

const UsernameIntel = () => {
    const [username, setUsername] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    // Platforms Configuration
    // Type 'api': client-side fetch (subject to CORS).
    // Type 'link': manual verification link (no fetch).
    const platforms = [
        { name: 'GitHub', url: 'https://github.com/', type: 'api', apiUrl: 'https://api.github.com/users/', domain: 'github.com' },
        { name: 'Reddit', url: 'https://reddit.com/user/', type: 'api', apiUrl: 'https://www.reddit.com/user/', suffix: '/about.json', domain: 'reddit.com' },
        { name: 'GitLab', url: 'https://gitlab.com/', type: 'link', domain: 'gitlab.com' },
        { name: 'Twitter (X)', url: 'https://x.com/', type: 'link', domain: 'x.com' },
        { name: 'Instagram', url: 'https://instagram.com/', type: 'link', domain: 'instagram.com' },
        { name: 'Facebook', url: 'https://facebook.com/', type: 'link', domain: 'facebook.com' },
        { name: 'PayPal', url: 'https://paypal.me/', type: 'link', domain: 'paypal.me' },
        { name: 'Pinterest', url: 'https://pinterest.com/', type: 'link', domain: 'pinterest.com' },
        { name: 'Tumblr', url: 'https://', prefix: true, suffix: '.tumblr.com', type: 'link', domain: 'tumblr.com' },
        { name: 'Snapchat', url: 'https://www.snapchat.com/add/', type: 'link', domain: 'snapchat.com' },
    ];

    const checkUsername = async () => {
        if (!username) return;
        setLoading(true);
        setResults([]);

        const newResults = await Promise.all(platforms.map(async (platform) => {
            let status = 'manual_check'; // Default for non-API platforms
            let link = '';

            // Construct URL logic
            if (platform.prefix) {
                link = `${platform.url}${username}${platform.suffix || ''}`;
            } else {
                link = `${platform.url}${username}`;
            }

            // Try API check if permited
            if (platform.type === 'api') {
                try {
                    const apiUrl = platform.suffix
                        ? `${platform.apiUrl}${username}${platform.suffix}`
                        : `${platform.apiUrl}${username}`;

                    const res = await fetch(apiUrl);
                    if (res.status === 200) status = 'found';
                    else if (res.status === 404) status = 'not_found';
                    else status = 'error';
                } catch (e) {
                    status = 'error'; // Likely CORS or network error
                }
            }

            return { ...platform, status, link };
        }));

        setResults(newResults);
        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') checkUsername();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Search Input */}
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Enter Username (e.g. johndoe)"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-gray-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
                <button
                    onClick={checkUsername}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
                >
                    {loading ? 'Scanning...' : 'Search User'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map((result, index) => (
                    <div key={index} className="bg-surface border border-white/10 rounded-xl p-4 flex items-center justify-between group hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg 
                ${result.status === 'found' ? 'bg-green-500/20 text-green-500' :
                                    result.status === 'not_found' ? 'bg-red-500/20 text-red-500' :
                                        'bg-white/5 text-gray-400'}`}>
                                {result.status === 'found' && <CheckCircle className="w-5 h-5" />}
                                {result.status === 'not_found' && <XCircle className="w-5 h-5" />}
                                {result.status === 'manual_check' && <Link className="w-5 h-5" />}
                                {result.status === 'error' && <AlertCircle className="w-5 h-5" />}
                            </div>
                            <div className="overflow-hidden">
                                <h3 className="font-medium text-white truncate w-32">{result.name}</h3>
                                <span className="text-xs text-gray-500 capitalize">
                                    {result.status === 'manual_check' ? 'Link Ready' : result.status.replace('_', ' ')}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <a
                                href={`https://google.com/search?q=site:${result.domain} "${username}"`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                title={`Deep Search ${result.name}`}
                            >
                                <Search className="w-4 h-4" />
                            </a>
                            <a
                                href={result.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                title="Open Profile"
                            >
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {!loading && results.length === 0 && (
                <>
                    <div className="text-center text-gray-500 py-10">
                        Enter a username to check availability across platforms.
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/10 text-center">
                        <p className="text-gray-400 text-sm mb-4">Need deeper analysis?</p>
                        <div className="flex justify-center gap-4">
                            <a
                                href={`https://whatsmyname.app/?q=${username}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-xl transition-all border border-green-500/20"
                            >
                                <Search className="w-4 h-4" />
                                Check WhatsMyName.app
                            </a>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default UsernameIntel;
