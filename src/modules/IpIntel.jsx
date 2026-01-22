import React, { useState } from 'react';
import { Search, MapPin, Globe, Server, Activity, Shield } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const IpIntel = () => {
    const [ip, setIp] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchIpData = async () => {
        if (!ip) return;
        setLoading(true);
        setError(null);
        setData(null);

        try {
            // Using ipapi.co (Free tier)
            const response = await fetch(`https://ipapi.co/${ip}/json/`);
            const result = await response.json();

            if (result.error) {
                throw new Error(result.reason || 'Failed to fetch IP data');
            }

            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') fetchIpData();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Search Input */}
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Enter IP Address (e.g. 8.8.8.8)"
                        value={ip}
                        onChange={(e) => setIp(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-gray-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
                <button
                    onClick={fetchIpData}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
                >
                    {loading ? 'Scanning...' : 'Analyze IP'}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-center gap-3">
                    <Shield className="w-5 h-5" />
                    {error}
                </div>
            )}

            {data && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Data Cards */}
                    <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <InfoCard icon={Globe} label="Country" value={`${data.city}, ${data.country_name}`} />
                        <InfoCard icon={Server} label="ISP" value={data.org} />
                        <InfoCard icon={MapPin} label="Coordinates" value={`${data.latitude}, ${data.longitude}`} />
                        <InfoCard icon={Activity} label="ASN" value={data.asn} />
                    </div>

                    {/* Map */}
                    <div className="lg:col-span-2 bg-surface border border-white/10 rounded-2xl overflow-hidden h-[400px] shadow-2xl relative group">
                        <div className="absolute inset-0 z-0">
                            <MapContainer center={[data.latitude, data.longitude]} zoom={13} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                                />
                                <Marker position={[data.latitude, data.longitude]}>
                                    <Popup>
                                        {data.ip} <br /> {data.org}
                                    </Popup>
                                </Marker>
                            </MapContainer>
                        </div>
                    </div>

                    {/* Detailed Info */}
                    <div className="lg:col-span-1 bg-surface border border-white/10 rounded-2xl p-6 space-y-4 h-[400px] overflow-y-auto custom-scrollbar">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-primary" />
                            Network Details
                        </h3>
                        <DetailItem label="IP Address" value={data.ip} />
                        <DetailItem label="Version" value={data.version} />
                        <DetailItem label="City" value={data.city} />
                        <DetailItem label="Region" value={data.region} />
                        <DetailItem label="Country Code" value={data.country_code} />
                        <DetailItem label="Postal" value={data.postal} />
                        <DetailItem label="Timezone" value={data.timezone} />
                        <DetailItem label="Calling Code" value={data.country_calling_code} />
                        <DetailItem label="Currency" value={data.currency} />
                    </div>
                </div>
            )}
        </div>
    );
};

const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="bg-surface border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-colors">
        <div className="p-3 bg-white/5 rounded-lg text-primary">
            <Icon className="w-6 h-6" />
        </div>
        <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">{label}</div>
            <div className="font-semibold truncate max-w-[150px] md:max-w-full" title={value}>{value || 'N/A'}</div>
        </div>
    </div>
);

const DetailItem = ({ label, value }) => (
    <div className="flex justify-between items-start border-b border-white/5 pb-2 last:border-0 hover:bg-white/5 p-2 rounded transition-colors">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className="font-medium text-right text-sm break-all max-w-[60%]">{value || 'N/A'}</span>
    </div>
);

export default IpIntel;
