import React from 'react';
import { MapPin, Globe, Search, Smartphone, Shield, Radio, Camera, AlertTriangle, Package, Terminal, Activity, FileSearch, Database, ChevronLeft, ChevronRight, Menu, Phone } from 'lucide-react';

const Sidebar = ({ activeModule, setActiveModule, isCollapsed, setIsCollapsed }) => {
    const menuItems = [
        { id: 'ip', label: 'IP Intelligence', icon: MapPin },
        { id: 'domain', label: 'Domain Intel', icon: Globe },
        { id: 'username', label: 'Username Search', icon: Search },
        { id: 'phone', label: 'Phone Analysis', icon: Smartphone },
    ];

    const advancedItems = [
        { id: 'sigint', label: 'SIGINT', icon: Radio },
        { id: 'imint', label: 'IMINT', icon: Camera },
        { id: 'media-forensics', label: 'Media Forensics', icon: FileSearch },
        { id: 'vuln', label: 'Vuln Scanner', icon: AlertTriangle },
        { id: 'advanced-recon', label: 'Advanced Passive', icon: Database },
        { id: 'auto-recon', label: 'Auto-Recon Ops', icon: Terminal },
        { id: 'command-center', label: 'Command Center', icon: Terminal },
        { id: 'webcheck', label: 'Web-Check', icon: Globe },
        { id: 'recon', label: 'Recon Toolbox', icon: Package },
        { id: 'activerecon', label: 'Active Simulation', icon: Activity },
        { id: 'comms', label: 'Global Comms', icon: Phone },
    ];

    const NavButton = ({ item }) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;
        return (
            <button
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                    ? 'bg-primary/20 text-primary border border-primary/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    } ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? item.label : ''}
            >
                <Icon className={`min-w-[20px] h-5 ${isCollapsed ? 'w-6 h-6' : 'w-5 h-5'}`} />
                {!isCollapsed && (
                    <span className="font-medium text-sm whitespace-nowrap overflow-hidden transition-all duration-300 animate-fade-in">
                        {item.label}
                    </span>
                )}
                {isActive && !isCollapsed && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                )}
            </button>
        );
    };

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-72'} bg-black/40 backdrop-blur-xl border-r border-white/10 p-4 flex flex-col gap-6 transition-all duration-300 ease-in-out relative overflow-hidden`}>
            {/* Warp.dev gradient accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary opacity-50" />

            {/* Header */}
            <div className="flex items-center justify-between mb-2 relative z-10">
                {!isCollapsed && (
                    <div className="flex items-center gap-2 animate-fade-in">
                        <Shield className="w-8 h-8 text-primary drop-shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                        <div>
                            <h2 className="text-lg font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">OSINT</h2>
                            <p className="text-[10px] text-gray-500 font-mono">v2.0</p>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                    title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>

            {/* Core Modules */}
            <nav className="flex-1 overflow-y-auto custom-scrollbar space-y-1 relative z-10">
                {!isCollapsed && <div className="text-xs font-semibold text-gray-500 mb-2 px-3">CORE MODULES</div>}
                {menuItems.map(item => <NavButton key={item.id} item={item} />)}

                {!isCollapsed && <div className="text-xs font-semibold text-gray-500 mb-2 px-3 mt-6">ADVANCED OPS</div>}
                {advancedItems.map(item => <NavButton key={item.id} item={item} />)}
            </nav>

            {/* Footer */}
            {!isCollapsed && (
                <div className="border-t border-white/10 pt-4 text-center relative z-10">
                    <p className="text-xs text-gray-500 font-mono">Powered by OSINT</p>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
