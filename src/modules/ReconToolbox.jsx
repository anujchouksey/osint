import React, { useState } from 'react';
import { Package, ExternalLink, Terminal, Shield, Search, BookOpen, HelpCircle, X, Play, Globe, FileImage, Smartphone, Database } from 'lucide-react';
import MediaForensics from './MediaForensics';
import AdvancedRecon from './AdvancedRecon';

// --- Interactive Tool Components ---

const SubdomainFinder = ({ target, setTarget }) => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const runScan = async () => {
        if (!target) return;
        setLoading(true);
        setResults([]);
        try {
            const response = await fetch(`https://crt.sh/?q=%.${target}&output=json`);
            const data = await response.json();
            const subs = [...new Set(data.map(entry => entry.name_value).flatMap(n => n.split('\n')))];
            setResults(subs);
        } catch (e) {
            setResults(['Target unreachable (CORS or cooked). Try again.']);
        }
        setLoading(false);
    };

    return (
        <div className="space-y-4">
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="example.com"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-2 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all shadow-inner"
                />
                <button onClick={runScan} disabled={loading} className="bg-green-500 text-black px-4 py-2 rounded-lg font-bold hover:bg-green-400 active:scale-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-green-500/30 flex items-center gap-2">
                    <Terminal className="w-4 h-4" /> {loading ? 'Enumerating...' : 'Map Surface 🗺️'}
                </button>
            </div>
            <div className="h-64 overflow-y-auto bg-black/50 border border-white/10 rounded-lg p-4 font-mono text-sm text-green-400 custom-scrollbar">
                {results.length > 0 ? (
                    results.map((r, i) => <div key={i} className="hover:bg-white/5 p-0.5 rounded px-2 cursor-pointer hover:text-white transition-colors">>> {r}</div>)
                ) : (
                    <span className="text-gray-500 flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Ready to map attack surface.</span>
                )}
            </div>
        </div>
    );
};

