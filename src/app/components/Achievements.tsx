"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaCertificate, FaMedal, FaStar } from "react-icons/fa";

const achievements = [
  {
    title: "Hackathon Winner",
    organization: "CVMU Hackathon 2024",
    description: "Won first place for 'Sadak Suraksha' road safety project.",
    icon: <FaTrophy className="text-[#16f2b3]" />,
    date: "2024"
  },
  {
    title: "AWS Certified developer",
    organization: "Amazon Web Services",
    description: "Successfully completed Cloud Practitioner certification.",
    icon: <FaCertificate className="text-[#16f2b3]" />,
    date: "2023"
  },
  {
    title: "Open Source Contributor",
    organization: "GitHub Community",
    description: "Contributed to multiple high-impact web development tools.",
    icon: <FaStar className="text-[#16f2b3]" />,
    date: "2023"
  },
  {
    title: "Top Performer Academic",
    organization: "University Excellence",
    description: "Ranked in top 5% of the computer science department.",
    icon: <FaMedal className="text-[#16f2b3]" />,
    date: "2022"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-[#0d1224] px-6 relative overflow-hidden">
        {/* Glow behind section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start mb-16 px-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#16f2b3] text-[10px] font-black tracking-[0.6em] uppercase mb-4 block"
          >
            Milestones // Achievements
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase mb-6"
          >
            Proof of <span className="text-[#16f2b3]">Excellence</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-violet-600 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-xl bg-gradient-to-br from-[#0d1224] to-[#111827] border border-[#1b2c68a0] hover:border-[#16f2b3]/40 transition-all group"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/5 mb-8 text-2xl group-hover:bg-[#16f2b3]/10 group-hover:scale-110 transition-all border border-white/5">
                  {item.icon}
                </div>
                <span className="text-[10px] font-bold text-pink-500 tracking-widest uppercase mb-4 block tracking-[0.2em]">{item.date}</span>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#16f2b3] transition-colors uppercase">{item.title}</h3>
                <p className="text-xs font-bold text-white/30 mb-6 uppercase tracking-wider">{item.organization}</p>
                <p className="text-gray-400 text-sm leading-relaxed font-medium">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
