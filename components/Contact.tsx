"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ExternalLink } from "lucide-react";

export default function Contact() {
    const contacts = [
        { icon: Phone, label: "전화번호", value: "010-3252-1365", link: "tel:01032521365" },
        { icon: Mail, label: "이메일", value: "goms0301@gmail.com", link: "mailto:goms0301@gmail.com" },
    ];

    return (
        <section id="contact" className="py-24 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 text-gradient">연락처</h2>
                    <p className="text-muted">함께 미래를 그려나갈 파트너를 기다립니다.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {contacts.map((contact, index) => (
                        <motion.a
                            key={index}
                            href={contact.link}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="glass p-8 rounded-3xl flex flex-col items-center group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-accent/10 text-accent mb-6">
                                <contact.icon size={32} />
                            </div>
                            <p className="text-sm text-muted mb-2">{contact.label}</p>
                            <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">{contact.value}</h3>
                            <ExternalLink className="mt-4 text-muted/40 group-hover:text-accent transition-colors" size={20} />
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
