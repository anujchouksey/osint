import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import exifr from 'exifr';
import { FileSearch, Binary, Image as ImageIcon, FileText, AlertTriangle, Cpu } from 'lucide-react';

const MediaForensics = () => {
    const [file, setFile] = useState(null);
    const [metadata, setMetadata] = useState(null);
    const [hexDump, setHexDump] = useState('');
    const [strings, setStrings] = useState([]);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('metadata'); // metadata, hex, strings

    const onDrop = useCallback(async (acceptedFiles) => {
        const selectedFile = acceptedFiles[0];
        if (!selectedFile) return;

        setFile(selectedFile);
        setError('');
        setMetadata(null);
        setHexDump('');
        setStrings([]);

        try {
            // 1. Parse Metadata (EXIF, IPTC, XMP, ICC)
            const data = await exifr.parse(selectedFile, { tiff: true, xmp: true, iptc: true, icc: true, gps: true });
            setMetadata(data || { Status: 'No EXIF data found' });

            // 2. Read File for Hex and Strings
            const arrayBuffer = await selectedFile.arrayBuffer();
            const buffer = new Uint8Array(arrayBuffer);

            // Generate Hex Dump (First 1KB)
            let hex = '';
            for (let i = 0; i < Math.min(buffer.length, 1024); i++) {
                hex += buffer[i].toString(16).padStart(2, '0') + ' ';
                if ((i + 1) % 16 === 0) hex += '\n';
            }
            setHexDump(hex.toUpperCase());

            // Extract Strings (Basic implementation)
            const content = new TextDecoder('utf-8').decode(buffer);
            // Regex to find printable ASCII strings matching typical patterns (4+ chars)
            // This is a simple approximation of 'strings -4'
            const foundStrings = content.match(/[ -~]{4,}/g);
            // Filter out junk, limit to interesting potential flags
            const cleanStrings = foundStrings ? foundStrings.slice(0, 500) : [];
            setStrings(cleanStrings);

        } catch (err) {
            console.error(err);
            setError('Failed to analyze file: ' + err.message);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } });

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <Cpu className="w-8 h-8 text-indigo-500" />
                    Media Forensics Lab
                </h2>
                <p className="text-gray-400">Deep file analysis: EXIF metadata, Hex inspection, and String extraction.</p>
            </div>

            {/* Drop Zone */}
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${isDragActive ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/20 bg-surface'}`}
            >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <FileSearch className="w-8 h-8 text-indigo-400" />
                    </div>
                    {file ? (
                        <div className="text-lg font-bold text-white">{file.name}</div>
                    ) : (
                        <div>
                            <p className="text-lg font-bold text-white">Drop an image to analyze</p>
                            <p className="text-sm text-gray-400">Supports JPG, PNG, TIFF, HEIC</p>
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {file && !error && (
                <div className="bg-surface border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    {/* Tabs */}
                    <div className="flex border-b border-white/10">
                        {[
                            { id: 'metadata', label: 'Metadata', icon: FileText },
                            { id: 'hex', label: 'Hex View', icon: Binary },
                            { id: 'strings', label: 'Strings', icon: FileText },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 p-4 flex items-center justify-center gap-2 font-bold transition-all ${activeTab === tab.id ? 'bg-white/5 text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="p-6 max-h-[600px] overflow-y-auto custom-scrollbar">
                        {activeTab === 'metadata' && (
                            <div className="space-y-4">
                                {metadata ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {Object.entries(metadata).map(([key, value]) => {
                                            if (typeof value === 'object' && value !== null) return null; // Skip complex objects for now
                                            return (
                                                <div key={key} className="bg-background p-3 rounded-lg border border-white/5 flex justify-between items-center group hover:border-indigo-500/30 transition-all">
                                                    <span className="text-gray-400 text-sm font-mono truncate">{key}</span>
                                                    <span className="text-white font-mono text-sm max-w-[200px] truncate" title={String(value)}>{String(value)}</span>
                                                </div>
                                            );
                                        })}
                                        {Object.keys(metadata).length === 0 && <p className="text-gray-500 italic">No standard EXIF data found.</p>}
                                    </div>
                                ) : (
                                    <p className="text-center text-gray-500 animate-pulse">Analyzing...</p>
                                )}
                            </div>
                        )}

                        {activeTab === 'hex' && (
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">First 1KB Header Inspection</h4>
                                <pre className="font-mono text-xs text-green-400 bg-black/50 p-4 rounded-lg overflow-x-auto border border-white/10">
                                    {hexDump}
                                </pre>
                            </div>
                        )}

                        {activeTab === 'strings' && (
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Extracted ASCII Strings (Potential Hidden Data)</h4>
                                <div className="bg-black/50 p-4 rounded-lg border border-white/10 font-mono text-xs text-gray-300 h-96 overflow-y-auto">
                                    {strings.map((s, i) => (
                                        <div key={i} className="border-b border-white/5 last:border-0 py-1 hover:text-white">{s}</div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MediaForensics;
