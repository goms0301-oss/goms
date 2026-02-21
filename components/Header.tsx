"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, Home } from "lucide-react";

export default function Header() {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
        >
            <nav className="glass px-8 py-3 rounded-full flex items-center space-x-8">
                <a href="#hero" className="hover:text-accent transition-colors"><Home size={20} /></a>
                <a href="#about" className="hover:text-accent transition-colors">About</a>
                <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            </nav>
        </motion.header>
    );
}
