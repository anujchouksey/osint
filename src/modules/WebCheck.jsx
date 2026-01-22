import React, { useState } from 'react';
import { Globe, Shield, Activity, Server, Database, Lock, Clock, Map, Code, Cpu, ExternalLink, Terminal, AlertTriangle, CheckCircle, Search } from 'lucide-react';

const WebCheck = () => {
    const [target, setTarget] = useState('');
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState(null);

    const runAnalysis = () => {
        if (!target) return;
        setLoading(true);
        setReport(null);

        // Simulate comprehensive scan
        setTimeout(() => {
            setReport({
                target: target,
                ipInfo: {
                    ip: '104.21.55.2',
                    location: 'San Francisco, US',
                    org: 'Cloudflare, Inc.',
                    asn: 'AS13335',
                    timezone: 'America/Los_Angeles'
                },
                ssl: {
                    valid: true,
                    issuer: 'Google Trust Services LLC',
                    expires: '2024-05-15',
                    protocol: 'TLS 1.3',
                    grade: 'A+'
                },
                dns: [
                    { type: 'A', value: '104.21.55.2', ttl: 300 },
                    { type: 'AAAA', value: '2606:4700:3031::6815:3702', ttl: 300 },
                    { type: 'MX', value: 'aspmx.l.google.com', ttl: 3600 },
                    { type: 'TXT', value: 'v=spf1 include:_spf.google.com ~all', ttl: 3600 }
                ],
                headers: {
                    'server': 'cloudflare',
                    'content-type': 'text/html; charset=utf-8',
                    'x-frame-options': 'DENY',
                    'strict-transport-security': 'max-age=31536000; includeSubDomains',
                    'x-xss-protection': '1; mode=block'
                },
                performance: {
                    loadTime: '0.45s',
                    size: '1.2MB',
                    requests: 45,
                    firstByte: '120ms'
                },
                techStack: ['React', 'Tailwind CSS', 'Vite', 'Node.js']
            });
            setLoading(false);
        }, 2000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') runAnalysis();
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-8 pb-32 animate-fade-in font-sans">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                    <Activity className="w-3 h-3" /> System Operational
                </div>
                <h1 className="text-5xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                    WEB-CHECK ANALYZER
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Comprehensive All-In-One Intelligence. Analyze server infrastructure, security headers, SSL chains, and DNS configurations.
                </p>
            </div>

            {/* Input Section */}
            <div className="max-w-3xl mx-auto mb-16 relative z-10">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative flex items-center bg-[#111] rounded-xl border border-white/10 p-2 shadow-2xl">
                        <Globe className="ml-4 w-6 h-6 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Enter URL to analyze (e.g. google.com)..."
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full bg-transparent border-none text-white text-xl px-4 py-3 focus:outline-none placeholder-gray-600 font-mono"
                        />
                        <button
                            onClick={runAnalysis}
                            disabled={loading}
                            className="bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-95 transition-all flex items-center gap-2"
                        >
                            {loading ? 'ANALYZING...' : 'RUN CHECK'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {loading && (
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center py-20">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                    <div className="font-mono text-blue-400 text-xl animate-pulse">Gathering Intelligence...</div>
                    <div className="flex gap-2 mt-4 text-sm text-gray-500">
                        <span>[+] Resolving DNS</span>
                        <span>[+] Handshaking SSL</span>
                        <span>[+] Parsing Headers</span>
                    </div>
                </div>
            )}

            {/* Report Dashboard */}
            {report && !loading && (
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* General Info */}
                    <div className="col-span-1 lg:col-span-2 bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-colors">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-blue-400">
                            <Server className="w-5 h-5" /> Server Information
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <div className="text-sm text-gray-500 uppercase tracking-wider">IP Address</div>
                                <div className="text-2xl font-mono text-white">{report.ipInfo.ip}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-sm text-gray-500 uppercase tracking-wider">Location</div>
                                <div className="text-lg text-white flex items-center gap-2">
                                    <span className="text-2xl">🇺🇸</span> {report.ipInfo.location}
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-sm text-gray-500 uppercase tracking-wider">Organization / ASN</div>
                                <div className="text-lg text-white font-bold">{report.ipInfo.org}</div>
                                <div className="text-xs text-blue-500 font-mono">{report.ipInfo.asn}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-sm text-gray-500 uppercase tracking-wider">Timezone</div>
                                <div className="text-lg text-white font-mono flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> {report.ipInfo.timezone}</div>
                            </div>
                        </div>
                    </div>

                    {/* SSL Status */}
                    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-green-500/30 transition-colors">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-green-400">
                            <Lock className="w-5 h-5" /> SSL / TLS Security
                        </h3>
                        <div className="flex items-center justify-between mb-6">
                            <div className="text-6xl font-black text-green-500">{report.ssl.grade}</div>
                            <Shield className={`w-16 h-16 ${report.ssl.valid ? 'text-green-500' : 'text-red-500'}`} />
                        </div>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-500">Issuer</span>
                                <span className="text-white font-bold text-right">{report.ssl.issuer}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-500">Expires</span>
                                <span className="text-white font-mono">{report.ssl.expires}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Protocol</span>
                                <span className="text-blue-400 font-mono">{report.ssl.protocol}</span>
                            </div>
                        </div>
                    </div>

                    {/* Performance */}
                    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-yellow-500/30 transition-colors">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-yellow-400">
                            <Activity className="w-5 h-5" /> Site Performance
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-xl text-center">
                                <div className="text-3xl font-bold text-white mb-1">{report.performance.loadTime}</div>
                                <div className="text-xs text-gray-500 uppercase">Load Time</div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl text-center">
                                <div className="text-3xl font-bold text-white mb-1">{report.performance.firstByte}</div>
                                <div className="text-xs text-gray-500 uppercase">TTFB</div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl text-center">
                                <div className="text-3xl font-bold text-white mb-1">{report.performance.size}</div>
                                <div className="text-xs text-gray-500 uppercase">Page Size</div>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl text-center">
                                <div className="text-3xl font-bold text-white mb-1">{report.performance.requests}</div>
                                <div className="text-xs text-gray-500 uppercase">Requests</div>
                            </div>
                        </div>
                    </div>

                    {/* DNS Records */}
                    <div className="col-span-1 lg:col-span-2 bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-colors">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-purple-400">
                            <Database className="w-5 h-5" /> DNS Records
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 text-xs text-gray-500 uppercase tracking-wider">
                                        <th className="p-3">Type</th>
                                        <th className="p-3">Value</th>
                                        <th className="p-3 text-right">TTL</th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono text-sm">
                                    {report.dns.map((rec, i) => (
                                        <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="p-3 font-bold text-blue-400">{rec.type}</td>
                                            <td className="p-3 text-gray-300 break-all">{rec.value}</td>
                                            <td className="p-3 text-right text-gray-500">{rec.ttl}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* HTTP Headers */}
                    <div className="col-span-1 lg:col-span-3 bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-colors">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-orange-400">
                            <Code className="w-5 h-5" /> HTTP Security Headers
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(report.headers).map(([key, value], i) => (
                                <div key={i} className="flex flex-col p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/20 transition-all">
                                    <span className="text-xs font-bold text-gray-400 uppercase mb-1">{key}</span>
                                    <span className="font-mono text-sm text-green-300 break-all">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WebCheck;
