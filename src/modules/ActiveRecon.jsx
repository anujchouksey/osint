import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Terminal, Share2, Activity, Globe, Server, Shield, AlertTriangle } from 'lucide-react';

const ActiveRecon = () => {
    const [target, setTarget] = useState('');
    const [scanning, setScanning] = useState(false);
    const [logs, setLogs] = useState([]);
    const [nodes, setNodes] = useState([]);
    const terminalsRef = useRef(null);

    const addLog = (msg, color = 'text-green-400') => {
        setLogs(prev => [...prev, { msg, color, ts: new Date().toLocaleTimeString() }]);
    };

    const addNode = (node) => {
        setNodes(prev => {
            // Avoid duplicates
            if (prev.find(n => n.id === node.id)) return prev;
            // Simple positioning logic
            const offset = prev.length * 5;
            // Random scatter around center
            const angle = Math.random() * 2 * Math.PI;
            const radius = 20 + Math.random() * 20;
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);

            return [...prev, { ...node, x: Math.max(10, Math.min(90, x)), y: Math.max(10, Math.min(90, y)) }];
        });
    };

    const runScan = async () => {
        if (!target) return;
        setScanning(true);
        setLogs([]);
        setNodes([]);

        // Initial Node
        addNode({ id: 'root', label: target, type: 'domain', x: 50, y: 50 });
        addLog(`[MASTER] Starting Active Scan on target: ${target}`, 'text-white');

        try {
            // STEP 1: DNS Resolution (Google Dictionary)
            addLog(`[DNS] Querying Google DNS for A records...`);
            const dnsRes = await fetch(`https://dns.google/resolve?name=${target}`);
            const dnsData = await dnsRes.json();

            if (dnsData.Answer) {
                dnsData.Answer.forEach(ans => {
                    if (ans.type === 1) { // A record
                        addLog(`[DNS] Resolved IP (A): ${ans.data}`, 'text-blue-400');
                        addNode({ id: `ip-${ans.data}`, label: ans.data, type: 'ip' });
                    }
                });
            } else {
                addLog(`[DNS] No A records found or resolution failed.`, 'text-yellow-400');
            }

            // STEP 2: Certificate Transparency (Subdomain Enumeration) like Sublist3r
            addLog(`[CRT.SH] Enumerating subdomains via Certificate Transparency...`);

            // Note: crt.sh can be slow or hit CORS. We try best effort.
            try {
                const crtRes = await fetch(`https://crt.sh/?q=%.${target}&output=json`);
                if (!crtRes.ok) throw new Error('crt.sh API unavailable');

                const crtData = await crtRes.json();

                // Extract Unique Subdomains
                const uniqueDomains = new Set();
                crtData.forEach(entry => {
                    const name = entry.name_value;
                    // Handle multi-line names and wildcards
                    name.split('\n').forEach(sub => {
                        if (sub.includes('*')) return; // skip wildcards
                        if (sub.toLowerCase() === target.toLowerCase()) return; // skip self
                        uniqueDomains.add(sub.toLowerCase());
                    });
                });

                const subdomains = Array.from(uniqueDomains).slice(0, 15); // Limit to 15 for visualization
                addLog(`[CRT.SH] Found ${uniqueDomains.size} subdomains. Visualizing top ${subdomains.length}...`, 'text-purple-400');

                subdomains.forEach(sub => {
                    addLog(`[DISCOVERY] Subdomain found: ${sub}`, 'text-green-400');
                    addNode({ id: `sub-${sub}`, label: sub.replace(`.${target}`, ''), type: 'subdomain' });
                });

                if (uniqueDomains.size > 15) {
                    addLog(`[INFO] Truncated ${uniqueDomains.size - 15} additional subdomains to prevent graph overflow.`, 'text-gray-400');
                }

            } catch (err) {
                console.error(err);
                addLog(`[CRT.SH] Failed to fetch subdomains: ${err.message}. This might be a CORS block by the browser.`, 'text-red-400');
                addLog(`[TIP] Try installing a CORS Unblock extension if this persists, or use the Command Generator in Auto-Recon.`, 'text-gray-500');
            }

            // STEP 3: Port Scan Logic (Simulated for safety/browser-limits)
            // Real port scanning is impossible from browser due to raw socket restrictions.
            addLog(`[NMAP] Browser restriction: Cannot perform raw port scan.`, 'text-yellow-500');
            addLog(`[NMAP] Skipping active port probe.`, 'text-gray-500');

        } catch (error) {
            addLog(`[ERROR] Scan failed: ${error.message}`, 'text-red-500');
        } finally {
            setScanning(false);
            addLog(`[MASTER] Scan Complete.`, 'text-white');
        }
    };

    // Auto-scroll terminal
    useEffect(() => {
        if (terminalsRef.current) {
            terminalsRef.current.scrollTop = terminalsRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="h-full flex flex-col animate-fade-in space-y-4">
            {/* Header / Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-1">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Activity className="w-8 h-8 text-primary" />
                        Active Recon Visualizer
                    </h2>
                    <p className="text-gray-400 text-sm">Live execution: Google DNS (Resolution) + crt.sh (Subdomains)</p>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <input
                            type="text"
                            placeholder="Target (e.g. tesla.com)"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="w-full bg-surface border border-white/10 rounded-xl px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        />
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    </div>
                    <button
                        onClick={runScan}
                        disabled={!target || scanning}
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl font-medium flex items-center gap-2 disabled:opacity-50 transition-all"
                    >
                        {scanning ? <Square className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
                        {scanning ? 'Scanning...' : 'Start Live Scan'}
                    </button>
                </div>
            </div>

            {/* Main Viz Area */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                {/* Terminal Window */}
                <div className="lg:col-span-1 bg-black/90 border border-white/10 rounded-xl flex flex-col overflow-hidden shadow-2xl font-mono text-xs md:text-sm">
                    <div className="bg-white/5 p-2 flex items-center gap-2 border-b border-white/5">
                        <Terminal className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">console -- active-recon-engine</span>
                    </div>
                    <div ref={terminalsRef} className="flex-1 p-4 overflow-y-auto space-y-1 custom-scrollbar">
                        {logs.length === 0 && <div className="text-gray-600 italic">System Ready. Enter a domain to begin real OSINT gathering.</div>}
                        {logs.map((log, i) => (
                            <div key={i} className={`${log.color} break-all`}>
                                <span className="opacity-50 mr-2">[{log.ts}]</span>
                                {log.msg}
                            </div>
                        ))}
                        {scanning && <div className="text-green-400 animate-pulse">_</div>}
                    </div>
                </div>

                {/* Graph Visualizer */}
                <div className="lg:col-span-2 bg-[#0f172a] border border-white/10 rounded-xl relative overflow-hidden flex items-center justify-center p-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
                    <div className="absolute top-4 left-4 bg-black/50 p-2 rounded-lg backdrop-blur-sm border border-white/5 z-20">
                        <div className="text-xs text-gray-400 font-bold uppercase mb-1 flex items-center gap-2">
                            <Share2 className="w-4 h-4 text-secondary" /> Graph View (Live Data)
                        </div>
                        <div className="text-[10px] text-gray-500">Nodes: {nodes.length} | Links: {Math.max(0, nodes.length - 1)}</div>
                        <div className="mt-2 text-[10px] text-gray-600 border-t border-white/5 pt-1">
                            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary"></div> Domain</div>
                            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> IP Address</div>
                            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-purple-500"></div> Subdomain</div>
                        </div>
                    </div>

                    {nodes.length === 0 && (
                        <div className="text-center text-gray-500 z-10">
                            <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p>No active graph data. Start a scan to generate nodes.</p>
                        </div>
                    )}

                    {/* Simple Force-Directed Layout Simulation (CSS Absolute) */}
                    <div className="relative w-full h-full">
                        {nodes.map((node, i) => (
                            <React.Fragment key={node.id}>
                                {/* Draw Line to Root (Simple Star Topology) */}
                                {node.id !== 'root' && (
                                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                                        <line
                                            x1={`${nodes[0].x}%`} y1={`${nodes[0].y}%`}
                                            x2={`${node.x}%`} y2={`${node.y}%`}
                                            stroke="rgba(255,255,255,0.1)" strokeWidth="1"
                                        />
                                    </svg>
                                )}

                                <div
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 transition-all duration-500 group cursor-pointer"
                                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                >
                                    <div className={`
                                        w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] border-2 transition-transform group-hover:scale-110
                                        ${node.type === 'domain' ? 'bg-primary/20 border-primary text-primary' : ''}
                                        ${node.type === 'ip' ? 'bg-blue-500/20 border-blue-500 text-blue-500' : ''}
                                        ${node.type === 'server' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : ''}
                                        ${node.type === 'subdomain' ? 'bg-purple-500/20 border-purple-500 text-purple-500' : ''}
                                    `}>
                                        {node.type === 'domain' && <Globe className="w-5 h-5" />}
                                        {node.type === 'ip' && <Activity className="w-5 h-5" />}
                                        {node.type === 'server' && <Server className="w-5 h-5" />}
                                        {node.type === 'subdomain' && <Server className="w-4 h-4" />}
                                    </div>
                                    <span className="text-[10px] md:text-xs font-bold px-2 py-1 bg-black/80 rounded text-center max-w-[120px] truncate border border-white/5 group-hover:max-w-none hover:z-50">
                                        {node.label}
                                    </span>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActiveRecon;
