
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Sparkles,
    Video,
    FileText,
    Zap,
    Globe,
    Search,
    Menu
} from 'lucide-react';
import CosmicBackground from '../components/CosmicBackground';
import MagneticButton from '../components/MagneticButton';
import SpotlightCard from '../components/Spotlight';
import SmartSession from '../components/SmartSession';
import LabInterface from '../components/LabInterface';
import ResearchSection from '../components/ResearchSection';
// (removed PricingSection import)
// (removed PricingSection component usage)
// Note: This block is just illustrative for the removal. I'll make the actual edit below.
import Preloader from '../components/PreloaderComponent';

const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/20 border-b border-white/5">
        <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Zap size={16} className="text-black fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tighter text-white">Nexus</span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/70">
            <a href="#product" className="hover:text-white transition-colors">Product</a>
            <a href="#research" className="hover:text-white transition-colors">Research</a>
        </div>
        <div className="flex items-center space-x-4">
            <Search size={20} className="text-white/70 hover:text-white cursor-pointer transition-colors" />
            <Link to="/signin" className="hidden md:block px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors">
                Sign In
            </Link>
            <Menu className="md:hidden text-white" />
        </div>
    </nav>
);

const Hero = () => (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl z-10"
        >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white/80 mb-8 backdrop-blur-sm">
                <Sparkles size={12} className="text-purple-400" />
                <span>Gemini Hackathon 2026</span>
            </div>

            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-8 leading-tight">
                Knowledge <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-purple-400 bg-300% animate-gradient">
                    Reimagined.
                </span>
            </h1>

            <p className="max-w-xl mx-auto text-lg md:text-xl text-white/50 mb-12 font-light">
                The first multimodal knowledge engine that syncs video, text, and code into a single, queryable intelligence layer.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <MagneticButton className="px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform">
                    Start Exploring
                </MagneticButton>
                <button className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm">
                    Watch the Film
                </button>
            </div>
        </motion.div>
    </section>
);

const BentoGrid = () => (
    <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 px-4">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                Multimodal <br />
                Intelligence.
            </h2>
            <p className="text-white/50 max-w-sm text-right mt-8 md:mt-0">
                Advanced processing for every data type. Designed for speed and clarity.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard className="md:col-span-2 md:row-span-2 min-h-[500px]">
                <div className="h-full w-full p-8 relative overflow-hidden group flex flex-col">
                    <div className="absolute top-8 right-8 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
                        <Video size={24} className="text-purple-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2 mt-auto relative z-10">Video Synchronization</h3>
                    <p className="text-white/50 max-w-sm relative z-10">
                        Automatically align video transcripts with textbook PDFs.
                    </p>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

                    {/* Visual representation of syncing */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none">
                        <div className="flex space-x-8">
                            <motion.div
                                animate={{ height: [40, 120, 60, 100, 40] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="w-12 bg-purple-500/50 rounded-lg blur-xl"
                            />
                            <motion.div
                                animate={{ height: [80, 40, 100, 50, 80] }}
                                transition={{ repeat: Infinity, duration: 2.5, delay: 0.2 }}
                                className="w-12 bg-blue-500/50 rounded-lg blur-xl"
                            />
                        </div>
                    </div>
                </div>
            </SpotlightCard>

            <SpotlightCard className="md:col-span-1 min-h-[240px]">
                <div className="h-full w-full p-6 relative overflow-hidden flex flex-col justify-between">
                    <FileText size={32} className="text-blue-400 mb-4" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Smart PDF</h3>
                        <p className="text-white/50 text-sm">Deep semantic analysis of documents.</p>
                    </div>
                </div>
            </SpotlightCard>

            <SpotlightCard className="md:col-span-1 min-h-[240px]">
                <div className="h-full w-full p-6 relative overflow-hidden flex flex-col justify-between">
                    <Globe size={32} className="text-green-400 mb-4" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Global Context</h3>
                        <p className="text-white/50 text-sm">Connects insights across languages.</p>
                    </div>
                </div>
            </SpotlightCard>
        </div>
    </section>
);

function Home() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="bg-black min-h-screen text-white selection:bg-purple-500/30">
            <AnimatePresence mode="wait">
                {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
            </AnimatePresence>

            <CosmicBackground />
            <Navbar />
            <main>
                <Hero />
                <div id="product">
                    <BentoGrid />
                    <SmartSession />
                    <LabInterface />
                </div>
                <ResearchSection />
            </main>

            <footer className="py-12 text-center text-white/20 text-sm font-medium">
                <p>Designed for Gemini Hackathon 2026.</p>
            </footer>
        </div>
    )
}

export default Home;
