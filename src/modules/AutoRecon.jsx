import React, { useState } from 'react';
import { Terminal, Copy, Globe, User, FileImage, Play, Check } from 'lucide-react';

const AutoRecon = () => {
    const [targetDomain, setTargetDomain] = useState('');
    const [targetUser, setTargetUser] = useState('');
    const [activeTab, setActiveTab] = useState('infrastructure'); // infrastructure, user, cloud, media

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    const tools = {
        infrastructure: [
            { name: 'SpiderFoot', desc: 'OSINT automation', cmd: (t) => `python3 sf.py -s ${t}`, color: 'text-red-400' },
            { name: 'Amass Enum', desc: 'Subdomain mapping', cmd: (t) => `amass enum -d ${t}`, color: 'text-yellow-400' },
            { name: 'theHarvester', desc: 'Email/Subdomain harvest', cmd: (t) => `theHarvester -d ${t} -b all`, color: 'text-orange-400' },
            { name: 'Recon-ng', desc: 'Web Recon Framework', cmd: (t) => `recon-ng -w ${t}`, color: 'text-blue-400' },
            { name: 'Sublist3r', desc: 'Fast subdomain finding', cmd: (t) => `sublist3r -d ${t}`, color: 'text-cyan-400' },
        ],
        user: [
            { name: 'Sherlock', desc: 'Cross-platform username hunt', cmd: (t) => `sherlock ${t}`, color: 'text-green-400' },
            { name: 'Maigret', desc: 'Huge username database', cmd: (t) => `maigret ${t} --print-found`, color: 'text-purple-400' },
            { name: 'Hunchly', desc: 'Capture web evidence', cmd: (t) => `hunchly-capture url ${t}`, color: 'text-indigo-400' },
        ],
        cloud: [
            { name: 'GHunt', desc: 'Google Account Investigation', cmd: (t) => `ghunt email ${t}@gmail.com`, color: 'text-pink-400' },
            { name: 'PhoneInfoga', desc: 'Phone number OSINT', cmd: (t) => `phoneinfoga scan -n ${t} (E.164 format)`, color: 'text-teal-400' },
        ],
        media: [
            { name: 'ExifTool', desc: 'Metadata Editor/Reader', cmd: (t) => `exiftool ${t}`, color: 'text-yellow-500' },
            { name: 'Steghide', desc: 'Steganography Tool', cmd: (t) => `steghide extract -sf ${t}`, color: 'text-red-500' },
        ]
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <Terminal className="w-8 h-8 text-primary" />
                    Auto-Recon Operations Center
                </h2>
                <p className="text-gray-400">Generate precision CLI commands for external industry-standard tools.</p>
            </div>

            <div className="max-w-4xl mx-auto bg-surface border border-white/10 rounded-2xl p-8 shadow-2xl flex flex-col h-[600px]">
                {/* Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Target Domain (e.g. tesla.com)"
                            value={targetDomain}
                            onChange={(e) => setTargetDomain(e.target.value)}
                            className="w-full bg-background border border-white/20 rounded-xl px-5 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        />
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Target Username / Phone"
                            value={targetUser}
                            onChange={(e) => setTargetUser(e.target.value)}
                            className="w-full bg-background border border-white/20 rounded-xl px-5 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-secondary/50 text-white"
                        />
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 bg-surface p-1 rounded-xl border border-white/10 mb-4 overflow-x-auto">
                    {['infrastructure', 'user', 'cloud', 'media'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all capitalize whitespace-nowrap ${activeTab === tab ? 'bg-primary text-black' : 'text-gray-400 hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-1 space-y-3">
                    {tools[activeTab].map((tool, i) => {
                        const target = (activeTab === 'infrastructure') ? targetDomain : targetUser;
                        const command = tool.cmd(target || '<target>');

                        return (
                            <div key={i} className="bg-background border border-white/5 rounded-xl p-4 group hover:border-white/20 transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className={`font-bold ${tool.color}`}>{tool.name}</h3>
                                        <p className="text-xs text-gray-400">{tool.desc}</p>
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard(command)}
                                        className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                        title="Copy to Clipboard"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                                <code className="block w-full bg-black/50 border border-white/5 rounded-lg p-3 font-mono text-sm text-green-400 break-all select-all">
                                    {command}
                                </code>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AutoRecon;
