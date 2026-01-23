import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Radio, Activity, Zap, Play, Square, Settings } from 'lucide-react';

const RadioScanner = ({ active, setActive, freq, setFreq, mode, setMode, volume, setVolume }) => {
    // UI State
    const [squelch, setSquelch] = useState(50);
    const [signalLevel, setSignalLevel] = useState(0);
    const [isLocked, setIsLocked] = useState(false);

    // Canvas Refs
    const canvasRef = useRef(null);
    const waterfallCtxRef = useRef(null);
    const animationRef = useRef(null);

    // Audio Refs
    const audioCtxRef = useRef(null);
    const masterGainRef = useRef(null);
    const noiseNodeRef = useRef(null);
    const oscNodeRef = useRef(null);
    const lfoNodeRef = useRef(null);

    // Band Definitions
    const bands = [
        { name: 'AM Broadcast', min: 0.53, max: 1.7, mode: 'AM', step: 0.01 },
        { name: 'FM Broadcast', min: 88, max: 108, mode: 'FM', step: 0.1 },
        { name: 'Airband', min: 118, max: 137, mode: 'AM', step: 0.025 },
        { name: 'Marine / Police', min: 150, max: 174, mode: 'FM', step: 0.0125 },
        { name: 'ISM / Ham', min: 400, max: 480, mode: 'FM', step: 0.0125 }
    ];

    // Simulated Stations
    const stations = [
        // FM
        { freq: 92.3, type: 'music', label: 'ROCK 92.3' },
        { freq: 101.1, type: 'music', label: 'HIT 101' },
        { freq: 104.5, type: 'news', label: 'NEWS FM' },
        // AM
        { freq: 1.0, type: 'talk', label: 'Traffic AM' },
        // Air
        { freq: 121.5, type: 'emergency', label: 'GUARD' },
        { freq: 122.8, type: 'data', label: 'UNICOM' }
    ];

    // Initialize Audio
    useEffect(() => {
        if (active && !audioCtxRef.current) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioContext();
            audioCtxRef.current = ctx;

            // Master Gain
            const masterGain = ctx.createGain();
            masterGain.gain.value = volume / 100;
            masterGain.connect(ctx.destination);
            masterGainRef.current = masterGain;

            // Noise Gen (White Noise)
            const bufferSize = ctx.sampleRate * 2;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            noise.loop = true;

            // Noise Filter (Color based on band)
            const noiseFilter = ctx.createBiquadFilter();
            noiseFilter.type = 'lowpass';
            noiseFilter.frequency.value = 5000;

            const noiseGain = ctx.createGain();
            noiseGain.gain.value = 0.5;

            noise.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(masterGain);
            noise.start();
            noiseNodeRef.current = { source: noise, gain: noiseGain, filter: noiseFilter };

            // Signal Oscillator (Carrier)
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            const oscGain = ctx.createGain();
            oscGain.gain.value = 0; // Silent until lock
            osc.connect(oscGain);
            oscGain.connect(masterGain);
            osc.start();
            oscNodeRef.current = { source: osc, gain: oscGain };

            // LFO for modulation (Simulate voice/static warble)
            const lfo = ctx.createOscillator();
            lfo.frequency.value = 5; // 5Hz warble
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 0;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency); // FM modulation
            lfo.start();
            lfoNodeRef.current = { source: lfo, gain: lfoGain };
        } else if (!active && audioCtxRef.current) {
            audioCtxRef.current.close();
            audioCtxRef.current = null;
        }

        return () => {
            if (audioCtxRef.current) audioCtxRef.current.close().catch(e => console.error(e));
        };
    }, [active]);

    // Handle Volume Update
    useEffect(() => {
        if (masterGainRef.current) {
            masterGainRef.current.gain.setTargetAtTime(volume / 100, audioCtxRef.current.currentTime, 0.1);
        }
    }, [volume]);

    // Main Simulation Loop (Core Logic)
    useEffect(() => {
        if (!active) return;

        const interval = setInterval(() => {
            if (!audioCtxRef.current) return;

            // 1. Check for Stations
            let tunedStation = null;
            let dist = Infinity;

            for (let s of stations) {
                const d = Math.abs(freq - s.freq);
                if (d < 0.2) { // 200kHz bandwidth
                    if (d < dist) {
                        dist = d;
                        tunedStation = s;
                    }
                }
            }

            // 2. Calculate Signal Strength (RSSI)
            // Gaussian curve around station freq
            let rssi = 0;
            if (tunedStation) {
                // Peak at 0 distance
                rssi = Math.max(0, 1 - (dist / 0.15)); // Normalize 0-1
                // Add fluctuating fading
                rssi *= (0.8 + Math.random() * 0.2);
            } else {
                // Noise floor
                rssi = Math.random() * 0.1;
            }
            setSignalLevel(rssi);

            // 3. Audio Modulation based on RSSI
            const time = audioCtxRef.current.currentTime;

            // Squelch Logic
            const squelchThreshold = squelch / 100;
            const isUnsquelched = rssi > squelchThreshold;
            setIsLocked(isUnsquelched && tunedStation);

            // Noise Volume: Inversely proportional to signal strength (FM capture effect)
            // But if squelched, noise is MUTED on FM. On AM, noise is constant?
            // "Real" behavior simplified:
            if (mode === 'FM') {
                // FM Squelch: If signal < threshold, silence. If signal > threshold, audio - noise.
                // Actually, if signal is weak but above squelch, it's noisy.
                // If locked strong, noise -> 0.
                if (isUnsquelched) {
                    noiseNodeRef.current.gain.gain.setTargetAtTime((1 - rssi) * 0.2, time, 0.1);
                } else {
                    noiseNodeRef.current.gain.gain.setTargetAtTime(1.0, time, 0.1); // Full static if squelch open? No, squelch open means hear static. Squelch closed means silence.
                    // Let's assume squelch setting 'opens' the gate.
                    // If RSSI < Squelch, GATE CLOSED (Silence).
                    // If RSSI > Squelch, GATE OPEN.
                    // Wait, usually Squelch knob sets the threshold.
                    // If Threshold is high (100%), you hear nothing unless strong signal.
                    // If Threshold is low (0%), you hear static constantly.
                    // So: Audio = (RSSI > Threshold) ? (Signal + Low Static) : (Threshold < 0.1 ? Full Static : Silence)

                    if (squelch < 10) {
                        noiseNodeRef.current.gain.gain.setTargetAtTime(0.5, time, 0.1); // Open squelch noise
                    } else {
                        noiseNodeRef.current.gain.gain.setTargetAtTime(0, time, 0.1); // Muted
                    }
                }
            } else {
                // AM Mode: Noise always present, signal adds to it
                noiseNodeRef.current.gain.gain.setTargetAtTime(0.3, time, 0.1);
                // AM Tone
                if (mode === 'AM') {
                    noiseNodeRef.current.filter.frequency.value = 3000; // Low pass for AM
                }
            }

            // Signal tone
            if (isUnsquelched && tunedStation) {
                oscNodeRef.current.gain.gain.setTargetAtTime(rssi * 0.5, time, 0.1);
                // Modulate pitch based on content type
                if (tunedStation.type === 'music') {
                    // Fast modulation for 'music'
                    lfoNodeRef.current.source.frequency.value = 10;
                    lfoNodeRef.current.gain.gain.value = 500;
                } else if (tunedStation.type === 'talk') {
                    // Slow modulation
                    lfoNodeRef.current.source.frequency.value = 3;
                    lfoNodeRef.current.gain.gain.value = 300;
                } else {
                    // Tone
                    lfoNodeRef.current.gain.gain.value = 0;
                }
            } else {
                oscNodeRef.current.gain.gain.setTargetAtTime(0, time, 0.1);
            }

        }, 100);

        return () => clearInterval(interval);
    }, [active, freq, mode, squelch]);

    // Waterfall Animation
    useEffect(() => {
        if (!active || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        waterfallCtxRef.current = ctx;

        // Set dimensions if needed
        if (canvas.width !== canvas.offsetWidth) {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        const draw = () => {
            if (!active) return;
            const width = canvas.width;
            const height = canvas.height;

            // 1. Shift existing image down by 1 pixel
            const imageData = ctx.getImageData(0, 0, width, height - 1);
            ctx.putImageData(imageData, 0, 1);

            // 2. Generate new top line
            // Create a gradient line representing signal strength across bandwidth
            // Center = Current Freq. Left/Right = +/- bandwidth.
            // We simulate a "peak" at the center if signalLevel > 0

            const rowData = ctx.createImageData(width, 1);
            const data = rowData.data;

            for (let x = 0; x < width; x++) {
                // Normalize x to -1 to 1 relative to center
                const relX = (x - width / 2) / (width / 2);

                // Base noise
                let value = Math.random() * 30;

                // Signal Peak
                if (signalLevel > 0.1) {
                    // Gaussian shape at center
                    // Width of peak depends on signal strength
                    const peakWidth = 0.1;
                    const dist = Math.abs(relX);
                    if (dist < peakWidth) {
                        const intensity = signalLevel * (1 - dist / peakWidth) * 255;
                        value += intensity;
                    }
                }

                // Add "Ghost" signals (fake distant stations) scrolling by?
                // Nah, keep it simple.

                // Color mapping (Heatmap: Blue -> Green -> Yellow -> Red)
                const r = value > 200 ? 255 : value > 100 ? (value - 100) * 2.55 : 0;
                const g = value > 100 ? 255 : value * 2.55;
                const b = value < 100 ? 255 - value : 0;

                data[x * 4 + 0] = r;     // R
                data[x * 4 + 1] = g;     // G
                data[x * 4 + 2] = b;     // B
                data[x * 4 + 3] = 255;   // Alpha
            }

            ctx.putImageData(rowData, 0, 0);
            animationRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => cancelAnimationFrame(animationRef.current);
    }, [active, signalLevel]);

    const handleBandChange = (band) => {
        setFreq(band.min);
        setMode(band.mode);
    };

    return (
        <div className="h-full flex gap-4 text-green-500 font-mono">
            {/* Main Receiver Unit */}
            <div className="flex-1 flex flex-col bg-black rounded-xl border-2 border-green-800/50 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden relative">
                {/* Glass Reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none z-20"></div>

                {/* Frequency Display */}
                <div className="bg-[#1a1a1a] p-6 border-b-2 border-green-900 flex justify-between items-end relative">
                    <div>
                        <div className="text-xs text-green-700 tracking-widest mb-1">VFO A</div>
                        <div className="text-6xl font-black tracking-tighter text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] tabular-nums">
                            {freq.toFixed(4)}
                        </div>
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-xl font-bold bg-green-900/30 px-2 rounded text-green-400 border border-green-800">
                            {mode}
                        </div>
                        <div className="flex items-center justify-end gap-2 text-xs text-green-600">
                            {isLocked && <span className="bg-red-500 text-black px-1 font-bold animate-pulse">LOCKED</span>}
                            <span>SIG: {Math.floor(signalLevel * 100)}%</span>
                        </div>
                    </div>
                </div>

                {/* Waterfall Display */}
                <div className="flex-1 bg-black relative border-b-2 border-green-900">
                    <canvas
                        ref={canvasRef}
                        className="w-full h-full block"
                        style={{ imageRendering: 'pixelated' }}
                    />
                    {/* Overlay Grid */}
                    <div className="absolute inset-0 pointer-events-none opacity-20"
                        style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, #00ff00 25%, #00ff00 26%, transparent 27%, transparent 74%, #00ff00 75%, #00ff00 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, #00ff00 25%, #00ff00 26%, transparent 27%, transparent 74%, #00ff00 75%, #00ff00 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}>
                    </div>
                    {/* Center Line */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-red-500/50 z-10"></div>
                </div>

                {/* Band Toolbar */}
                <div className="bg-[#111] p-2 flex gap-1 overflow-x-auto">
                    {bands.map((b, i) => (
                        <button
                            key={i}
                            onClick={() => handleBandChange(b)}
                            className="px-3 py-2 bg-green-900/20 border border-green-800/50 hover:bg-green-500/20 text-xs font-bold rounded flex-shrink-0 transition-colors"
                        >
                            {b.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Controls Panel */}
            <div className="w-72 bg-[#1a1a1a] rounded-xl border border-green-900 p-6 flex flex-col gap-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-2 text-green-400 border-b border-green-800/50 pb-4">
                    <Settings className="w-5 h-5" />
                    <span className="font-bold tracking-wider">CONTROLS</span>
                </div>

                {/* Power */}
                <button
                    onClick={() => setActive(!active)}
                    className={`w-full py-4 rounded-lg font-black tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${active
                        ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)]'
                        : 'bg-green-700 hover:bg-green-600 text-white'}`}
                >
                    <Radio className={active ? 'animate-pulse' : ''} />
                    {active ? 'SYSTEM ON' : 'SYSTEM OFF'}
                </button>

                {/* Freq Knobs */}
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-500 font-bold mb-2 block flex items-center justify-between">
                            FREQUENCY TUNING
                            <span className="text-green-500">{freq.toFixed(3)}</span>
                        </label>
                        <input
                            type="range"
                            min="0.5"
                            max="500"
                            step="0.05"
                            value={freq}
                            onChange={(e) => setFreq(parseFloat(e.target.value))}
                            className="w-full accent-green-500 h-2 bg-black rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between mt-2">
                            <button onClick={() => setFreq(f => Math.max(0, f - 0.1))} className="p-2 bg-black border border-green-800 rounded hover:bg-green-900 hover:text-white">-0.1</button>
                            <button onClick={() => setFreq(f => f + 0.1)} className="p-2 bg-black border border-green-800 rounded hover:bg-green-900 hover:text-white">+0.1</button>
                        </div>
                    </div>

                    {/* Volume & Squelch */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 font-bold mb-1 block">VOL</label>
                            <div className="relative flex items-center justify-center h-24 bg-black rounded-full border border-green-900">
                                {/* Fake Knob Visual */}
                                <div
                                    className="w-16 h-16 rounded-full bg-gradient-to-b from-[#333] to-[#111] shadow-lg flex items-center justify-center transform transition-transform"
                                    style={{ transform: `rotate(${volume * 2.7 - 135}deg)` }}
                                >
                                    <div className="w-1 h-6 bg-white absolute top-1 rounded-full"></div>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="100"
                                    value={volume}
                                    onChange={e => setVolume(parseInt(e.target.value))}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            <div className="text-center text-xs mt-1 text-green-600">{volume}%</div>
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 font-bold mb-1 block">SQL</label>
                            <div className="relative flex items-center justify-center h-24 bg-black rounded-full border border-green-900">
                                {/* Fake Knob Visual */}
                                <div
                                    className="w-16 h-16 rounded-full bg-gradient-to-b from-[#333] to-[#111] shadow-lg flex items-center justify-center transform transition-transform"
                                    style={{ transform: `rotate(${squelch * 2.7 - 135}deg)` }}
                                >
                                    <div className="w-1 h-6 bg-red-500 absolute top-1 rounded-full"></div>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="100"
                                    value={squelch}
                                    onChange={e => setSquelch(parseInt(e.target.value))}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            <div className="text-center text-xs mt-1 text-red-600">{squelch}%</div>
                        </div>
                    </div>
                </div>

                <div className="mt-auto bg-black p-4 rounded text-xs text-gray-500 leading-relaxed font-mono border border-green-900/50">
                    SDR_ENGINE: <span className="text-green-500">READY</span><br />
                    DSP_CORE: <span className="text-green-500">ACTIVE</span><br />
                    SAMPLE_RATE: 2.4MSPS
                </div>
            </div>
        </div>
    );
};

export default RadioScanner;
