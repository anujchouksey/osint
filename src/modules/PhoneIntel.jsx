import React, { useState } from 'react';
import { Smartphone, CheckCircle, XCircle, Globe, Phone } from 'lucide-react';
import { parsePhoneNumber, isValidPhoneNumber } from 'libphonenumber-js';

const PhoneIntel = () => {
    const [phone, setPhone] = useState('');
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const analyzePhone = () => {
        if (!phone) return;
        setError(null);
        setData(null);

        try {
            if (!isValidPhoneNumber(phone)) {
                throw new Error('Invalid phone number format. Include country code (e.g. +1...)');
            }

            const phoneNumber = parsePhoneNumber(phone);

            setData({
                number: phoneNumber.formatInternational(),
                national: phoneNumber.formatNational(),
                country: phoneNumber.country,
                callingCode: phoneNumber.countryCallingCode,
                type: phoneNumber.getType() || 'Unknown',
                uri: phoneNumber.getURI(),
            });

        } catch (err) {
            setError(err.message);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') analyzePhone();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Enter Phone Number (e.g. +14155552671)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-gray-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
                <button
                    onClick={analyzePhone}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
                >
                    Analyze Number
                </button>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-center gap-3">
                    <XCircle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {data && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-surface border border-white/10 rounded-2xl p-6 space-y-6 h-full">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-green-500/20 rounded-lg text-green-500">
                                <CheckCircle className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold">Valid Number</h3>
                        </div>

                        <div className="space-y-4">
                            <DetailRow icon={Phone} label="International Format" value={data.number} />
                            <DetailRow icon={Phone} label="National Format" value={data.national} />
                            <DetailRow icon={Globe} label="Country Code" value={data.country} />
                            <DetailRow icon={Globe} label="Calling Code" value={`+${data.callingCode}`} />
                            <DetailRow icon={Smartphone} label="Type" value={data.type} />
                        </div>
                    </div>

                    <div className="bg-surface border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 h-full">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-2">
                            <Smartphone className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg">Actionable Actions</h3>
                        <div className="flex gap-3">
                            <a href={data.uri} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm">Call</a>
                            <a href={`sms:${data.number}`} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm">SMS</a>
                            <a href={`https://wa.me/${data.number.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors text-sm">WhatsApp</a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const DetailRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
        <div className="flex items-center gap-3">
            <Icon className="w-4 h-4 text-gray-400" />
            <span className="text-gray-300 text-sm">{label}</span>
        </div>
        <span className="font-mono font-medium">{value}</span>
    </div>
);

export default PhoneIntel;