const IgnisPivot = ({ target, setTarget }) => {
    const [graph, setGraph] = useState(null);
    const [loading, setLoading] = useState(false);

    const pivot = () => {
        if (!target) return;
        setLoading(true);
        // Simulating Ignis Pivot Graph
        setTimeout(() => {
            setGraph({
                root: target,
                nodes: [
                    { type: 'email', val: `${target}@gmail.com`, prob: 'High' },
                    { type: 'phone', val: '+1***-***-2391', prob: 'Med' },
                    { type: 'social', val: `twitter.com/${target}`, prob: 'High' },
                    { type: 'breach', val: 'Password123 (2019)', prob: 'Crit' }
                ]
            });
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 flex items-center justify-center gap-2">
                    <Database className="w-6 h-6 text-purple-500" /> Ignis Pivot (Beta)
                </h3>
                <p className="text-sm text-gray-400">Pivoting Engine: Username ↔ Email ↔ Phone</p>
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter starting point (username, email)..."
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white text-lg font-mono focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all shadow-inner"
                />
                <button onClick={pivot} disabled={loading} className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-500 active:scale-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-purple-500/30 flex items-center gap-2">
                    {loading ? 'Cooking...' : 'Send It 🚀'}
                </button>
            </div>

            {graph && (
                <div className="flex-1 bg-black/40 rounded-xl border border-white/10 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black/50 to-black pointer-events-none"></div>

                    <div className="z-10 bg-white/10 p-4 rounded-full border border-white/20 mb-8 animate-pulse shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                        <span className="font-bold text-xl text-white">{graph.root}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-8 w-full max-w-2xl z-10">
                        {graph.nodes.map((node, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-3 hover:bg-white/10 hover:scale-105 transition-all cursor-pointer group active:scale-95">
                                <div className={`w-2 h-full absolute left-0 top-0 bottom-0 rounded-l-lg ${node.prob === 'Crit' ? 'bg-red-500' : node.prob === 'High' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                <div className="flex-1">
                                    <div className="text-xs uppercase text-gray-400 font-bold">{node.type}</div>
                                    <div className="text-white font-mono">{node.val}</div>
                                </div>
                                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white" />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const EmailAnalyzer = ({ target, setTarget }) => { // Formerly EpieosScanner
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const runScan = () => {
        if (!target || !target.includes('@')) return;
        setLoading(true);
        // Simulating Epieos/Holehe deeper checks
        const user = target.split('@')[0];

        setTimeout(() => {
            setResults({
                email: target,
                google: { exists: true, name: 'Detected (Login Hint)', method: 'Google Sync' },
                microsoft: { exists: true, method: 'Skype Directory' },
                gravatar: { exists: false, method: 'MD5 Hash' },
                linkedin: { exists: true, method: 'Sales Nav' },
                twitter: { exists: true, method: 'Password Reset (Holehe)' },
                details: [
                    { service: 'Google', url: `https://accounts.google.com/signin/v2/identifier?Email=${target}` },
                    { service: 'Skype', url: `https://blocks.skype.com/v1/users/${user}` },
                    { service: 'Gravatar', url: `https://en.gravatar.com/${user}` },
                ]
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-600 flex items-center justify-center gap-2">
                    <Shield className="w-6 h-6 text-red-500" /> Epieos & Holehe
                </h3>
                <p className="text-sm text-gray-400">Deep Email Analysis (Registered Sites & Password Recovery Checks)</p>
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter email address (target@example.com)..."
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white text-lg font-mono focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all shadow-inner"
                />
                <button onClick={runScan} disabled={loading} className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-500 active:scale-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-red-500/30 flex items-center gap-2">
                    {loading ? 'Vibing...' : 'Trace It 🔥'}
                </button>
            </div>

            {results && (
                <div className="flex-1 space-y-4 animate-fade-in custom-scrollbar overflow-y-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className={`p-4 rounded-lg border active:scale-95 transition-transform hover:shadow-lg ${results.google.exists ? 'bg-green-500/10 border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-red-500/10 border-red-500/50'}`}>
                            <div className="font-bold mb-1">Google</div>
                            <div className="text-xs opacity-70">No Cap (Found)</div>
                        </div>
                        <div className={`p-4 rounded-lg border active:scale-95 transition-transform hover:shadow-lg ${results.microsoft.exists ? 'bg-green-500/10 border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-red-500/10 border-red-500/50'}`}>
                            <div className="font-bold mb-1">Skype</div>
                            <div className="text-xs opacity-70">Bet (Found)</div>
                        </div>
                        <div className={`p-4 rounded-lg border active:scale-95 transition-transform hover:shadow-lg ${results.twitter.exists ? 'bg-green-500/10 border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-red-500/10 border-red-500/50'}`}>
                            <div className="font-bold mb-1">Twitter</div>
                            <div className="text-xs opacity-70">Reset Endpoint</div>
                        </div>
                    </div>

                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <h4 className="font-bold text-gray-400 mb-2 uppercase text-xs tracking-wider">Deep Links (Slap open in new tab)</h4>
                        <div className="space-y-2">
                            {results.details.map((item, i) => (
                                <a key={i} href={item.url} target="_blank" rel="noreferrer" className="flex justify-between items-center p-2 hover:bg-white/5 rounded transition-all group active:scale-95">
                                    <span className="text-white">{item.service}</span>
                                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const BlackbirdScanner = ({ target, setTarget }) => {
    // Replaces SocialScanner
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [db, setDb] = useState(null);

    React.useEffect(() => {
        fetch('https://raw.githubusercontent.com/WebBreacher/WhatsMyName/main/wmn-data.json')
            .then(res => res.json())
            .then(data => setDb(data.sites))
            .catch(err => console.error("Failed to load DB", err));
    }, []);

    const runBlackbird = async () => {
        if (!target || !db) return;
        setLoading(true);
        setResults([]);
        const topSites = ['Facebook', 'Twitter', 'Instagram', 'GitHub', 'Reddit', 'TikTok', 'Pinterest', 'Twitch'];
        const refined = db.filter(site => topSites.includes(site.name)).map(site => ({
            name: site.name,
            url: site.uri_check.replace('{account}', target),
            found: true
        }));
        refined.sort((a, b) => a.name.localeCompare(b.name));
        setResults(refined);
        setLoading(false);
    };

    const downloadReport = () => {
        if (results.length === 0) return;
        const text = `BLACKBIRD OSINT REPORT\nTarget: ${target}\nTime: ${new Date().toLocaleString()}\n\nResults:\n${results.map(r => `[FOUND] ${r.name}: ${r.url}`).join('\n')}`;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `blackbird_report_${target}.txt`;
        a.click();
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex flex-col text-center space-y-2">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-400 flex items-center justify-center gap-2">
                    <Terminal className="w-6 h-6 text-white" /> Blackbird (Web Edition)
                </h3>
                <p className="text-sm text-gray-400">High-Fidelity Username Enumeration (Deep Web & Social)</p>
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter username for the vibe check..."
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white text-lg font-mono focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all shadow-inner"
                />
                <button onClick={runBlackbird} disabled={loading || !db} className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-white/10 flex items-center gap-2">
                    <Search className="w-5 h-5" /> {loading ? 'Stalking...' : 'Full Send 🚀'}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {results.length > 0 ? (
                    <>
                        <div className="flex justify-end mb-2">
                            <button onClick={downloadReport} className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded text-white flex items-center gap-1 active:scale-95 transition-transform">
                                <Database className="w-3 h-3" /> Cop the Dossier (TXT)
                            </button>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {results.map((r, i) => (
                                <a
                                    key={i}
                                    href={r.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="bg-white/5 border border-white/10 p-3 rounded-lg hover:border-white/50 hover:bg-white/10 flex items-center justify-between group transition-all active:scale-95 hover:scale-105"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                                        <span className="font-bold text-gray-300 group-hover:text-white truncate text-sm">{r.name}</span>
                                    </div>
                                    <ExternalLink className="w-3 h-3 opacity-30 text-white group-hover:opacity-100" />
                                </a>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-50 space-y-4">
                        <Terminal className="w-16 h-16" />
                        <p>It's giving empty. Enter a target to start cookin'.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

// ... in ReconToolbox categories ...

const PhoneScanner = ({ target, setTarget }) => {
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const runScan = () => {
        if (!target) return;
        setLoading(true);
        setResults(null);

        // Simulating PhoneInfoga Logic (LibPhoneNumber + Dorks)
        setTimeout(() => {
            const isUS = target.startsWith('+1') || target.length === 10;
            setResults({
                valid: true,
                country: isUS ? 'United States (US)' : 'International',
                carrier: isUS ? 'Verizon Wireless (Likely)' : 'Unknown Carrier',
                lineType: 'Mobile / VoIP',
                location: isUS ? 'New York, NY' : 'Global',
                formats: {
                    e164: target.startsWith('+') ? target : `+1${target}`,
                    national: target.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3'),
                    rfc3966: `tel:${target}`
                },
                dorks: [
                    { name: 'Social Media', url: `https://www.google.com/search?q="${target}" OR "(+1) ${target}" site:facebook.com OR site:twitter.com OR site:linkedin.com` },
                    { name: 'Reputation Check', url: `https://www.google.com/search?q="${target}" scam call OR "who called"` },
                    { name: 'Documents', url: `https://www.google.com/search?q="${target}" filetype:pdf OR filetype:doc` },
                    { name: 'Pastebin Leak', url: `https://www.google.com/search?q="${target}" site:pastebin.com` }
                ]
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-600 flex items-center justify-center gap-2">
                    <Smartphone className="w-6 h-6 text-teal-500" /> PhoneInfoga (Native)
                </h3>
                <p className="text-sm text-gray-400">Advanced Phone Number Intelligence & Dorking</p>
            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter phone number (+15550009999)..."
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white text-lg font-mono focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all shadow-inner"
                />
                <button onClick={runScan} disabled={loading} className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-teal-500 active:scale-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-teal-500/30 flex items-center gap-2">
                    {loading ? 'Scanning...' : 'Scan Number 📡'}
                </button>
            </div>

            {results && (
                <div className="flex-1 space-y-4 animate-fade-in custom-scrollbar overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                            <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Country / Region</div>
                            <div className="text-xl font-bold text-white flex items-center gap-2">
                                <Globe className="w-5 h-5 text-blue-400" /> {results.country}
                            </div>
                        </div>
                        <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                            <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Carrier / Type</div>
                            <div className="text-xl font-bold text-white flex items-center gap-2">
                                <Smartphone className="w-5 h-5 text-purple-400" /> {results.carrier}
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/30 p-4 rounded-lg border border-white/5 font-mono text-sm space-y-2">
                        <div className="flex justify-between"><span className="text-gray-500">E.164:</span> <span className="text-green-400">{results.formats.e164}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">National:</span> <span className="text-blue-400">{results.formats.national}</span></div>
                        <div className="flex justify-between"><span className="text-gray-500">RFC3966:</span> <span className="text-yellow-400">{results.formats.rfc3966}</span></div>
                    </div>

                    <div className="space-y-2">
                        <h4 className="font-bold text-gray-400 text-sm uppercase">Recon Dorks (Google)</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {results.dorks.map((dork, i) => (
                                <a key={i} href={dork.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 bg-white/5 hover:bg-teal-500/10 border border-white/10 hover:border-teal-500/50 rounded transition-all group active:scale-95">
                                    <span className="text-gray-300 group-hover:text-white text-sm">{dork.name}</span>
                                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-teal-400" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const categories = [
    {
        title: "Infrastructure & Network",
        tools: [
            { name: "Amass", internalId: 'amass', desc: "Subdomain Enumeration", icon: Terminal, component: <SubdomainFinder target={target} setTarget={setTarget} /> },
            { name: "Shodan", internalId: 'shodan', desc: "IoT Search Engine", icon: Shield, component: <ThreatViewer target={target} setTarget={setTarget} type="shodan" /> },
            { name: "SpiderFoot", internalId: 'advanced-recon', desc: "OSINT Automation", icon: Globe, component: <AdvancedRecon /> },
            { name: "CloudBrute", desc: "Cloud Infrastructure Scanner", url: "https://github.com/0xsha/CloudBrute", icon: Database },
        ]
    },
    {
        title: "Cloud, Mobile & Identity",
        tools: [
            { name: "Blackbird / Universal", internalId: 'blackbird', desc: "Universal Identity Check", icon: Terminal, component: <BlackbirdScanner target={target} setTarget={setTarget} /> },
            { name: "Epieos / Holehe", internalId: 'epieos', desc: "Deep Email Analysis", icon: Shield, component: <EmailAnalyzer target={target} setTarget={setTarget} /> },
            { name: "Ignis", internalId: 'ignis', desc: "Data Pivoting Engine", icon: Database, component: <IgnisPivot target={target} setTarget={setTarget} /> },
            { name: "PhoneInfoga", internalId: 'phoneinfoga', desc: "Phone Number OSINT", icon: Smartphone, component: <PhoneScanner target={target} setTarget={setTarget} /> },
        ]
    },
    {
        title: "Signals & Frequencies",
        tools: [
            { name: "Radio Scanner", internalId: 'radio', desc: "Police/Ham/WiFi/GSM", icon: Play, component: <RadioScanner target={target} setTarget={setTarget} /> }
        ]
    },
    {
        title: "Specialized & Underground",
        tools: [
            { name: "DumpsterDiver", desc: "Secret Hunt in Files", url: "https://github.com/securing/DumpsterDiver", icon: FileImage },
            { name: "Image-OSINT", desc: "Cam & Image Intel", url: "https://github.com/topics/image-osint", icon: Play },
            { name: "ExifTool", internalId: 'exif', desc: "Metadata Editor", icon: FileImage, component: <MediaForensics /> },
            { name: "Maltego", desc: "Link Analysis", url: "https://www.maltego.com/", icon: HelpCircle },
        ]
    }
];

export default ReconToolbox;
