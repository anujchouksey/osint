import React, { useState } from 'react';
import { Search, Globe, Shield, Activity, Mail, FileText } from 'lucide-react';

const DomainIntel = () => {
    const [domain, setDomain] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchDnsData = async () => {
        if (!domain) return;
        setLoading(true);
        setError(null);
        setData(null);

        try {
            // Query Google DNS for different record types
            const types = ['A', 'MX', 'TXT', 'NS'];
            const results = {};

            for (const type of types) {
                const response = await fetch(`https://dns.google/resolve?name=${domain}&type=${type}`);
                const json = await response.json();
                if (json.Status === 0 && json.Answer) {
                    results[type] = json.Answer;
                }
            }

            if (Object.keys(results).length === 0) {
                throw new Error('No DNS records found or invalid domain.');
            }

            setData(results);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') fetchDnsData();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Enter Domain (e.g. google.com)"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-gray-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
                <button
                    onClick={fetchDnsData}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
                >
                    {loading ? 'Scanning...' : 'Analyze Domain'}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-center gap-3">
                    <Shield className="w-5 h-5" />
                    {error}
                </div>
            )}

            {data && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <DnsCard title="A Records (IP Addresses)" type="A" records={data.A} icon={Activity} />
                    <DnsCard title="MX Records (Mail Servers)" type="MX" records={data.MX} icon={Mail} />
                    <DnsCard title="NS Records (Name Servers)" type="NS" records={data.NS} icon={Globe} />
                    <DnsCard title="TXT Records (Text/Verification)" type="TXT" records={data.TXT} icon={FileText} />
                </div>
            )}
        </div>
    );
};

const DnsCard = ({ title, records, icon: Icon }) => (
    <div className="bg-surface border border-white/10 rounded-xl p-5 hover:border-primary/30 transition-all h-full">
        <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-lg">{title}</h3>
        </div>

        <div className="space-y-2">
            {records && records.length > 0 ? (
                records.map((record, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-3 text-sm font-mono break-all border border-white/5">
                        {record.data}
                    </div>
                ))
            ) : (
                <div className="text-gray-500 italic text-sm">No records found.</div>
            )}
        </div>
    </div>
);

export default DomainIntel;
