import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Command, Zap, Play, ChevronRight, Hash, Clock, MoreHorizontal, Cpu, GitBranch, Github, Shield, Globe } from 'lucide-react';

const CommandCenter = () => {
    const [input, setInput] = useState('');
    const [blocks, setBlocks] = useState([
        {
            id: 1,
            cmd: 'whoami',
            output: 'osint-operative@cyber-command',
            time: '10:42 AM',
            status: 'success'
        },
        {
            id: 2,
            cmd: 'recon-ng --target example.com',
            output: `[+] Enumerating subdomains...
[+] Found 12 subdomains
[+] Checking SSL certificates...
[!] 2 Weak Ciphers Detected
[+] Scan Complete. Report saved to /ops/recon/example_com.json`,
            time: '10:43 AM',
            status: 'success'
        }
    ]);
    const endRef = useRef(null);

    const scrollToBottom = () => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [blocks]);

    const handleCommand = (e) => {
        if (e.key === 'Enter' && input) {
            const newBlock = {
                id: Date.now(),
                cmd: input,
                output: simulateOutput(input),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'success'
            };
            setBlocks([...blocks, newBlock]);
            setInput('');
        }
    };

    const simulateOutput = (cmd) => {
        if (cmd.includes('help')) return 'Available Commands: scan, recon, intel, clear, exit';
        if (cmd.includes('clear')) {
            setBlocks([]);
            return '';
        }
        return `[EXEC] Running ${cmd}...\nWaiting for module response...\n[+] Operation initialized successfully.`;
    };

    // Suggestions / AI Mock
    const suggestion = input.length > 2 ? " --verbose --all" : "";

    return (
        <div className="min-h-screen bg-[#0E1117] text-gray-300 font-mono flex flex-col pt-4 overflow-hidden animate-fade-in relative">
            {/* Background Texture mock */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4d4d4d 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

            {/* Header / Tabs */}
            <div className="flex items-center justify-between px-4 border-b border-white/5 pb-2 bg-[#0E1117]/90 backdrop-blur z-20">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-t-lg border-t border-x border-white/5 text-xs text-white">
                        <Terminal className="w-3 h-3 text-purple-400" />
                        <span>local-ops</span>
                        <XButton />
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-t-lg hover:bg-white/5 text-xs text-gray-500 cursor-pointer transition-colors">
                        <Terminal className="w-3 h-3" />
                        <span>remote-relay</span>
                    </div>
                    <button className="p-1 hover:bg-white/10 rounded ml-2">
                        <Play className="w-3 h-3 text-green-400" />
                    </button>
                </div>
                <div className="text-xs text-gray-600 flex gap-4">
                    <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU: 12%</span>
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> MEM: 34%</span>
                </div>
            </div>

            {/* Terminal Blocks Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar z-10 pb-32">
                {blocks.map(block => (
                    <div key={block.id} className="group flex flex-col relative animate-slide-up">
                        {/* Block Header */}
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-1 opacity-50 group-hover:opacity-100 transition-opacity">
                            <span className="text-purple-400 font-bold flex items-center gap-1">
                                <ChevronRight className="w-3 h-3" /> ~/ops/commands
                            </span>
                            <span>•</span>
                            <Clock className="w-3 h-3" /> {block.time}
                        </div>

                        {/* Block Content (Command + Output) */}
                        <div className="bg-[#161B22]/80 border border-white/5 rounded-lg overflow-hidden backdrop-blur-sm shadow-xl hover:border-purple-500/20 transition-all">
                            {/* Command Bar */}
                            <div className="bg-white/5 px-4 py-2 flex items-center justify-between border-b border-white/5">
                                <div className="font-bold text-green-400 flex items-center gap-2">
                                    <span className="text-pink-500">➜</span> {block.cmd}
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1 hover:bg-white/10 rounded text-gray-400" title="Copy Output"><MoreHorizontal className="w-3 h-3" /></button>
                                </div>
                            </div>
                            {/* Output */}
                            {block.output && (
                                <div className="p-4 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed selection:bg-purple-500/30">
                                    {block.output}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={endRef}></div>
            </div>

            {/* Input Editor (Warp Style) */}
            <div className="p-4 bg-[#0E1117] border-t border-white/10 relative z-30">
                <div className="max-w-4xl mx-auto">
                    <div className="relative group bg-[#161B22] border border-white/10 rounded-xl shadow-2xl overflow-hidden focus-within:ring-2 focus-within:ring-purple-500/50 focus-within:border-purple-500 transition-all">
                        {/* AI Suggestion Banner */}
                        <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 px-4 py-1 flex items-center justify-between border-b border-white/5">
                            <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider flex items-center gap-1">
                                <Zap className="w-3 h-3" /> AI Validated
                            </span>
                            <span className="text-[10px] text-gray-500">CMD+K for actions</span>
                        </div>

                        <div className="flex items-center px-4 py-3">
                            <span className="text-pink-500 mr-3 font-bold">➜</span>
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleCommand}
                                    className="w-full bg-transparent text-white font-mono outline-none text-lg relative z-10 placeholder-transparent"
                                    autoFocus
                                />
                                {/* Ghost Text */}
                                <div className="absolute inset-0 pointer-events-none text-lg font-mono">
                                    <span className="text-transparent">{input}</span>
                                    <span className="text-gray-600 italic opacity-50">{suggestion}</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-1.5 bg-white/10 rounded hover:bg-white/20 transition-colors">
                                    <Command className="w-4 h-4 text-gray-400" />
                                </button>
                                <button className="p-1.5 bg-purple-600/20 rounded hover:bg-purple-600/40 transition-colors">
                                    <Play className="w-4 h-4 text-purple-400" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Context Menu Mock */}
                    {input.length > 0 && (
                        <div className="absolute bottom-20 left-4 bg-[#1F2428] border border-white/10 rounded-lg shadow-xl p-2 min-w-[200px] animate-slide-up">
                            <div className="text-[10px] text-gray-500 uppercase px-2 mb-1">Completions</div>
                            <div className="flex items-center gap-2 px-2 py-1.5 bg-purple-500/20 rounded text-sm text-white cursor-pointer">
                                <Terminal className="w-3 h-3" /> <span>{input} --verbose</span>
                            </div>
                            <div className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/5 rounded text-sm text-gray-400 cursor-pointer">
                                <Terminal className="w-3 h-3" /> <span>{input} --help</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const XButton = () => (
    <div className="w-3 h-3 rounded-full hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors group">
        <span className="hidden group-hover:block text-[8px] leading-none">×</span>
    </div>
);

export default CommandCenter;
