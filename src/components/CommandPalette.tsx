import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Video, MessageSquare, Clock, ArrowRight } from 'lucide-react';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
}

const CommandPalette = ({ isOpen, onClose }: CommandPaletteProps) => {
    const [query, setQuery] = useState('');

    // Mock Data for Search
    const searchItems = [
        { id: '1', type: 'video', title: 'Quantum Mechanics Lecture 4', subtitle: '04:12 - Spinning Coins Analogy', time: '04:12' },
        { id: '2', type: 'note', title: 'Superposition Notes', subtitle: 'Saved from chat interaction', date: 'Just now' },
        { id: '3', type: 'chat', title: 'Explain Entanglement', subtitle: 'Chat history', date: '5 mins ago' },
        { id: '4', type: 'video', title: 'Schrödinger\'s Cat Paradox', subtitle: '02:15 - Thought Experiment', time: '02:15' },
    ];

    const filteredItems = searchItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase())
    );

    // Keyboard shortcut to open (handled in parent usually, but closing here)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                // Toggle handled by parent
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-start justify-center pt-[20vh] bg-black/60 backdrop-blur-sm px-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: "spring", duration: 0.3 }}
                        className="w-full max-w-2xl bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Input */}
                        <div className="flex items-center px-4 py-4 border-b border-white/5">
                            <Search className="text-white/40 mr-3" size={20} />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search notes, transcripts, or ask AI..."
                                className="flex-1 bg-transparent text-white text-lg placeholder-white/20 focus:outline-none"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <div className="flex gap-2">
                                <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 bg-white/5 rounded text-xs text-white/40 font-mono">
                                    <span className="text-xs">ESC</span>
                                </kbd>
                            </div>
                        </div>

                        {/* Results */}
                        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
                            {filteredItems.length > 0 ? (
                                <div className="space-y-1">
                                    <div className="px-2 py-1.5 text-xs font-semibold text-white/30 uppercase tracking-wider">
                                        Suggested
                                    </div>
                                    {filteredItems.map((item) => (
                                        <button
                                            key={item.id}
                                            className="w-full flex items-center justify-between px-3 py-3 rounded-xl hover:bg-white/5 group transition-colors text-left"
                                        >
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <div className={`p-2 rounded-lg 
                                                    ${item.type === 'video' ? 'bg-blue-500/10 text-blue-400' :
                                                        item.type === 'note' ? 'bg-purple-500/10 text-purple-400' :
                                                            'bg-green-500/10 text-green-400'}`}
                                                >
                                                    {item.type === 'video' ? <Video size={18} /> :
                                                        item.type === 'note' ? <FileText size={18} /> :
                                                            <MessageSquare size={18} />}
                                                </div>
                                                <div className="flex flex-col overflow-hidden">
                                                    <span className="text-white font-medium truncate">{item.title}</span>
                                                    <span className="text-white/40 text-sm truncate">{item.subtitle}</span>
                                                </div>
                                            </div>
                                            {item.time && (
                                                <div className="flex items-center gap-2 text-white/30 text-sm group-hover:text-white/60">
                                                    <Clock size={14} />
                                                    <span>{item.time}</span>
                                                </div>
                                            )}
                                            {!item.time && (
                                                <ArrowRight size={16} className="text-white/20 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-12 flex flex-col items-center justify-center text-white/30">
                                    <Search size={48} className="mb-4 opacity-50" />
                                    <p>No results found for "{query}"</p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs text-white/30">
                            <div className="flex gap-4">
                                <span><strong className="text-white/50">↑↓</strong> to navigate</span>
                                <span><strong className="text-white/50">↵</strong> to select</span>
                            </div>
                            <span>Nexus Search</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
