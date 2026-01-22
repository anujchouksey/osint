import React, { useState } from 'react';
import RadioScanner from '../components/RadioScanner';
import { Radio, Activity, Wifi, Cpu, Search } from 'lucide-react';

const SigintIntel = () => {
    const [mac, setMac] = useState('');
    const [vendor, setVendor] = useState(null);
    const [loading, setLoading] = useState(false);

    const lookupMac = async () => {
        if (!mac) return;
        setLoading(true);
        setVendor(null);

        try {
            const res = await fetch(`https://api.macvendors.com/${mac}`);
            if (res.ok) {
                const text = await res.text();
                setVendor(text);
            } else {
                throw new Error('Lookup failed or blocked');
            }
        } catch (e) {
            setVendor('Lookup Limit/CORS. Use external link below.');
        } finally {
            setLoading(false);
        }
    };

    const frequencies = [
        { name: 'Police/Emergency', range: '150-174 MHz', icon: Activity },
        { name: 'Amateur Radio (Ham)', range: '144-148 MHz', icon: Radio },
        { name: 'WiFi (2.4GHz)', range: '2.412-2.484 GHz', icon: Wifi },
        { name: 'WiFi (5GHz)', range: '5.150-5.850 GHz', icon: Wifi },
        { name: 'GSM (2G/3G/4G)', range: '850/900/1800/1900 MHz', icon: Cpu },
    ];

    // Radio Scanner state
    const [active, setActive] = useState(false);
    const [freq, setFreq] = useState(88.5);
    const [mode, setMode] = useState('FM');
    const [volume, setVolume] = useState(50);

    return (
        <div className="space-y-8 animate-fade-in">
            {/* MAC Lookup Section */}
            <section className="glass p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Cpu className="w-6 h-6 text-primary" />
                    MAC Address Analysis
                </h3>
                <div className="flex gap-4 mb-4">
                    <input
                        type="text"
                        placeholder="Enter MAC Address (e.g. 00:1A:2B:3C:4D:5E)"
                        value={mac}
                        onChange={(e) => setMac(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                    />
                    <button
                        onClick={lookupMac}
                        disabled={loading}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                    >
                        {loading ? 'Scanning...' : 'Identify Vendor'}
                    </button>
                </div>

                {vendor && (
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <span className="text-gray-400 text-sm block">Vendor / OUI</span>
                            <span className="text-lg font-mono font-bold text-primary">{vendor}</span>
                        </div>
                        <a
                            href={`https://macvendors.com/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            Verify External <Search className="w-4 h-4" />
                        </a>
                    </div>
                )}
            </section>

            {/* Frequency Reference */}
            <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Radio className="w-6 h-6 text-accent" />
                    Signal Frequency Reference
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {frequencies.map((freq, i) => {
                        const Icon = freq.icon;
                        return (
                            <div key={i} className="glass p-4 flex items-center gap-4 hover:border-accent/30 transition-all">
                                <div className="p-3 bg-white/5 rounded-lg text-accent">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="font-medium text-white">{freq.name}</div>
                                    <div className="text-sm text-gray-400 font-mono">{freq.range}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Radio Scanner Integration */}
            <section className="mt-8">
                <RadioScanner
                    active={active}
                    setActive={setActive}
                    freq={freq}
                    setFreq={setFreq}
                    mode={mode}
                    setMode={setMode}
                    volume={volume}
                    setVolume={setVolume}
                />
            </section>
        </div>
    );
};

export default SigintIntel;
