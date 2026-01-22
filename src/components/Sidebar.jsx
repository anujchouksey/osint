import React from 'react';
import { MapPin, Globe, Search, Smartphone, Shield, Radio, Camera, AlertTriangle, Package, Terminal, Activity, FileSearch, Database, ChevronLeft, ChevronRight, Menu } from 'lucide-react';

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
        { id: 'command-center', label: 'Command Center (Warp)', icon: Terminal },
        { id: 'webcheck', label: 'Web-Check Analyzer', icon: Globe },
        { id: 'recon', label: 'Recon Toolbox', icon: Package },
        { id: 'activerecon', label: 'Active Simulation', icon: Activity },
    ];

    const NavButton = ({ item }) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;
        return (
            <button
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                    ? 'bg-primary/20 text-primary border border-primary/20'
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
                {isActive && isCollapsed && (
                    <div className="absolute right-1 top-1 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                )}
            </button>
        );
    };

    return (
        <div
            className={`${isCollapsed ? 'w-20' : 'w-64'} h-screen bg-surface border-r border-white/10 flex flex-col transition-all duration-300 ease-in-out relative z-40 shadow-2xl`}
        >
            {/* Collapse Toggle */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-8 bg-surface border border-white/10 rounded-full p-1 text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-50 transform hover:scale-110"
            >
                {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
            </button>

            {/* Header */}
            <div className={`flex items-center gap-3 px-4 py-6 mb-4 ${isCollapsed ? 'justify-center' : ''}`}>
                <div className="p-2 bg-primary/20 rounded-lg flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                </div>
                {!isCollapsed && (
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 whitespace-nowrap overflow-hidden animate-fade-in">
                        OSINT Tool
                    </h1>
                )}
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden space-y-6 custom-scrollbar px-2">
                <nav className="space-y-1">
                    {!isCollapsed && <div className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 animate-fade-in">Core Modules</div>}
                    {menuItems.map((item) => (
                        <NavButton key={item.id} item={item} />
                    ))}
                </nav>

                <nav className="space-y-1">
                    {!isCollapsed && <div className="px-2 text-xs font-semibold text-red-500/80 uppercase tracking-wider mb-2 animate-fade-in">Ethical Hacker</div>}
                    {advancedItems.map((item) => (
                        <NavButton key={item.id} item={item} />
                    ))}
                </nav>
            </div>

            <div className={`mt-auto px-4 py-4 text-xs text-center text-gray-500 border-t border-white/5 whitespace-nowrap overflow-hidden ${isCollapsed ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
                &copy; 2026 Semantic
            </div>
        </div>
    );
};

export default Sidebar;
