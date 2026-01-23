import React, { useState, useEffect, useRef } from 'react';
import { Phone, PhoneOff, Settings, Mic, MicOff, Lock, Unlock, Hash, Delete, Disc, User, Info, Wifi, ChevronDown } from 'lucide-react';
import { UserAgent, Registerer, Inviter, SessionState } from 'sip.js';

const CommsSystem = () => {
    // UI State
    const [screen, setScreen] = useState('dialer'); // dialer, settings, call
    const [dialString, setDialString] = useState('');
    const [logs, setLogs] = useState([]);
    const [showPresets, setShowPresets] = useState(false);

    // SIP Config
    const [config, setConfig] = useState({
        uri: '',      // sip:user@domain
        password: '',
        wsServers: '', // wss://domain:port/ws
        displayName: 'Ghost Operative'
    });

    const PRESETS = [
        { name: "Public Echo Test (SIPJS)", uri: "sip:echo@sipjs.com", ws: "wss://sipjs.com:4443", pass: "" },
        { name: "AntiSIP Echo", uri: "sip:echo@sip.antisip.com", ws: "wss://sip-ws.antisip.com:443", pass: "" },
        { name: "IdeaSIP Echo", uri: "sip:echo@ideasip.com", ws: "wss://edge.sip.onip.com", pass: "" },
    ];

    // Call State
    const [status, setStatus] = useState('DISCONNECTED'); // DISCONNECTED, REGISTERING, REGISTERED, CALLING, INCALL, FAILED
    const [isMuted, setIsMuted] = useState(false);
    const [sessionDuration, setSessionDuration] = useState(0);

    // Refs
    const userAgentRef = useRef(null);
    const registererRef = useRef(null);
    const sessionRef = useRef(null);
    const audioRef = useRef(null);
    const timerRef = useRef(null);

    // Add Log Helper
    const addLog = (msg) => {
        const time = new Date().toLocaleTimeString();
        setLogs(prev => [`[${time}] ${msg}`, ...prev].slice(0, 50));
    };

    const loadPreset = (preset) => {
        setConfig({
            uri: preset.uri,
            password: preset.pass,
            wsServers: preset.ws,
            displayName: 'Guest User'
        });
        addLog(`Loaded Preset: ${preset.name}`);
        setShowPresets(false);
        // Auto dial echo if it's an echo preset? optional
        if (preset.uri.includes('echo')) {
            setDialString('echo');
        }
    };

    // Initialize User Agent
    const connectSIP = async () => {
        if (!config.uri || !config.wsServers) {
            addLog("ERROR: Missing Configuration info.");
            return;
        }

        setStatus('REGISTERING');
        // Stop existing if any
        if (userAgentRef.current) {
            await userAgentRef.current.stop();
        }

        addLog(`Initializing User Agent: ${config.uri}`);

        try {
            const transportOptions = {
                server: config.wsServers
            };

            const ua = new UserAgent({
                uri: UserAgent.makeURI(config.uri),
                transportOptions,
                authorizationUsername: config.uri.split('@')[0].split(':')[1] || config.uri.split('@')[0],
                authorizationPassword: config.password,
                displayName: config.displayName,
                delegate: {
                    onConnect: () => {
                        addLog("WebSocket Connected.");
                        setStatus('CONNECTED'); // Connected to WS, but maybe not registered
                    },
                    onDisconnect: (error) => {
                        addLog(`WebSocket Disconnected: ${error ? error.message : 'Clean exit'}`);
                        setStatus('DISCONNECTED');
                    },
                    onInvite: (invitation) => {
                        addLog(`Incoming Call from ${invitation.remoteIdentity.uri}`);
                        // Auto reject for now or handle later
                        invitation.reject();
                        addLog("Auto-rejected incoming call (Receive not implemented fully yet)");
                    }
                }
            });

            await ua.start();
            userAgentRef.current = ua;
            addLog("User Agent Started.");

            // Register only if config.uri suggests a registrar (most echos are just Direct IP connection, no registration needed sometimes)
            // But let's try to register.
            const registerer = new Registerer(ua);

            // Setup Registerer Delegate for feedback
            registerer.stateChange.addListener((newState) => {
                if (newState === 'Registered') {
                    setStatus('REGISTERED');
                    addLog("SIP Registration Successful.");
                }
                if (newState === 'Unregistered') {
                    setStatus('CONNECTED'); // Fallback to just WS connected
                    addLog("SIP Unregistered.");
                }
                if (newState === 'Terminated') {
                    setStatus('DISCONNECTED');
                }
            });

            try {
                await registerer.register();
                registererRef.current = registerer;
            } catch (regErr) {
                addLog(`Registration warning: ${regErr.message} (Might be anonymous/guest path)`);
                // If registration fails but WS connected, we might still be able to make direct calls
                setStatus('CONNECTED');
            }

        } catch (e) {
            addLog(`Connection Error: ${e.message}`);
            setStatus('FAILED');
        }
    };

    const makeCall = async () => {
        if (!userAgentRef.current || !dialString) return;

        setStatus('CALLING');
        addLog(`Calling: ${dialString}...`);

        // Handle shorthand (append domain if missing)
        let targetStr = dialString;
        if (!targetStr.includes('@') && config.uri.includes('@')) {
            const domain = config.uri.split('@')[1];
            targetStr = `${targetStr}@${domain}`;
        }

        const target = UserAgent.makeURI(targetStr.includes('sip:') ? targetStr : `sip:${targetStr}`);
        if (!target) {
            addLog("Invalid Target URI");
            setStatus('REGISTERED');
            return;
        }

        const inviter = new Inviter(userAgentRef.current, target, {
            sessionDescriptionHandlerOptions: {
                constraints: { audio: true, video: false }
            }
        });

        inviter.stateChange.addListener((newState) => {
            addLog(`Session State: ${newState}`);
            if (newState === SessionState.Established) {
                setStatus('INCALL');
                startTimer();
                setupRemoteAudio(inviter);
            } else if (newState === SessionState.Terminated) {
                setStatus(userAgentRef.current.state === 'Started' ? 'REGISTERED' : 'CONNECTED'); // Back to ready
                stopTimer();
                setSessionDuration(0);
                sessionRef.current = null;
            }
        });

        await inviter.invite();
        sessionRef.current = inviter;
    };

    const hangup = () => {
        if (sessionRef.current) {
            sessionRef.current.bye(); // Or cancel if ringing?
            // Safer to check state
            if (sessionRef.current.state === SessionState.Initial || sessionRef.current.state === SessionState.Establishing) {
                sessionRef.current.cancel();
            } else {
                sessionRef.current.bye();
            }
        }
    };

    const setupRemoteAudio = (session) => {
        const stream = new MediaStream();
        // sip.js v0.20+ approach might differ, usually tracks are in sessionDescriptionHandler
        // Using session.sessionDescriptionHandler.peerConnection.getReceivers()
        if (session.sessionDescriptionHandler && session.sessionDescriptionHandler.peerConnection) {
            session.sessionDescriptionHandler.peerConnection.getReceivers().forEach((receiver) => {
                if (receiver.track) stream.addTrack(receiver.track);
            });
        }

        if (audioRef.current) {
            audioRef.current.srcObject = stream;
            audioRef.current.play();
        }
    };

    const startTimer = () => {
        stopTimer();
        timerRef.current = setInterval(() => setSessionDuration(p => p + 1), 1000);
    };

    const stopTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
    };

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleKeypad = (key) => setDialString(prev => prev + key);

    return (
        <div className="h-full bg-black/90 p-8 flex gap-8 font-mono animate-fade-in text-white">
            {/* Audio Element */}
            <audio ref={audioRef} hidden />

            {/* Left Panel: Phone UI */}
            <div className="w-[380px] flex flex-col gap-6">
                {/* Status Header */}
                <div className="bg-[#111] border border-cyan-900/50 p-4 rounded-xl flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                        <Wifi className={`w-5 h-5 ${['REGISTERED', 'INCALL', 'CONNECTED'].includes(status) ? 'text-green-500 animate-pulse' : 'text-gray-600'}`} />
                        <span className={`font-bold ${status === 'REGISTERED' ? 'text-green-400' : status === 'INCALL' ? 'text-red-400' : status === 'CONNECTED' ? 'text-yellow-400' : 'text-gray-500'}`}>
                            {status}
                        </span>
                    </div>
                    <div className="text-xs text-cyan-700">{config.displayName}</div>
                </div>

                {/* Display Screen */}
                <div className="bg-black border-2 border-cyan-900 rounded-xl p-6 h-32 flex flex-col justify-center items-end relative overflow-hidden shadow-[inset_0_0_20px_rgba(8,145,178,0.2)]">
                    <div className="text-4xl text-cyan-400 font-black tracking-widest break-all text-right w-full">
                        {dialString || <span className="text-cyan-900 animate-pulse">_</span>}
                    </div>
                    <div className="text-cyan-700 text-sm mt-2">{status === 'INCALL' ? formatTime(sessionDuration) : 'Ready to Dial'}</div>
                </div>

                {/* Keypad */}
                <div className="grid grid-cols-3 gap-4">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(key => (
                        <button
                            key={key}
                            onClick={() => handleKeypad(key)}
                            className="h-16 rounded-xl bg-[#1a1a1a] hover:bg-cyan-900/40 text-cyan-200 text-2xl font-bold border border-white/5 shadow-md active:scale-95 transition-all flex items-center justify-center"
                        >
                            {key}
                        </button>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-4">
                    <button onClick={connectSIP} className={`h-16 rounded-xl text-white flex items-center justify-center ${status === 'DISCONNECTED' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-cyan-900/50 border border-cyan-500'}`}>
                        <Settings className={`w-6 h-6 ${status !== 'DISCONNECTED' ? 'animate-spin-slow' : ''}`} />
                    </button>

                    {status === 'INCALL' ? (
                        <button
                            onClick={hangup}
                            className="h-16 rounded-xl bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse"
                        >
                            <PhoneOff className="w-8 h-8" />
                        </button>
                    ) : (
                        <button
                            onClick={makeCall}
                            disabled={!['REGISTERED', 'CONNECTED'].includes(status)}
                            className={`h-16 rounded-xl text-white flex items-center justify-center shadow-lg transition-all ${['REGISTERED', 'CONNECTED'].includes(status) ? 'bg-green-600 hover:bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]' : 'bg-gray-800 cursor-not-allowed opacity-50'}`}
                        >
                            <Phone className="w-8 h-8" />
                        </button>
                    )}

                    <button
                        onClick={() => setDialString(prev => prev.slice(0, -1))}
                        className="h-16 rounded-xl bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center"
                    >
                        <Delete className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Right Panel: Config & Logs */}
            <div className="flex-1 flex flex-col gap-6">
                {/* Config Panel */}
                <div className="bg-[#111] border border-cyan-900/30 rounded-xl p-6 relative">
                    <h3 className="text-cyan-500 font-bold mb-4 flex items-center gap-2">
                        <Settings className="w-4 h-4" /> SIP CONFIGURATION (VoIP)
                    </h3>

                    <div className="absolute top-6 right-6">
                        <button onClick={() => setShowPresets(!showPresets)} className="text-xs bg-cyan-900/30 text-cyan-400 px-3 py-1 rounded border border-cyan-500/30 hover:bg-cyan-800/50 flex items-center gap-2">
                            Load Preset <ChevronDown className="w-3 h-3" />
                        </button>
                        {showPresets && (
                            <div className="absolute right-0 top-8 bg-black border border-cyan-900 rounded-xl shadow-xl z-20 w-48 overflow-hidden">
                                {PRESETS.map((p, i) => (
                                    <button key={i} onClick={() => loadPreset(p)} className="w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-cyan-900/30 hover:text-white border-b border-white/5 last:border-none">
                                        {p.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 block mb-1">WS SERVER (WSS Only)</label>
                            <input
                                type="text"
                                value={config.wsServers}
                                onChange={e => setConfig({ ...config, wsServers: e.target.value })}
                                placeholder="wss://sip.example.com:8089/ws"
                                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 block mb-1">SIP URI (User)</label>
                            <input
                                type="text"
                                value={config.uri}
                                onChange={e => setConfig({ ...config, uri: e.target.value })}
                                placeholder="sip:user@example.com"
                                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 block mb-1">PASSWORD</label>
                            <input
                                type="password"
                                value={config.password}
                                onChange={e => setConfig({ ...config, password: e.target.value })}
                                placeholder="********"
                                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 block mb-1">DISPLAY NAME</label>
                            <input
                                type="text"
                                value={config.displayName}
                                onChange={e => setConfig({ ...config, displayName: e.target.value })}
                                placeholder="Agent 47"
                                className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Logs */}
                <div className="flex-1 bg-black border border-green-900/30 rounded-xl p-4 overflow-hidden flex flex-col">
                    <h3 className="text-green-600 font-bold mb-2 text-xs">SYSTEM LOGS</h3>
                    <div className="flex-1 overflow-y-auto space-y-1 font-mono text-xs text-gray-400">
                        {logs.map((L, i) => (
                            <div key={i} className="border-b border-white/5 pb-0.5">{L}</div>
                        ))}
                        {logs.length === 0 && <div className="text-gray-700 italic">No activity recorded.</div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommsSystem;
