import React from 'react';
import { Check, Star, Zap, Shield, Users, Command, Terminal } from 'lucide-react';

const PricingPlans = () => {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white overflow-y-auto pb-20 font-sans animate-fade-in relative selection:bg-[#F2A2DA] selection:text-black">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-20 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-white/10 rounded-full mb-4">
                        <span className="w-2 h-2 rounded-full bg-[#12d1b9] animate-pulse"></span>
                        <span className="text-xs font-bold text-[#12d1b9] uppercase tracking-widest">Pricing</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                        Power to the <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#12d1b9] via-[#2F80ED] to-[#B34BF5]">People.</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Warp is free for individuals. Teams and Enterprises pay for advanced collaboration, security, and AI features.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Free Plan */}
                    <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all hover:translate-y-[-4px] duration-300">
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
                            <p className="text-gray-400 text-sm">For individuals and hobbyists.</p>
                        </div>
                        <div className="mb-8">
                            <span className="text-5xl font-bold">$0</span>
                            <span className="text-gray-500 text-lg"> / forever</span>
                        </div>
                        <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition-all mb-8 border border-white/5 active:scale-95">
                            Download Now
                        </button>
                        <div className="space-y-4 flex-1">
                            <Feature text="Modern Terminal IDE" />
                            <Feature text="AI Command Suggestions" />
                            <Feature text="Block-based Output" />
                            <Feature text="Personal Workflows" />
                            <Feature text="Basic Themes" />
                        </div>
                    </div>

                    {/* Team Plan */}
                    <div className="bg-[#111111] border border-[#2F80ED]/30 rounded-2xl p-8 flex flex-col relative overflow-hidden group hover:border-[#2F80ED]/60 transition-all hover:translate-y-[-4px] duration-300 transform scale-105 shadow-2xl shadow-blue-900/10">
                        {/* Gradient Border Overlay */}
                        <div className="absolute inset-0 border-2 border-transparent rounded-2xl bg-gradient-to-b from-[#2F80ED] to-purple-600 opacity-20 pointer-events-none"></div>

                        <div className="absolute top-0 right-0 bg-gradient-to-l from-[#2F80ED] to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                            Most Popular
                        </div>

                        <div className="mb-4 relative z-10">
                            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">Team</h3>
                            <p className="text-gray-400 text-sm">For efficient engineering teams.</p>
                        </div>
                        <div className="mb-8 relative z-10">
                            <span className="text-5xl font-bold">$12</span>
                            <span className="text-gray-500 text-lg"> / user / mo</span>
                        </div>
                        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition-all mb-8 shadow-lg shadow-blue-900/20 active:scale-95 relative z-10">
                            Start Free Trial
                        </button>
                        <div className="space-y-4 flex-1 relative z-10">
                            <Feature text="Shared Team Workflows" highlight />
                            <Feature text="Real-time Collaboration" highlight />
                            <Feature text="Advanced AI Usage Limits" />
                            <Feature text="Priority Support" />
                            <Feature text="SSO (Google/GitHub)" />
                        </div>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all hover:translate-y-[-4px] duration-300">
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                            <p className="text-gray-400 text-sm">For security and compliance.</p>
                        </div>
                        <div className="mb-8">
                            <span className="text-4xl font-bold">Custom</span>
                            <span className="text-gray-500 text-lg"> / volume</span>
                        </div>
                        <button className="w-full bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold py-3 rounded-xl transition-all mb-8 active:scale-95">
                            Contact Sales
                        </button>
                        <div className="space-y-4 flex-1">
                            <Feature text="SAML / SCIM Provisioning" />
                            <Feature text="Audit Logs & Compliance" />
                            <Feature text="Private Cloud Deployment" />
                            <Feature text="Dedicated Success Manager" />
                            <Feature text="Custom AI Training" />
                        </div>
                    </div>
                </div>

                {/* FAQ Section Style */}
                <div className="mt-32 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <FaqItem q="Is Warp really free?" a="Yes! Warp is completely free for individuals. You get access to almost all features including the AI command search." />
                        <FaqItem q="How does the Team plan work?" a="The Team plan allows you to share drive blocks, common workflows, and environment configurations securely across your organization." />
                        <FaqItem q="Is it available for Windows?" a="We are currently in active development for Windows and Linux. Stay tuned!" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const Feature = ({ text, highlight }) => (
    <div className="flex items-start gap-3">
        <div className={`mt-0.5 p-1 rounded-full ${highlight ? 'bg-blue-500/20 text-blue-400' : 'bg-white/10 text-gray-400'}`}>
            <Check className="w-3 h-3" />
        </div>
        <span className={`text-sm ${highlight ? 'text-white font-medium' : 'text-gray-400'}`}>{text}</span>
    </div>
);

const FaqItem = ({ q, a }) => (
    <div className="border border-white/10 rounded-xl p-6 hover:bg-white/5 transition-colors cursor-pointer group">
        <h4 className="font-bold text-lg mb-2 text-white group-hover:text-[#12d1b9] transition-colors">{q}</h4>
        <p className="text-gray-400 leading-relaxed">{a}</p>
    </div>
);

export default PricingPlans;
