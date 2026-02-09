
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Search, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import CosmicBackground from '../components/CosmicBackground';
import SmartSession from '../components/SmartSession';
import LabInterface from '../components/LabInterface';
import CommandPalette from '../components/CommandPalette';

interface DashboardNavbarProps {
    onSettingsClick?: () => void;
    onSearchClick?: () => void;
}

import MagneticButton from '../components/MagneticButton';

// ...

const DashboardNavbar = ({ onSettingsClick, onSearchClick }: DashboardNavbarProps) => (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/20 border-b border-white/5">
        <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Zap size={16} className="text-black fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tighter text-white">Nexus</span>
        </Link>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/70">
            <MagneticButton className="text-white">Dashboard</MagneticButton>
            <MagneticButton className="hover:text-white transition-colors cursor-pointer">Library</MagneticButton>
            <MagneticButton onClick={onSettingsClick} className="hover:text-white transition-colors cursor-pointer">Settings</MagneticButton>
        </div>
        <div className="flex items-center space-x-4">
            <MagneticButton onClick={onSearchClick} className="text-white/70 hover:text-white cursor-pointer transition-colors">
                <Search size={20} />
            </MagneticButton>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                JS
            </div>
            <Link to="/" className="text-white/50 hover:text-white transition-colors">
                <LogOut size={20} />
            </Link>
        </div>
    </nav>
);

const Dashboard = () => {
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [apiKey, setApiKey] = useState('');

    const [currentContext, setCurrentContext] = useState('');
    const [videoUrl, setVideoUrl] = useState('');

    useEffect(() => {
        const key = localStorage.getItem('groq_api_key');
        if (key) setApiKey(key);
    }, []);

    // Toggle Command Palette with Cmd+K
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsCommandPaletteOpen(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleSaveKey = () => {
        localStorage.setItem('groq_api_key', apiKey);
        setIsSettingsOpen(false);
    };

    return (
        <div className="bg-black min-h-screen text-white selection:bg-purple-500/30 font-sans">
            <CosmicBackground />
            <DashboardNavbar
                onSettingsClick={() => setIsSettingsOpen(true)}
                onSearchClick={() => setIsCommandPaletteOpen(true)}
            />
            <main className="pt-20 pb-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <SmartSession onSetContext={setCurrentContext} videoUrl={videoUrl} />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <LabInterface currentContext={currentContext} onSetContext={setCurrentContext} onSetVideoUrl={setVideoUrl} />
                </motion.div>
            </main>

            <CommandPalette
                isOpen={isCommandPaletteOpen}
                onClose={() => setIsCommandPaletteOpen(false)}
            />

            <AnimatePresence>
                {isSettingsOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#0A0A0A] border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-2xl relative"
                        >
                            <button
                                onClick={() => setIsSettingsOpen(false)}
                                className="absolute top-4 right-4 text-white/50 hover:text-white"
                            >
                                <LogOut size={20} className="rotate-45" />
                            </button>
                            <h2 className="text-2xl font-bold mb-4">API Settings</h2>
                            <p className="text-white/50 mb-6 text-sm">Enter your Groq API Key to enable real AI features. Get one for free at console.groq.com.</p>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-white/70 mb-1">Groq API Key</label>
                                    <input
                                        type="password"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        placeholder="gsk_..."
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                    />
                                </div>
                                <button
                                    onClick={handleSaveKey}
                                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition-colors"
                                >
                                    Save & Enable AI
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
