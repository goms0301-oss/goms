"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Heart, Music, Calendar } from "lucide-react";

const infoItems = [
    { icon: Briefcase, label: "직업", value: "특수학교(초등) 교사", detail: "초등연구 담당" },
    { icon: Calendar, label: "나이", value: "만 39세", detail: "전문 교육자" },
    { icon: Heart, label: "좋아하는 것", value: "족발", detail: "소울 푸드" },
    { icon: Music, label: "취미", value: "기타 연주", detail: "어쿠스틱 감성" },
];

export default function About() {
    return (
        <section id="about" className="py-24 px-4 bg-black/40">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl font-bold mb-4">소개</h2>
                    <div className="w-20 h-1 accent-gradient rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {infoItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="glass p-8 rounded-2xl hover:border-accent/40 transition-colors group text-center"
                        >
                            <div className="w-12 h-12 flex justify-center rounded-xl bg-accent/10 text-accent mb-6 mx-auto group-hover:bg-accent group-hover:text-black transition-all">
                                <item.icon size={24} />
                            </div>
                            <p className="text-sm text-muted uppercase tracking-wider font-semibold mb-2">{item.label}</p>
                            <h3 className="text-xl font-bold mb-1">{item.value}</h3>
                            <p className="text-sm text-accent/80">{item.detail}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
