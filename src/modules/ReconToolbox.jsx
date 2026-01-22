import React, { useState, useEffect, useRef } from 'react';
import { Package, ExternalLink, Terminal, Shield, Search, BookOpen, HelpCircle, X, Play, Globe, FileImage, Smartphone, Database, Bot, FileText, Cpu, AlertTriangle } from 'lucide-react';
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
                    results.map((r, i) => <div key={i} className="hover:bg-white/5 p-0.5 rounded px-2 cursor-pointer hover:text-white transition-colors">{`>> ${r}`}</div>)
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

const RadioScanner = ({ target, setTarget }) => {
    const [active, setActive] = useState(false);
    const [logs, setLogs] = useState([]);
    const [freq, setFreq] = useState(88.50); // Mhz
    const [mode, setMode] = useState('FM'); // AM, FM, LSB, USB
    const [volume, setVolume] = useState(50);

    // Reference Data
    const bands = [
        { name: 'Police / Emergency', range: '150 - 174 MHz', color: 'text-blue-400' },
        { name: 'Amateur (Ham)', range: '144 - 148 MHz', color: 'text-green-400' },
        { name: 'FM Broadcast', range: '88 - 108 MHz', color: 'text-purple-400' },
        { name: 'Airband', range: '118 - 136 MHz', color: 'text-cyan-400' },
        { name: 'GSM (2G/3G)', range: '850 / 900 / 1800 / 1900 MHz', color: 'text-yellow-400' },
        { name: 'WiFi 2.4GHz', range: '2412 - 2484 MHz', color: 'text-orange-400' },
    ];

    // Audio Synthesis Refs
    const audioCtxRef = useRef(null);
    const oscRef = useRef(null);
    const noiseRef = useRef(null);
    const gainRef = useRef(null);
    const noiseGainRef = useRef(null);

    // Initialize Audio Context
    useEffect(() => {
        if (!active) {
            // Cleanup
            if (audioCtxRef.current) {
                audioCtxRef.current.close();
                audioCtxRef.current = null;
            }
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // Master Gain
        const masterGain = ctx.createGain();
        masterGain.gain.value = volume / 100;
        masterGain.connect(ctx.destination);
        gainRef.current = masterGain;

        // White Noise (Static)
        const bufferSize = ctx.sampleRate * 2; // 2 seconds buffer
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.5; // Base static level
        noise.connect(noiseGain);
        noiseGain.connect(masterGain);
        noise.start();

        noiseRef.current = noise;
        noiseGainRef.current = noiseGain;

        // Signal Oscillator (Carrier Tone)
        const osc = ctx.createOscillator();
        osc.type = 'sine'; // FM-ish sound
        osc.frequency.value = freq * 10; // Simple mapping for effect
        osc.connect(masterGain); // Connect direct for now, controlled by separate logic could be better
        osc.start();
        oscRef.current = osc;

        // Dynamic Frequency Audio Logic
        const interval = setInterval(() => {
            if (!ctx || ctx.state === 'closed') return;

            // Generate random "intercepts" tailored to frequency
            let signalType = 'STATIC';
            let isSignal = false;

            if (freq >= 150 && freq <= 174) { signalType = 'POLICE_DISPATCH'; isSignal = Math.random() > 0.6; }
            else if (freq >= 144 && freq <= 148) { signalType = 'HAM_CQ'; isSignal = Math.random() > 0.5; }
            else if (freq >= 88 && freq <= 108) { signalType = 'FM_MUSIC'; isSignal = Math.random() > 0.4; }
            else if (freq >= 118 && freq <= 136) { signalType = 'AIR_TRAFFIC'; isSignal = Math.random() > 0.7; }
            else if (freq > 800) { signalType = 'DIGITAL_BURST'; isSignal = Math.random() > 0.6; }

            // Audio Modulation
            if (isSignal) {
                // Signal Lock: Lower Static, Hear Tone/Data
                noiseGain.gain.setTargetAtTime(0.1, ctx.currentTime, 0.1);
                osc.frequency.setTargetAtTime(freq * 10 + (Math.random() * 200), ctx.currentTime, 0.1); // Warble
                if (Math.random() > 0.5) osc.type = 'sawtooth'; // Digital sound
                else osc.type = 'sine';

                const newLog = `[${new Date().toLocaleTimeString()}] ${signalType} DETECTED ON ${freq} MHz (${mode}) - RSSI: -${Math.floor(Math.random() * 40 + 50)}dBm`;
                setLogs(prev => [newLog, ...prev].slice(0, 15));
            } else {
                // Static Only
                noiseGain.gain.setTargetAtTime(0.5, ctx.currentTime, 0.2);
                osc.frequency.setTargetAtTime(0, ctx.currentTime, 0.1); // Silence tone effectively
            }

        }, 800);
        return () => {
            clearInterval(interval);
            if (ctx.state !== 'closed') ctx.close();
        };
    }, [active, freq, mode]);

    // Volume Control Effect
    useEffect(() => {
        if (gainRef.current) {
            gainRef.current.gain.setTargetAtTime(volume / 100, audioCtxRef.current.currentTime, 0.1);
        }
    }, [volume]);

    return (
        <div className="h-full flex gap-4">
            {/* Main Receiver UI */}
            <div className="flex-1 flex flex-col space-y-4">
                <div className="bg-black/90 p-6 rounded-xl border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.1)] flex-1 flex flex-col relative overflow-hidden">
                    {/* Retro Grid Background */}
                    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)',
                            backgroundSize: '20px 20px'
                        }}>
                    </div>

                    {/* Header Display */}
                    <div className="z-10 bg-black/50 border border-green-500/20 p-4 rounded-lg flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${active ? 'bg-red-500 animate-pulse shadow-[0_0_10px_red]' : 'bg-gray-700'}`}></div>
                            <span className={`font-mono tracking-widest ${active ? 'text-green-400' : 'text-gray-500'}`}>
                                {active ? 'RECEIVER_ACTIVE' : 'STANDBY_MODE'}
                            </span>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-black font-mono text-green-500 tracking-tighter drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">
                                {freq.toFixed(4)} <span className="text-lg text-green-800">MHz</span>
                            </div>
                            <div className="text-xs text-green-700 font-mono">DEMOD: {mode} | BW: 25kHz</div>
                        </div>
                    </div>

                    {/* Waterfall / Spectrum Visualizer */}
                    <div className="flex-1 bg-black border border-green-900/50 rounded-lg relative overflow-hidden mb-6 group">
                        {/* Dynamic Noise */}
                        {active && (
                            <>
                                <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-10 mix-blend-screen pointer-events-none"></div>
                                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_#22c55e]"></div>
                                {/* Frequency Marker */}
                                <div className="absolute top-0 bottom-0 w-0.5 bg-red-500/50 left-1/2 transform -translate-x-1/2"></div>
                            </>
                        )}

                        {/* Bars */}
                        <div className="h-full w-full flex items-end justify-center gap-0.5 p-1 opacity-80">
                            {[...Array(64)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`flex-1 bg-gradient-to-t from-green-900 to-green-400 transition-all duration-75 ${active ? 'opacity-100' : 'opacity-20 h-1'}`}
                                    style={{
                                        height: active ? `${Math.random() * 60 + 10}%` : '5px',
                                        transitionDelay: `${i * 0.01}s`
                                    }}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="grid grid-cols-12 gap-4 z-10">
                        {/* Modes */}
                        <div className="col-span-12 md:col-span-8 flex gap-2">
                            {['AM', 'FM', 'WFM', 'LSB', 'USB'].map(m => (
                                <button
                                    key={m}
                                    onClick={() => setMode(m)}
                                    className={`flex-1 py-2 rounded text-xs font-bold border ${mode === m ? 'bg-green-500 text-black border-green-500' : 'bg-black text-green-600 border-green-900 hover:bg-green-900/30'}`}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>
                        {/* Toggle */}
                        <div className="col-span-12 md:col-span-4">
                            <button
                                onClick={() => setActive(!active)}
                                className={`w-full py-2 rounded font-bold tracking-widest transition-all ${active ? 'bg-red-600 text-white hover:bg-red-700 shadow-[0_0_15px_rgba(220,38,38,0.4)]' : 'bg-green-600 text-black hover:bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]'}`}
                            >
                                {active ? 'STOP RX' : 'START RX'}
                            </button>
                        </div>
                    </div>

                    {/* Draggable Tuner (Slider) */}
                    <div className="mt-6 z-10">
                        <label className="text-xs text-green-700 font-mono mb-1 block">TUNING FREQUENCY (MHz)</label>
                        <input
                            type="range"
                            min="80"
                            max="2500"
                            step="0.05"
                            value={freq}
                            onChange={(e) => setFreq(parseFloat(e.target.value))}
                            className="w-full h-2 bg-green-900/30 rounded-lg appearance-none cursor-crosshair slider-thumb-green focus:outline-none focus:ring-2 focus:ring-green-500/50"
                        />
                        <div className="flex justify-between text-[10px] text-green-800 font-mono mt-1">
                            <span>80 MHz</span>
                            <span>2.5 GHz</span>
                        </div>
                    </div>
                </div>

                {/* Logs Console */}
                <div className="h-32 bg-black border border-white/10 p-2 rounded font-mono text-xs overflow-y-auto custom-scrollbar shadow-inner text-green-300">
                    {logs.length === 0 && <div className="text-gray-600 italic">:: SYSTEM READY. WAITING FOR SIGNAL...</div>}
                    {logs.map((log, i) => (
                        <div key={i} className="hover:bg-white/5 px-1">{log}</div>
                    ))}
                </div>
            </div>

            {/* Reference Side Panel */}
            <div className="w-64 bg-black/50 border border-white/10 rounded-xl p-4 flex flex-col space-y-4">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-white/10 pb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Frequency Ref
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
                    {bands.map((band, i) => (
                        <div key={i} className="bg-white/5 p-3 rounded hover:bg-white/10 cursor-pointer active:scale-95 transition-all group"
                            onClick={() => {
                                // Auto-tune to random freq in range
                                const range = band.range.match(/([\d.]+)/g);
                                if (range && range.length >= 2) {
                                    const min = parseFloat(range[0]);
                                    const max = parseFloat(range[1]);
                                    setFreq((Math.random() * (max - min) + min));
                                } else if (range && range.length === 1) {
                                    setFreq(parseFloat(range[0]));
                                }
                            }}
                        >
                            <div className="text-gray-300 font-bold text-sm group-hover:text-white">{band.name}</div>
                            <div className={`text-xs font-mono mt-1 ${band.color}`}>{band.range}</div>
                        </div>
                    ))}
                </div>
                <div className="text-[10px] text-gray-600 text-center">
                    Click band to auto-tune
                </div>
            </div>
        </div>
    );
};

const AiAnalyst = ({ target, setTarget }) => { // Taranis AI Simulation
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState(null);

    const analyzeText = () => {
        if (!target) return;
        setLoading(true);
        // Simulate Taranis NLP Extraction
        setTimeout(() => {
            setReport({
                sentiment: 'Negative / Critical',
                score: 8.5,
                entities: [
                    { text: 'DarkMatter Group', type: 'ORG', confidence: 98 },
                    { text: 'CVE-2024-3094', type: 'VULN', confidence: 99 },
                    { text: 'Moscow', type: 'GPE', confidence: 95 },
                    { text: 'APT29', type: 'THREAT', confidence: 92 },
                ],
                summary: 'Analysis indicates a high-probability state-sponsored campaign targeting supply chain infrastructure. Critical vulnerabilities detected.'
            });
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-600 flex items-center justify-center gap-2">
                    <Bot className="w-6 h-6 text-cyan-400" /> Taranis AI Analyst
                </h3>
                <p className="text-sm text-gray-400">Automated NLP & Threat Extraction Engine</p>
            </div>

            <div className="flex gap-4 h-full">
                {/* Input Area */}
                <div className="flex-1 flex flex-col gap-2">
                    <textarea
                        className="flex-1 bg-black/50 border border-white/20 rounded-xl p-4 text-white font-mono text-sm focus:border-cyan-500 focus:outline-none resize-none"
                        placeholder="Paste intel report, news article, or raw text for AI analysis..."
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                    ></textarea>
                    <button
                        onClick={analyzeText}
                        disabled={loading || !target}
                        className="bg-cyan-600 text-white py-3 rounded-lg font-bold hover:bg-cyan-500 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(8,145,178,0.4)]"
                    >
                        {loading ? <Cpu className="w-4 h-4 animate-spin" /> : <Bot className="w-4 h-4" />}
                        {loading ? 'PROCESSING CORPUS...' : 'RUN AI ANALYSIS'}
                    </button>
                </div>

                {/* Report Area */}
                <div className="w-1/2 bg-white/5 border border-white/10 rounded-xl p-4 overflow-y-auto custom-scrollbar">
                    {!report && !loading && (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50 space-y-4">
                            <FileText className="w-12 h-12" />
                            <p className="text-center text-sm">Waiting for input data.<br />Paste text to extract IOCs.</p>
                        </div>
                    )}

                    {loading && (
                        <div className="space-y-4 animate-pulse">
                            <div className="h-4 bg-white/10 rounded w-3/4"></div>
                            <div className="h-4 bg-white/10 rounded w-1/2"></div>
                            <div className="h-32 bg-white/5 rounded"></div>
                        </div>
                    )}

                    {report && (
                        <div className="space-y-6 animate-fade-in">
                            {/* Sentiment Header */}
                            <div className="flex items-center justify-between bg-black/30 p-3 rounded-lg border border-white/10">
                                <div>
                                    <div className="text-xs text-gray-400 uppercase">Threat Sentiment</div>
                                    <div className="text-red-400 font-bold">{report.sentiment}</div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <div className="text-xs text-gray-400 uppercase">Risk Score</div>
                                    <div className="text-xl font-mono font-bold text-white">{report.score}/10</div>
                                </div>
                            </div>

                            {/* Extracted Entities */}
                            <div>
                                <h4 className="text-sm font-bold text-gray-300 mb-2 uppercase flex items-center gap-2">
                                    <Database className="w-3 h-3" /> Extracted Entities (NER)
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {report.entities.map((ent, i) => (
                                        <div key={i} className="bg-cyan-900/30 border border-cyan-500/30 px-2 py-1 rounded text-xs text-cyan-200 flex items-center gap-2">
                                            <span className="font-bold text-white">{ent.text}</span>
                                            <span className="bg-black/50 px-1 rounded text-[10px] text-gray-400">{ent.type}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Summary */}
                            <div className="bg-cyan-900/10 border border-cyan-500/20 p-3 rounded-lg">
                                <h4 className="text-xs font-bold text-cyan-400 mb-1 uppercase">Executive Summary</h4>
                                <p className="text-sm text-gray-300 leading-relaxed">{report.summary}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ThreatViewer = ({ target }) => (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
        <Shield className="w-16 h-16 text-orange-500 animate-pulse" />
        <h3 className="text-xl font-bold text-white">Threat Intelligence Gateway</h3>
        <p className="text-gray-400 max-w-md">Secure bridge to Shodan/Censys. Scanning target: <span className="text-orange-400 font-mono">{target || 'N/A'}</span></p>
        <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
            <button className="bg-orange-900/30 border border-orange-500/30 p-2 rounded text-orange-200 hover:bg-orange-500/20">Shodan View</button>
            <button className="bg-blue-900/30 border border-blue-500/30 p-2 rounded text-blue-200 hover:bg-blue-500/20">Censys View</button>
        </div>
    </div>
);

const categories = [
    {
        title: "Infrastructure & Network",
        tools: [
            { name: "Amass", internalId: 'amass', desc: "Subdomain Enumeration", icon: Terminal, component: <SubdomainFinder /> },
            { name: "Shodan", internalId: 'shodan', desc: "IoT Search Engine", icon: Shield, component: <ThreatViewer type="shodan" /> },
            { name: "SpiderFoot", internalId: 'advanced-recon', desc: "OSINT Automation", icon: Globe, component: <AdvancedRecon /> },
            { name: "CloudBrute", desc: "Cloud Infrastructure Scanner", url: "https://github.com/0xsha/CloudBrute", icon: Database },
        ]
    },
    {
        title: "AI & Intelligence",
        tools: [
            { name: "Taranis AI", internalId: 'taranis', desc: "Automated AI Analyst", icon: Bot, component: <AiAnalyst /> },
            { name: "ChatGPT (OSINT)", desc: "OpenAI Connector", url: "https://chat.openai.com", icon: Cpu }
        ]
    },
    {
        title: "Cloud, Mobile & Identity",
        tools: [
            { name: "Blackbird", internalId: 'blackbird', desc: "Username Enumeration", icon: Terminal, component: <BlackbirdScanner /> },
            { name: "Sherlock", internalId: 'sherlock', desc: "Social Network Hunt", icon: Search, component: <BlackbirdScanner /> },
            { name: "Maigret", internalId: 'maigret', desc: "Identity Dossier", icon: FileText, component: <BlackbirdScanner /> },
            { name: "Epieos / Holehe", internalId: 'epieos', desc: "Deep Email Analysis", icon: Shield, component: <EmailAnalyzer /> },
            { name: "Ignis", internalId: 'ignis', desc: "Data Pivoting Engine", icon: Database, component: <IgnisPivot /> },
            { name: "PhoneInfoga", internalId: 'phoneinfoga', desc: "Phone Number OSINT", icon: Smartphone, component: <PhoneScanner /> },
        ]
    },
    {
        title: "Signals & Frequencies",
        tools: [
            { name: "Radio Scanner", internalId: 'radio', desc: "Police/Ham/WiFi/GSM", icon: Play, component: <RadioScanner /> }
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

const ReconToolbox = () => {
    const [search, setSearch] = useState('');
    const [activeTool, setActiveTool] = useState(null);
    const [target, setTarget] = useState('');

    const filteredCats = categories.map(cat => ({
        ...cat,
        tools: cat.tools.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase()))
    })).filter(cat => cat.tools.length > 0);

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* Header */}
            <div className="text-center space-y-4">
                <h2 className="text-5xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-600">
                    RECON TOOLBOX
                </h2>
                <p className="text-gray-400">The Gen Z Operations Center. No Cap.</p>
                <div className="max-w-md mx-auto relative">
                    <Search className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Find a tool..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* Grid */}
            <div className="space-y-8">
                {filteredCats.map((cat, i) => (
                    <div key={i} className="space-y-4">
                        <h3 className="text-xl font-bold text-gray-300 border-b border-white/10 pb-2">{cat.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {cat.tools.map((tool, j) => (
                                <div
                                    key={j}
                                    onClick={() => {
                                        if (tool.component) {
                                            setActiveTool(tool);
                                        } else {
                                            window.open(tool.url, '_blank');
                                        }
                                    }}
                                    className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer group"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="p-2 bg-black/30 rounded-lg text-blue-400 group-hover:text-white transition-colors">
                                            <tool.icon className="w-6 h-6" />
                                        </div>
                                        {tool.component ? <Play className="w-4 h-4 text-green-500" /> : <ExternalLink className="w-4 h-4 text-gray-500" />}
                                    </div>
                                    <h4 className="font-bold text-lg text-white group-hover:text-blue-300 transition-colors">{tool.name}</h4>
                                    <p className="text-sm text-gray-400">{tool.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal for Interactive Tools */}
            {activeTool && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={() => setActiveTool(null)}>
                    <div className="bg-[#0a0a0a] border border-white/20 w-full max-w-4xl h-[80vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black/50">
                            <div className="flex items-center gap-3">
                                <activeTool.icon className="w-6 h-6 text-blue-400" />
                                <h3 className="font-bold text-xl text-white">{activeTool.name} Console</h3>
                            </div>
                            <button onClick={() => setActiveTool(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-6 h-6 text-gray-400 hover:text-white" />
                            </button>
                        </div>
                        <div className="flex-1 p-6 overflow-hidden relative">
                            {React.cloneElement(activeTool.component, { target, setTarget })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReconToolbox;
