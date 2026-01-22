import React from 'react';
import { MapPin, Globe, Search, Smartphone, Shield, Radio, Camera, AlertTriangle, Package, Terminal, Activity, FileSearch, Database } from 'lucide-react';

const Sidebar = ({ activeModule, setActiveModule }) => {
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
        { id: 'recon-shop', label: 'Recon Toolbox', icon: Package },
        { id: 'activerecon', label: 'Active Simulation', icon: Activity },
    ];

    const NavButton = ({ item }) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;
        return (
            <button
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                    ? 'bg-primary/20 text-primary border border-primary/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
            >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                )}
            </button>
        );
    };

    return (
        <div className="w-64 h-screen bg-surface border-r border-white/10 flex flex-col p-4">
            <div className="flex items-center gap-3 px-4 py-6 mb-4">
                <div className="p-2 bg-primary/20 rounded-lg">
                    <Shield className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    OSINT Tool
                </h1>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 custom-scrollbar">
                <nav className="space-y-1">
                    <div className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Core Modules</div>
                    {menuItems.map((item) => (
                        <NavButton key={item.id} item={item} />
                    ))}
                </nav>

                <nav className="space-y-1">
                    <div className="px-4 text-xs font-semibold text-red-500/80 uppercase tracking-wider mb-2">Ethical Hacker</div>
                    {advancedItems.map((item) => (
                        <NavButton key={item.id} item={item} />
                    ))}
                </nav>
            </div>

            <div className="mt-auto px-4 py-4 text-xs text-center text-gray-500 border-t border-white/5">
                &copy; 2026 Semantic Intelligence
            </div>
        </div>
    );
};

export default Sidebar;
