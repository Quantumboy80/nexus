import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';


const words = ["Initialization", "Neural Sync", "Nexus"];

export default function PreloaderComponent({ onComplete }: { onComplete: () => void }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index === words.length - 1) return;
        const timeout = setTimeout(() => {
            setIndex((prev) => prev + 1);
        }, 600);
        return () => clearTimeout(timeout);
    }, [index]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            onAnimationComplete={onComplete}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141516]"
            id="preloader-component"
        >
            <motion.p
                key={index}
                initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                transition={{ duration: 0.4 }}
                className="text-white text-4xl md:text-6xl font-bold tracking-tighter"
            >
                {words[index]}
            </motion.p>
        </motion.div>
    );
}
