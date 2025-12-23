'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

const BreathingExercise = ({ onComplete }) => {
    const [phase, setPhase] = useState('Inhale');
    const [timeLeft, setTimeLeft] = useState(30);
    const timeLeftRef = useRef(timeLeft);

    // Keep ref in sync with state for the async loop
    useEffect(() => {
        timeLeftRef.current = timeLeft;
    }, [timeLeft]);

    // Timer logic
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Call onComplete when timer reaches 0
    useEffect(() => {
        if (timeLeft === 0) {
            onComplete();
        }
    }, [timeLeft, onComplete]);

    // Breathing animation loop
    useEffect(() => {
        const cycle = async () => {
            // Use ref to check current time without closure staleness
            while (timeLeftRef.current > 0) {
                setPhase('Inhale');
                await new Promise((r) => setTimeout(r, 4000));
                if (timeLeftRef.current <= 0) break;

                setPhase('Hold');
                await new Promise((r) => setTimeout(r, 4000));
                if (timeLeftRef.current <= 0) break;

                setPhase('Exhale');
                await new Promise((r) => setTimeout(r, 4000));
            }
        };
        cycle();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black"
        >
            {/* Background Image with Blur */}
            <div className="absolute inset-0 opacity-60">
                <Image
                    src="/auth-bg-premium.png"
                    alt="Background"
                    fill
                    className="object-cover blur-xl scale-110"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <button
                onClick={onComplete}
                className="absolute top-8 right-8 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all z-50 backdrop-blur-md"
            >
                <X size={20} />
            </button>

            <div className="relative z-10 text-center flex flex-col items-center">
                <h2 className="text-2xl md:text-3xl font-light text-white/90 mb-12 tracking-wide font-serif italic">
                    Let&apos;s take a moment to breathe...
                </h2>

                <div className="relative flex items-center justify-center w-80 h-80 mb-12">
                    {/* Outer Glow */}
                    <motion.div
                        animate={{
                            scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : 1.5,
                            opacity: phase === 'Inhale' ? 0.3 : 0.1,
                        }}
                        transition={{ duration: 4, ease: "easeInOut" }}
                        className="absolute w-48 h-48 rounded-full bg-white blur-3xl"
                    />

                    {/* Main Circle */}
                    <motion.div
                        animate={{
                            scale: phase === 'Inhale' ? 1.3 : phase === 'Exhale' ? 0.8 : 1.3,
                            backgroundColor: phase === 'Hold' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.15)',
                        }}
                        transition={{ duration: 4, ease: "easeInOut" }}
                        className="w-40 h-40 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center shadow-2xl"
                    >
                        <motion.div
                            animate={{
                                scale: phase === 'Inhale' ? 1.1 : phase === 'Exhale' ? 0.9 : 1.1,
                            }}
                            transition={{ duration: 4, ease: "easeInOut" }}
                            className="w-20 h-20 rounded-full bg-white/90 shadow-[0_0_40px_rgba(255,255,255,0.6)]"
                        />
                    </motion.div>
                </div>

                <div className="h-16 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={phase}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.5 }}
                            className="text-4xl md:text-5xl font-light text-white tracking-widest uppercase"
                        >
                            {phase}
                        </motion.p>
                    </AnimatePresence>
                </div>

                <div className="mt-8 w-64 bg-white/10 rounded-full h-1 overflow-hidden">
                    <motion.div
                        initial={{ width: "100%" }}
                        animate={{ width: "0%" }}
                        transition={{ duration: 30, ease: "linear" }}
                        className="h-full bg-white/50"
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default BreathingExercise;
