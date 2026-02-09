import { motion } from 'framer-motion';
import { Cpu, BarChart3, ShieldCheck } from 'lucide-react';
import SpotlightCard from './Spotlight';

const features = [
    {
        icon: <Cpu className="w-8 h-8 text-purple-400" />,
        title: "Gemini 2.0 Flash",
        description: "Our most efficient model yet, optimized for high-frequency, low-latency tasks."
    },
    {
        icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
        title: "State-of-the-Art Benchmarks",
        description: "Outperforming leading models in reasoning, math, and coding tasks."
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
        title: "Enterprise Grade Security",
        description: "Built with safety at the core, ensuring your data remains private and secure."
    }
];

const ResearchSection = () => {
    return (
        <section id="research" className="py-32 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">
                    Pioneering <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        Research
                    </span>
                </h2>
                <p className="text-white/50 max-w-2xl mx-auto text-lg">
                    Pushing the boundaries of what's possible with multimodal AI.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <SpotlightCard key={index} className="h-full">
                        <div className="p-8 h-full flex flex-col items-center text-center">
                            <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-white/50 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    </SpotlightCard>
                ))}
            </div>
        </section>
    );
};

export default ResearchSection;
