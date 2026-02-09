// @ts-nocheck
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, BookOpen, Clock, ChevronRight, PenTool, Sparkles, Upload } from 'lucide-react';
import ReactPlayer from 'react-player';
import TiltCard from './TiltCard';

interface SmartSessionProps {
    onSetContext?: (context: string) => void;
    videoUrl?: string;
}

const SmartSession = ({ onSetContext, videoUrl }: SmartSessionProps) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0); // in seconds
    const [duration, setDuration] = useState(0);
    const [isNotesOpen, setIsNotesOpen] = useState(false);
    const [noteContent, setNoteContent] = useState('');
    const playerRef = useRef<any>(null);

    const handleProgress = (state: any) => {
        setCurrentTime(state.playedSeconds);
    };

    const handleDuration = (duration: number) => {
        setDuration(duration);
    };

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
    };

    // Format seconds to MM:SS
    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Parse "MM:SS" string to seconds for sync logic
    const parseTime = (timeStr: string) => {
        const [m, s] = timeStr.split(':').map(Number);
        return m * 60 + s;
    };

    // Timestamps synced to the specific video
    const syncPoints: any[] = [
        // Will be populated when video is analyzed
    ];

    // Determine active sync point based on current time
    const activeSyncIndex = syncPoints.findIndex((point, index) => {
        const pointTime = parseTime(point.time);
        const nextPointTime = syncPoints[index + 1] ? parseTime(syncPoints[index + 1].time) : duration || 9999;
        return currentTime >= pointTime && currentTime < nextPointTime;
    });

    const handleJumpToTime = (timeStr: string) => {
        const seconds = parseTime(timeStr);
        playerRef.current?.seekTo(seconds, 'seconds');
        setIsPlaying(true);
    };

    const handleAnalyzeVideo = () => {
        if (onSetContext && videoUrl) {
            onSetContext(`
            Context: The user has uploaded a video for study.
            Current Time: ${formatTime(currentTime)}
            The user may ask questions about video content or request specific timestamps.
            `);
        }
    };

    return (
        <section className="max-w-7xl mx-auto px-6 py-12 relative">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <h2 className="text-4xl font-bold text-white mb-2">Smart Study Session</h2>
                    <p className="text-white/50">Nexus automatically syncs your lecture video with the textbook.</p>
                </div>
                <div className="flex space-x-4">
                    <button
                        onClick={handleAnalyzeVideo}
                        className="flex items-center space-x-2 px-6 py-3 rounded-full border border-purple-500/50 bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-all"
                    >
                        <Sparkles size={18} />
                        <span>Sync AI with Video</span>
                    </button>
                    <button
                        onClick={() => setIsNotesOpen(!isNotesOpen)}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-full border transition-all ${isNotesOpen
                            ? 'bg-purple-500 text-white border-purple-500'
                            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                            }`}
                    >
                        <PenTool size={18} />
                        <span>{isNotesOpen ? 'Close Notes' : 'Take Notes'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Video Player Section */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="relative aspect-video bg-black rounded-3xl border border-white/10 overflow-hidden group shadow-2xl">
                        {videoUrl ? (
                            <>
                                {/* @ts-expect-error - ReactPlayer types mismatch */}
                                <ReactPlayer
                                    ref={playerRef}
                                    url={videoUrl}
                                    width="100%"
                                    height="100%"
                                    playing={isPlaying}
                                    controls={false}
                                    onProgress={handleProgress}
                                    onDuration={handleDuration}
                                    config={{
                                        file: {
                                            attributes: {
                                                controlsList: 'nodownload'
                                            }
                                        }
                                    } as any}
                                />
                            </>
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                                    <Upload size={40} className="text-white/40" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">No Video Loaded</h3>
                                <p className="text-white/50 max-w-md">
                                    Upload a video file in the <span className="text-purple-400">Lab Interface</span> section below to get started with your study session.
                                </p>
                                <div className="mt-6 text-sm text-white/30">
                                    Supported formats: MP4, WebM, MOV
                                </div>
                            </div>
                        )}

                        {/* Custom Controls Overlay - Only show when video is loaded */}
                        {videoUrl && (
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold text-white">Your Video</h3>
                                        <p className="text-xs text-white/60">Study Session</p>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <span className="font-mono text-white/80 text-sm">{formatTime(currentTime)} / {formatTime(duration)}</span>
                                        <button
                                            onClick={togglePlay}
                                            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                                        >
                                            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
                                        </button>
                                    </div>
                                </div>
                                {/* Progress Bar */}
                                <div
                                    className="h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer"
                                    onClick={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const percent = (e.clientX - rect.left) / rect.width;
                                        playerRef.current?.seekTo(percent * duration, 'seconds');
                                    }}
                                >
                                    <motion.div
                                        className="h-full bg-purple-500 relative"
                                        style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                                        layoutId="progress"
                                    >
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                                    </motion.div>
                                </div>
                            </div>

                        )}

                        {/* Play overlay when paused */}
                        {!isPlaying && (
                            <div
                                className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 backdrop-blur-[1px] cursor-pointer"
                                onClick={togglePlay}
                            >
                                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-transform hover:scale-110">
                                    <Play size={32} fill="white" className="text-white ml-1" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
                        {syncPoints.map((point, index) => {
                            const isActive = activeSyncIndex === index;
                            return (
                                <button
                                    key={index}
                                    onClick={() => handleJumpToTime(point.time)}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all whitespace-nowrap ${isActive
                                        ? 'bg-purple-500/20 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                                        : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                                        }`}
                                >
                                    <Clock size={14} className={isActive ? 'text-purple-400' : ''} />
                                    <span className="text-sm font-medium">{point.time}</span>
                                    <span className="text-sm border-l border-white/10 pl-2 ml-2">{point.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Textbook Sync Sidebar */}
                <div className="lg:col-span-4 relative">
                    <AnimatePresence mode="popLayout">
                        {isNotesOpen ? (
                            <motion.div
                                key="notes"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="h-[400px] bg-[#191919] rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-2xl"
                            >
                                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                    <div className="flex items-center space-x-2 text-white">
                                        <PenTool size={18} className="text-purple-400" />
                                        <span className="font-bold text-sm">Session Notes</span>
                                    </div>
                                    <span className="text-xs text-white/40">Autosaved</span>
                                </div>
                                <textarea
                                    value={noteContent}
                                    onChange={(e) => setNoteContent(e.target.value)}
                                    placeholder="Type your notes here..."
                                    className="flex-1 w-full bg-transparent p-6 text-white/90 placeholder-white/20 resize-none focus:outline-none leading-relaxed font-sans"
                                    autoFocus
                                />
                            </motion.div>
                        ) : (
                            <TiltCard className="h-full" key="textbook">
                                <div className="h-full min-h-[400px] bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-2 text-white">
                                            <BookOpen size={20} className="text-blue-400" />
                                            <span className="font-bold">Textbook Sync</span>
                                        </div>
                                        {isPlaying && (
                                            <span className="text-xs font-mono text-green-400 flex items-center">
                                                <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
                                                Live
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex-1 space-y-4 relative">
                                        {/* Dynamic Content Switching based on time */}
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={activeSyncIndex}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {activeSyncIndex === 0 && (
                                                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 relative overflow-hidden">
                                                        <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
                                                        <h4 className="text-sm font-bold text-blue-300 mb-2">Textbook Sync</h4>
                                                        <p className="text-sm text-white/80 leading-relaxed">
                                                            Textbook content will appear here when synced with your video timestamps.
                                                        </p>
                                                        <div className="mt-3 flex items-center justify-between text-xs text-white/40">
                                                            <span>Auto-synced content</span>
                                                            <ChevronRight size={14} />
                                                        </div>
                                                    </div>
                                                )}
                                                {activeSyncIndex === 1 && (
                                                    <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 relative overflow-hidden">
                                                        <div className="absolute inset-0 bg-purple-500/5 animate-pulse" />
                                                        <h4 className="text-sm font-bold text-purple-300 mb-2">Relevance: Very High (99%)</h4>
                                                        <p className="text-sm text-white/80 leading-relaxed">
                                                            "The thought experiment illustrates the paradox of quantum superposition..."
                                                        </p>
                                                        <div className="mt-3 flex items-center justify-between text-xs text-white/40">
                                                            <span>Page 144, Box 3.2</span>
                                                            <ChevronRight size={14} />
                                                        </div>
                                                    </div>
                                                )}

                                                {activeSyncIndex === -1 && (
                                                    <div className="flex flex-col items-center justify-center h-48 text-center opacity-50">
                                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                                            <Clock size={20} className="text-white/50" />
                                                        </div>
                                                        <p className="text-sm text-white/50">Play video to see synced content</p>
                                                    </div>
                                                )}
                                            </motion.div>
                                        </AnimatePresence>

                                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 opacity-50 hover:opacity-100 transition-opacity">
                                            <h4 className="text-sm font-bold text-white/60 mb-2">Related Diagram</h4>
                                            <div className="h-24 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 border-dashed">
                                                <span className="text-xs text-white/30">Fig 3.1: Wave Function</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full mt-6 py-3 rounded-xl bg-white text-black font-bold text-sm hover:scale-[1.02] transition-transform">
                                        Open Full Text
                                    </button>
                                </div>
                            </TiltCard>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default SmartSession;
