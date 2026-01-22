import React, { useState } from 'react';
import { ShieldAlert, Terminal, Copy, ExternalLink, Globe, AlertTriangle, FileText } from 'lucide-react';

const VulnScanner = () => {
    const [target, setTarget] = useState('');
    const [domain, setDomain] = useState('');

    const handleTargetChange = (e) => {
        const val = e.target.value;
        setTarget(val);
        try {
            const hostname = new URL(val.startsWith('http') ? val : `http://${val}`).hostname;
            setDomain(hostname);
        } catch (e) {
            setDomain('');
        }
    };

    const commands = [
        { name: 'Nmap Quick Scan', cmd: `nmap -F ${domain}` },
        { name: 'Nmap Full Scan', cmd: `nmap -p- -sV -sC ${domain}` },
        { name: 'Nikto Web Scan', cmd: `nikto -h ${domain}` },
        { name: 'DNS Recon', cmd: `dnsrecon -d ${domain}` },
        { name: 'Sublist3r', cmd: `sublist3r -d ${domain}` },
    ];

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <ShieldAlert className="w-8 h-8 text-red-500" />
                    Target Vulnerability Assessment
                </h2>
                <p className="text-gray-400">Passive reconnaissance and command generation for ethical testing.</p>
            </div>

            {/* Target Input */}
            <div className="flex gap-4 max-w-3xl mx-auto">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Enter Target URL / IP (e.g. example.com)"
                        value={target}
                        onChange={handleTargetChange}
                        className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-red-500/50 text-white placeholder-gray-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
            </div>

            {domain && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Command Generator */}
                    <section className="bg-surface border border-white/10 rounded-2xl p-6 shadow-xl">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                            <Terminal className="w-5 h-5" />
                            Command Generator
                        </h3>
                        <div className="space-y-3">
                            {commands.map((item, i) => (
                                <div key={i} className="bg-background border border-white/5 rounded-lg p-3 group hover:border-primary/30 transition-all">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-xs text-gray-400 uppercase font-bold">{item.name}</span>
                                        <button
                                            onClick={() => copyToClipboard(item.cmd)}
                                            className="text-gray-500 hover:text-white transition-colors"
                                            title="Copy Command"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <code className="block font-mono text-sm text-green-400 break-all select-all">
                                        {item.cmd}
                                    </code>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Passive Recon Links */}
                    <section className="bg-surface border border-white/10 rounded-2xl p-6 shadow-xl">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-accent">
                            <AlertTriangle className="w-5 h-5" />
                            External Scanners
                        </h3>
                        <div className="grid grid-cols-1 gap-3">
                            <ExternalCard
                                title="Security Headers"
                                desc="Analyze HTTP security headers (CSP, HSTS)"
                                url={`https://securityheaders.com/?q=${domain}&followRedirects=on`}
                            />
                            <ExternalCard
                                title="SSL Labs Test"
                                desc="Deep analysis of SSL/TLS configuration"
                                url={`https://www.ssllabs.com/ssltest/analyze.html?d=${domain}`}
                            />
                            <ExternalCard
                                title="Shodan Search"
                                desc="Search for connected devices and open ports"
                                url={`https://www.shodan.io/search?query=${domain}`}
                            />
                            <ExternalCard
                                title="CVE Search"
                                desc="Search National Vulnerability Database"
                                url={`https://nvd.nist.gov/vuln/search/results?form_type=Basic&results_type=overview&query=${domain}&search_type=all`}
                            />
                        </div>
                    </section>
                </div>
            )}

            {!domain && (
                <div className="text-center text-gray-500 mt-10 p-10 border border-white/5 rounded-2xl border-dashed">
                    Enter a valid target domain to generate reconnaissance data.
                </div>
            )}
        </div>
    );
};

const ExternalCard = ({ title, desc, url }) => (
    <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
    >
        <div>
            <div className="font-bold text-white group-hover:text-accent transition-colors">{title}</div>
            <div className="text-xs text-gray-400">{desc}</div>
        </div>
        <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white" />
    </a>
);

export default VulnScanner;
