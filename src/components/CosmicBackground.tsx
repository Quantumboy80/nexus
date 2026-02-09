import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

// Fallback if maath is causing issues
const GenerateStars = () => {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 3;
    }
    return positions;
}

const Stars = (props: any) => {
    const ref = useRef<any>(null);
    const [sphere] = useState(() => GenerateStars());

    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#8b5cf6"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const CosmicBackground = () => (
    <div className="fixed inset-0 z-[-1] bg-[#030014]">
        {/* Deep Space Gradients / Aurora */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-800/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-800/10 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-700" />
        <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />

        {/* Noise Overaly */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-150 contrast-150 mix-blend-overlay pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-black/80 z-0" />

        <Canvas camera={{ position: [0, 0, 1] }}>
            <Stars />
        </Canvas>
    </div>
);

export default CosmicBackground;
