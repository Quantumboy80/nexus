import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, ChevronRight, Fingerprint, Wallet } from 'lucide-react';
import CosmicBackground from '../components/CosmicBackground';

// Custom SVGs for specific brands to match the design exactly
const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.333.533 12S5.867 24 12.48 24c3.44 0 6.013-1.147 8.027-3.24 2.053-2.053 2.68-5.2 2.68-7.707 0-.76-.053-1.467-.173-2.133H12.48z" />
    </svg>
);

const DiscordIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 3.9 3.9 0 0 0-.332.615 19.81 19.81 0 0 0-4.856 0 3.9 3.9 0 0 0-.332-.615.074.074 0 0 0-.079-.037A19.791 19.791 0 0 0 2.5 4.37a.07.07 0 0 0-.03.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.076.076 0 0 0-.04.106c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
);

const GithubIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
);

const AppleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.21-.93 3.57-.84 1.58.12 2.55.81 3.23 1.51-3.23 1.65-2.5 5.51.5 6.71-.58 1.77-1.48 3.48-2.38 4.85zm-3.32-15.66c-.32-1.74 1.34-3.28 2.85-3.62.61 1.72-1.23 3.49-2.85 3.62z" />
    </svg>
);

const XIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const SignIn = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'email' | 'phone' | 'passkey'>('email');
    const navigate = useNavigate();

    const springTransition = {
        type: "spring" as const,
        stiffness: 400,
        damping: 30
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20, filter: "blur(10px)" },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring" as const,
                duration: 0.5,
                bounce: 0.3
            }
        },
        exit: {
            opacity: 0,
            scale: 0.95,
            y: 10,
            filter: "blur(10px)",
            transition: { duration: 0.2 }
        }
    };

    const handleLogin = () => {
        navigate('/dashboard');
    };

    // If not open, show the minimal trigger button
    if (!isOpen) {
        return (
            <div className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-black">
                <CosmicBackground />
                <div className="z-10 flex flex-col items-center gap-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center gap-2"
                    >
                        <span className="text-xs font-medium tracking-[0.2em] text-white/40">CLICK TO</span>
                        <span className="text-xs font-medium tracking-[0.2em] text-white/40">OPEN SIGN IN</span>
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 48 }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
                        />
                    </motion.div>

                    <motion.button
                        layoutId="modal-card"
                        onClick={() => setIsOpen(true)}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 40px -10px rgba(255,255,255,0.2)" }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={springTransition}
                        className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors"
                    >
                        Sign In
                    </motion.button>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6 bg-black">
            <CosmicBackground />

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        layoutId="modal-card"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="relative z-10 w-full max-w-[400px] overflow-hidden rounded-3xl bg-[#0A0A0A] border border-white/10 shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 pb-2">
                            <motion.h2
                                layoutId="modal-title"
                                className="text-xl font-semibold text-white"
                            >
                                Sign In
                            </motion.h2>
                            <motion.button
                                whileHover={{ rotate: 90, scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsOpen(false)}
                                className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
                            >
                                <X size={16} />
                            </motion.button>
                        </div>

                        <div className="p-6 pt-2 space-y-6">
                            {/* Social Icons Row */}
                            <div className="flex items-center justify-between gap-3">
                                {[GoogleIcon, DiscordIcon, GithubIcon, AppleIcon, XIcon].map((Icon, index) => (
                                    <motion.button
                                        key={index}
                                        onClick={handleLogin}
                                        whileHover={{ y: -2, scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex-1 flex items-center justify-center h-12 rounded-xl bg-white/5 transition-colors text-white border border-white/5"
                                    >
                                        <Icon />
                                    </motion.button>
                                ))}
                            </div>

                            {/* Tabs */}
                            <div className="flex p-1 rounded-xl bg-white/5 border border-white/5 relative">
                                {(['email', 'phone', 'passkey'] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`flex-1 py-2 text-sm font-medium rounded-lg relative z-10 transition-colors ${activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/60'
                                            }`}
                                    >
                                        {activeTab === tab && (
                                            <motion.div
                                                layoutId="active-tab"
                                                className="absolute inset-0 bg-white/10 rounded-lg shadow-sm"
                                                transition={springTransition}
                                            />
                                        )}
                                        <span className="relative z-20">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Content Area */}
                            <div className="min-h-[80px]">
                                <AnimatePresence mode="popLayout" initial={false}>
                                    {activeTab === 'passkey' ? (
                                        <motion.div
                                            key="passkey"
                                            initial={{ opacity: 0, x: 20, scale: 0.95 }}
                                            animate={{ opacity: 1, x: 0, scale: 1 }}
                                            exit={{ opacity: 0, x: -20, scale: 0.95 }}
                                            transition={springTransition}
                                            className="flex flex-col items-center justify-center pt-2"
                                        >
                                            <motion.div
                                                className="relative group cursor-pointer mb-3"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={handleLogin}
                                            >
                                                <motion.div
                                                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                    className="absolute inset-0 bg-blue-500/20 rounded-xl blur-xl"
                                                />
                                                <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/50 group-hover:text-white transition-colors">
                                                    <Fingerprint size={32} strokeWidth={1.5} />
                                                </div>
                                            </motion.div>
                                            <div className="flex items-center gap-2 text-white font-medium">
                                                <span>Login with passkey</span>
                                                <div className="p-1 rounded bg-blue-500 text-white">
                                                    <ChevronRight size={14} />
                                                </div>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="input"
                                            initial={{ opacity: 0, x: -20, scale: 0.95 }}
                                            animate={{ opacity: 1, x: 0, scale: 1 }}
                                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                            transition={springTransition}
                                            className="relative"
                                        >
                                            <motion.input
                                                initial={{ width: "95%" }}
                                                animate={{ width: "100%" }}
                                                type={activeTab === 'email' ? 'email' : 'tel'}
                                                placeholder={activeTab === 'email' ? 'name@example.com' : '+1 (555) 000-0000'}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all font-medium"
                                                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                                            />
                                            <motion.button
                                                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={handleLogin}
                                                className="absolute right-2 top-2 p-1.5 rounded-lg bg-white/10 text-white/50 hover:text-white transition-colors"
                                            >
                                                <ChevronRight size={18} />
                                            </motion.button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* OR Divider */}
                            <div className="flex items-center gap-4">
                                <div className="h-px flex-1 bg-white/5" />
                                <span className="text-xs font-semibold text-white/20">OR</span>
                                <div className="h-px flex-1 bg-white/5" />
                            </div>

                            {/* Wallet Button */}
                            <button
                                onClick={handleLogin}
                                className="w-full"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.02, y: -1 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                                >
                                    <Wallet size={18} />
                                    <span>Connect Wallet</span>
                                </motion.button>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SignIn;
