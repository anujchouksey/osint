import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import IpIntel from './modules/IpIntel';
import DomainIntel from './modules/DomainIntel';
import UsernameIntel from './modules/UsernameIntel';
import PhoneIntel from './modules/PhoneIntel';
import SigintIntel from './modules/SigintIntel';
import ImintIntel from './modules/ImintIntel';
import VulnScanner from './modules/VulnScanner';
import WebCheck from './modules/WebCheck';
import ReconToolbox from './modules/ReconToolbox';
import AutoRecon from './modules/AutoRecon';
import ActiveRecon from './modules/ActiveRecon';

import MediaForensics from './modules/MediaForensics';
import AdvancedRecon from './modules/AdvancedRecon';
import CommsSystem from './modules/CommsSystem';

function App() {
  const [activeModule, setActiveModule] = useState('ip');
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#0f0f1a] to-[#0a0a0a] text-white font-sans selection:bg-primary/30 overflow-hidden">
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main className="flex-1 p-4 lg:p-12 transition-all duration-300 ease-in-out h-screen overflow-y-auto w-full relative">
        {/* Warp.dev style gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

        <header className="flex justify-between items-center mb-12 animate-slide-down max-w-7xl mx-auto relative z-10">
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              {activeModule === 'ip' && 'IP Intelligence'}
              {activeModule === 'domain' && 'Domain Intelligence'}
              {activeModule === 'username' && 'Username Intelligence'}
              {activeModule === 'phone' && 'Phone Number Analysis'}
              {activeModule === 'sigint' && 'SIGINT Operations'}
              {activeModule === 'imint' && 'IMINT Operations'}
              {activeModule === 'media-forensics' && 'Media Forensics Lab'}
              {activeModule === 'vuln' && 'Vulnerability Scanner'}
              {activeModule === 'advanced-recon' && 'Advanced Passive Recon'}
              {activeModule === 'auto-recon' && 'Auto-Recon Operations'}
              {activeModule === 'command-center' && 'Warp Command Center'}
              {activeModule === 'webcheck' && 'Web-Check Analyzer'}
              {activeModule === 'recon' && 'Recon Toolbox'}
              {activeModule === 'comms' && 'Global Secure Communications'}
            </h1>
            <p className="text-gray-400 mt-2 font-light">
              {activeModule === 'ip' && 'Geolocation and network analysis module'}
              {activeModule === 'domain' && 'DNS enumeration and record analysis'}
              {activeModule === 'username' && 'Cross-platform identity verification'}
              {activeModule === 'phone' && 'International number validation and metadata'}
              {activeModule === 'sigint' && 'Signal analysis and MAC vendor lookup'}
              {activeModule === 'imint' && 'Image verification and reverse search'}
              {activeModule === 'media-forensics' && 'Deep file analysis and metadata extraction'}
              {activeModule === 'vuln' && 'Passive vulnerability assessment and command generation'}
              {activeModule === 'advanced-recon' && 'Advanced passive intelligence gathering'}
              {activeModule === 'auto-recon' && 'Automated reconnaissance command generation'}
              {activeModule === 'command-center' && 'Next-gen terminal interface with AI blocks'}
              {activeModule === 'webcheck' && 'Comprehensive site intelligence and security auditing'}
              {activeModule === 'recon' && 'Curated OSINT tools and resources'}
              {activeModule === 'comms' && 'Encrypted SIP/VoIP Softphone and Signal System'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-surface rounded-full border border-white/10 text-xs font-mono text-primary animate-pulse">
              SYSTEM ONLINE
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center justify-center font-bold text-black transform hover:scale-110 transition-transform cursor-pointer">
              JD
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {activeModule === 'ip' && <IpIntel />}
          {activeModule === 'domain' && <DomainIntel />}
          {activeModule === 'username' && <UsernameIntel />}
          {activeModule === 'phone' && <PhoneIntel />}
          {activeModule === 'sigint' && <SigintIntel />}
          {activeModule === 'imint' && <ImintIntel />}
          {activeModule === 'media-forensics' && <MediaForensics />}
          {activeModule === 'vuln' && <VulnScanner />}
          {activeModule === 'advanced-recon' && <AdvancedRecon />}
          {activeModule === 'auto-recon' && <AutoRecon />}
          {activeModule === 'command-center' && <CommandCenter />}
          {activeModule === 'webcheck' && <WebCheck />}
          {activeModule === 'recon' && <ReconToolbox />}
          {activeModule === 'comms' && <CommsSystem />}
        </div>
      </main>
    </div>
  );
}

export default App;
