import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, MessageSquare, Command, Send, FileText, X, Sparkles } from 'lucide-react';
import { getGroqCompletion } from '../services/GroqService';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface LabInterfaceProps {
    currentContext?: string;
    onSetContext?: (context: string) => void;
    onSetVideoUrl?: (url: string) => void;
}

const LabInterface = ({ currentContext = '', onSetContext, onSetVideoUrl }: LabInterfaceProps) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: 'I am Nexus. precise, acute and fast. \n\nUpload a document or ask me anything to get started.',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [extractedPdfText, setExtractedPdfText] = useState<string>('');
    const [videoUrl, setVideoUrl] = useState<string>('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    // Removed local currentContext state
    // const [currentContext, setCurrentContext] = useState('');

    // ... (existing state)

    const handleFile = async (file: File) => {
        setUploadedFile(file);
        setIsThinking(true);

        try {
            let extractedText = "";
            let contextMessage = "";

            if (file.type === "application/pdf") {
                const { extractTextFromPdf } = await import('../utils/pdfUtils');
                extractedText = await extractTextFromPdf(file);
                setExtractedPdfText(extractedText); // Store for summarization

                // Update Context
                if (onSetContext) {
                    onSetContext(`
                    Context: The user is asking about an uploaded PDF document named "${file.name}".
                    Document Content (First 5 pages):
                    ${extractedText.substring(0, 5000)}... (truncated)
                `);
                }

                contextMessage = `I've analyzed **${file.name}**. It contains ${Math.floor(extractedText.length / 1000)}k characters. Click "Summarize" to get a quick overview, or ask me anything about it!`;

            } else if (file.type.startsWith('image/')) {
                // Handle Image Analysis
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = async () => {
                    const base64Image = reader.result as string;

                    try {
                        // Describe image to get context
                        const visionResponse = await getGroqCompletion([
                            {
                                role: "user",
                                content: [
                                    { type: "text", text: "Analyze this image and describe it in detail for a study context." },
                                    { type: "image_url", image_url: { url: base64Image } }
                                ]
                            }
                        ], "meta-llama/llama-4-scout-17b-16e-instruct");

                        if (onSetContext) {
                            onSetContext(`
                            Context: The user uploaded an image named "${file.name}".
                            Image Analysis: ${visionResponse}
                            `);
                        }

                        contextMessage = `I've analyzed **${file.name}**. It looks like: ${visionResponse.substring(0, 100)}... I've added this to our context.`;

                        // Add success message
                        const analysisMessage: Message = {
                            id: Date.now().toString(),
                            role: 'assistant',
                            content: contextMessage,
                            timestamp: new Date()
                        };
                        setMessages(prev => [...prev, analysisMessage]);

                    } catch (err: any) {
                        console.error("Vision Error", err);
                        const errorDetails = err.message || JSON.stringify(err);
                        const errorMessage: Message = {
                            id: Date.now().toString(),
                            role: 'assistant',
                            content: `I tried to see that image, but my vision module glitched. \n\nDebug Error: ${errorDetails}`,
                            timestamp: new Date()
                        };
                        setMessages(prev => [...prev, errorMessage]);
                    }
                };

                // Return early since reader is async, we handle messages inside onload
                setIsThinking(false);
                return;

            } else if (file.type.startsWith('video/')) {
                // Handle Video Upload
                const objectUrl = URL.createObjectURL(file);
                setVideoUrl(objectUrl);
                if (onSetVideoUrl) {
                    onSetVideoUrl(objectUrl);
                }

                if (onSetContext) {
                    onSetContext(`
                    Context: The user uploaded a video file named "${file.name}".
                    Video Format: ${file.type}
                    Duration: Will be available after playback starts.
                    The user can ask questions about video content or request analysis.
                    `);
                }

                contextMessage = `I've loaded **${file.name}**. The video is ready to play in the Smart Session section. You can ask me to analyze the content or any questions about it!`;

            } else {
                // Other files
                contextMessage = `I see you uploaded **${file.name}**. I can't read this file type yet, but I'll try to help based on the filename!`;
                if (onSetContext) {
                    onSetContext(`
                    Context: The user uploaded a file named "${file.name}". Treat this as the primary topic.
                `);
                }
            }

            const analysisMessage: Message = {
                id: Date.now().toString(),
                role: 'assistant',
                content: contextMessage,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, analysisMessage]);

        } catch (error) {
            console.error(error);
            const errorMessage: Message = {
                id: Date.now().toString(),
                role: 'assistant',
                content: "I had trouble reading that file. Please try a standard PDF or Image.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            // Only set thinking false if not waiting for image reader
            if (!file.type.startsWith('image/')) {
                setIsThinking(false);
            }
        }
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const newUserMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsThinking(true);

        try {
            // Prepare messages for Groq
            // If we have context, prepend it. If not, just be a helpful assistant.
            const systemContent = currentContext
                ? `You are Nexus, an advanced AI assistant. \n${currentContext}\n\nInstructions:\n1. Answer strictly based on the provided Context if available.\n2. Be concise but helpful.`
                : `You are Nexus, an advanced AI assistant. You are precise, acute, and fast. Answer the user's questions helpfully.`;

            const apiMessages = [
                {
                    role: "system",
                    content: systemContent
                },
                ...messages.map(m => ({ role: m.role, content: m.content })),
                { role: "user", content: newUserMessage.content }
            ];

            const responseContent = await getGroqCompletion(apiMessages);

            const newAiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: responseContent || "I'm having trouble connecting to the Neural Net. Please check your API Key in Settings.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, newAiMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "Error: Could not connect to Groq. Please verify your API Key in Settings.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsThinking(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleRemoveFile = () => {
        setUploadedFile(null);
        setExtractedPdfText('');
        if (videoUrl) {
            URL.revokeObjectURL(videoUrl);
            setVideoUrl('');
        }
        if (onSetContext) onSetContext('');
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'assistant',
            content: "File removed. Context cleared.",
            timestamp: new Date()
        }]);
    };

    const handleSummarizePdf = async () => {
        if (!extractedPdfText) return;

        setIsThinking(true);
        try {
            const summaryPrompt = `Summarize the following document concisely in 3-5 key points:\n\n${extractedPdfText.substring(0, 10000)}`;

            const summary = await getGroqCompletion([
                { role: "system", content: "You are a helpful assistant that creates concise, informative summaries." },
                { role: "user", content: summaryPrompt }
            ]);

            const summaryMessage: Message = {
                id: Date.now().toString(),
                role: 'assistant',
                content: `📄 **PDF Summary**\n\n${summary}`,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, summaryMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: Message = {
                id: Date.now().toString(),
                role: 'assistant',
                content: "Failed to generate summary. Please try again.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <section className="relative py-32 px-6">
            <div className="max-w-6xl mx-auto rounded-[40px] border border-white/10 bg-black/40 backdrop-blur-xl overflow-hidden shadow-2xl shadow-purple-900/20">
                <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/5">
                    <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                    </div>
                    <div className="text-sm font-mono text-white/30 tracking-widest">NEXUS ENGINE v2.0</div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                    {/* DROP ZONE */}
                    <div
                        className={`p-12 border-r border-white/5 flex flex-col items-center justify-center text-center transition-all duration-300 ${dragActive ? 'bg-purple-500/10 border-purple-500/30' : ''}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            className="hidden"
                            id="file-upload"
                            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                        />

                        {uploadedFile ? (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="w-full max-w-xs space-y-3"
                            >
                                <div className="relative w-full p-6 rounded-2xl bg-white/5 border border-white/10">
                                    <button
                                        onClick={handleRemoveFile}
                                        className="absolute -top-3 -right-3 p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                    <FileText size={48} className="text-purple-400 mx-auto mb-4" />
                                    <div className="text-white font-medium truncate">{uploadedFile.name}</div>
                                    <div className="text-white/40 text-sm mt-1">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</div>
                                    <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-purple-500"
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{ duration: 1.5 }}
                                        />
                                    </div>
                                </div>
                                {extractedPdfText && (
                                    <motion.button
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                        onClick={handleSummarizePdf}
                                        disabled={isThinking}
                                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg shadow-purple-900/30"
                                    >
                                        <Sparkles size={18} />
                                        <span>Summarize PDF</span>
                                    </motion.button>
                                )}
                            </motion.div>
                        ) : (
                            <label htmlFor="file-upload" className="cursor-pointer group">
                                <div className={`w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 transition-transform duration-300 ${dragActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                                    <Upload size={32} className={`text-white/50 transition-colors ${dragActive ? 'text-purple-400' : ''}`} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Upload Source Material</h3>
                                <p className="text-white/40 max-w-xs mx-auto">
                                    Drag & drop video lectures (`.mp4`) and textbooks (`.pdf`) to begin synchronization.
                                </p>
                            </label>
                        )}
                    </div>

                    {/* CHAT INTERFACE */}
                    <div className="bg-black/20 flex flex-col h-full">
                        <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                                    <MessageSquare size={16} className="text-purple-400" />
                                </div>
                                <span className="font-semibold text-white tracking-wide">Insight Chat</span>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                            <AnimatePresence>
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                                ? 'bg-purple-500/20 border border-purple-500/30 text-white rounded-tr-sm'
                                                : 'bg-white/5 border border-white/10 text-white/90 rounded-tl-sm'
                                                }`}
                                        >
                                            {msg.content}
                                        </div>
                                    </motion.div>
                                ))}
                                {isThinking && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex justify-start"
                                    >
                                        <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-4 flex space-x-2">
                                            <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <div className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </motion.div>
                                )}
                                <div ref={messagesEndRef} />
                            </AnimatePresence>
                        </div>

                        <div className="p-6 mt-auto border-t border-white/5 bg-white/[0.02]">
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask Nexus..."
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors disabled:opacity-50"
                                    disabled={isThinking}
                                />
                                <div className="absolute right-2 top-2">
                                    <button
                                        onClick={handleSendMessage}
                                        disabled={!inputValue.trim() || isThinking}
                                        className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-white/50 hover:text-purple-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {inputValue.trim() ? <Send size={16} /> : <Command size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LabInterface;
