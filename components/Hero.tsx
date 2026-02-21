"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] -z-10" />

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-40 h-40 md:w-56 md:h-56 rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl mb-8 group bg-white/5"
            >
                <Image
                    src="/profile.jpg"
                    alt="나영선"
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    priority
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center"
            >
                <span className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium text-accent mb-4">
                    특수학교(초등) 교사
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-4 tracking-tight">
                    나영선
                </h1>
                <p className="text-xl md:text-2xl text-muted font-light tracking-wide max-w-3xl mx-auto leading-relaxed">
                    "세련된 도시의 삶과 미래 지향적인 교육"
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 animate-bounce"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
            </motion.div>
        </section>
    );
}
