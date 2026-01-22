import React, { useState, useEffect, useRef } from 'react';

// RadioScanner component extracted from ReconToolbox
// Props: active, setActive, freq, setFreq, mode, setMode, volume, setVolume
const RadioScanner = ({
    active,
    setActive,
    freq,
    setFreq,
    mode,
    setMode,
    volume,
    setVolume,
}) => {
    const [logs, setLogs] = useState([]);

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

    // Initialize Audio Context when active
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
        osc.connect(masterGain);
        osc.start();
        oscRef.current = osc;

        // Dynamic Frequency Audio Logic
        const interval = setInterval(() => {
            if (!ctx || ctx.state === 'closed') return;

            // Determine signal type based on frequency ranges
            let signalType = 'STATIC';
            let isSignal = false;

            if (freq >= 150 && freq <= 174) {
                signalType = 'POLICE_DISPATCH';
                isSignal = Math.random() > 0.6;
            } else if (freq >= 144 && freq <= 148) {
                signalType = 'HAM_CQ';
                isSignal = Math.random() > 0.5;
            } else if (freq >= 88 && freq <= 108) {
                signalType = 'FM_MUSIC';
                isSignal = Math.random() > 0.4;
            } else if (freq >= 118 && freq <= 136) {
                signalType = 'AIR_TRAFFIC';
                isSignal = Math.random() > 0.7;
            } else if (freq > 800) {
                signalType = 'DIGITAL_BURST';
                isSignal = Math.random() > 0.6;
            }

            if (isSignal) {
                // Signal lock: lower static, hear tone/data
                noiseGain.gain.setTargetAtTime(0.1, ctx.currentTime, 0.1);
                osc.frequency.setTargetAtTime(freq * 10 + Math.random() * 200, ctx.currentTime, 0.1); // Warble
                osc.type = Math.random() > 0.5 ? 'sawtooth' : 'sine';
                const newLog = `[${new Date().toLocaleTimeString()}] ${signalType} DETECTED ON ${freq} MHz (${mode}) - RSSI: -${Math.floor(Math.random() * 40 + 50)}dBm`;
                setLogs(prev => [newLog, ...prev].slice(0, 15));
            } else {
                // Static only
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
                    <div
                        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)",
                            backgroundSize: "20px 20px",
                        }}
                    />

                    {/* Header Display */}
                    <div className="z-10 bg-black/50 border border-green-500/20 p-4 rounded-lg flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${active ? 'bg-red-500 animate-pulse shadow-[0_0_10px_red]' : 'bg-gray-700'}`} />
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
                        {active && (
                            <>
                                <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-10 mix-blend-screen pointer-events-none" />
                                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_#22c55e]" />
                                <div className="absolute top-0 bottom-0 w-0.5 bg-red-500/50 left-1/2 transform -translate-x-1/2" />
                            </>
                        )}
                        {/* Bars */}
                        <div className="h-full w-full flex items-end justify-center gap-0.5 p-1 opacity-80">
                            {[...Array(64)].map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1 bg-green-500/30"
                                    style={{ height: `${Math.random() * 100}%` }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Logs */}
                    <div className="bg-black/30 p-2 rounded-md h-32 overflow-y-auto text-xs font-mono">
                        {logs.map((log, idx) => (
                            <div key={idx}>{log}</div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="w-64 flex flex-col space-y-4">
                {/* Power Toggle */}
                <button
                    onClick={() => setActive(!active)}
                    className="bg-green-600 hover:bg-green-500 text-white py-2 rounded-md transition"
                >
                    {active ? 'Stop' : 'Start'} Receiver
                </button>

                {/* Frequency Slider */}
                <div>
                    <label className="block text-sm font-medium mb-1">Frequency (MHz)</label>
                    <input
                        type="range"
                        min="80"
                        max="900"
                        step="0.1"
                        value={freq}
                        onChange={e => setFreq(parseFloat(e.target.value))}
                        className="w-full"
                    />
                    <div className="text-center mt-1">{freq.toFixed(2)} MHz</div>
                </div>

                {/* Mode Selector */}
                <div>
                    <label className="block text-sm font-medium mb-1">Mode</label>
                    <select
                        value={mode}
                        onChange={e => setMode(e.target.value)}
                        className="w-full p-1 bg-black/30 border border-white/10 rounded"
                    >
                        <option value="FM">FM</option>
                        <option value="AM">AM</option>
                        <option value="LSB">LSB</option>
                        <option value="USB">USB</option>
                    </select>
                </div>

                {/* Volume Slider */}
                <div>
                    <label className="block text-sm font-medium mb-1">Volume</label>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={volume}
                        onChange={e => setVolume(parseInt(e.target.value, 10))}
                        className="w-full"
                    />
                    <div className="text-center mt-1">{volume}%</div>
                </div>
            </div>
        </div>
    );
};

export default RadioScanner;
