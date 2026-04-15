"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const experiences = [
  {
    role: "Web Development Intern",
    company: "CODSOFT",
    duration: "2024",
    desc: "Built professional web interfaces using React.js and implemented secure authentication using Firebase."
  },
  {
    role: "Android Developer Intern",
    company: "STYPIX",
    duration: "2023",
    desc: "Optimized mobile UI components and integrated cloud services for production-level Android applications."
  },
  {
    role: "Computer Networking",
    company: "NSIC",
    duration: "2022",
    desc: "Focused on network architecture, TCP/IP fundamentals, and real-world network simulations."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6 bg-slate-50 dark:bg-[#020617] font-sans overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      
      {/* Abstract Background - Constellation Nodes simulation */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute top-[30%] left-[10%] w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]"></div>
         {/* Faint stars */}
         {Array.from({ length: 15 }).map((_, i) => (
           <div 
             key={i} 
             className="absolute bg-indigo-400/40 rounded-full"
             style={{
               width: Math.random() * 3 + 1 + 'px',
               height: Math.random() * 3 + 1 + 'px',
               top: Math.random() * 100 + '%',
               left: Math.random() * 100 + '%'
             }}
           />
         ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-20">
        
        {/* Title */}
        <div className="text-center mb-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            Professional
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Experience</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative pt-10">
          
          {/* Vertical Center Line */}
          <div className="absolute left-[24px] md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-slate-300 dark:bg-slate-800 transition-colors duration-300"></div>

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative flex justify-end md:justify-center w-full mb-16 last:mb-0"
              >
                
                {/* Timeline Dot */}
                <div className="absolute left-[24px] md:left-1/2 transform md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-50 dark:border-[#020617] shadow-[0_0_15px_rgba(99,102,241,0.5)] dark:shadow-[0_0_15px_rgba(99,102,241,0.8)] z-10 transition-colors duration-300"></div>

                {/* Card Container */}
                <div className={`w-[calc(100%-60px)] md:w-[45%] ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <div className="p-8 bg-white dark:bg-[#0a0f1c] border border-slate-200 dark:border-slate-800 rounded-2xl group hover:border-indigo-400/50 dark:hover:border-indigo-500/50 shadow-lg dark:shadow-none hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300 text-left relative overflow-hidden">
                    
                    {/* Subtle inner hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-indigo-500/10 dark:group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-cyan-500/10 transition-all duration-500 pointer-events-none"></div>
                    
                    <div className="relative z-10">
                      {/* Duration / Tag */}
                      <div className="flex items-center gap-2 mb-4 text-slate-500 dark:text-slate-400">
                        <FiBriefcase className="text-indigo-500 dark:text-indigo-400" />
                        <span className="text-[11px] font-bold tracking-[0.2em] uppercase">{exp.duration}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-100 mb-1">{exp.role}</h3>
                      
                      {/* Subtitle / Company */}
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mb-4 uppercase tracking-wider">{exp.company}</p>

                      {/* Description */}
                      <p className="text-slate-500 dark:text-slate-200 text-[14px] leading-relaxed">{exp.desc}</p>
                    </div>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
