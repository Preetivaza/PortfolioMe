"use client";
import React from "react";
import { motion } from "framer-motion";
import { HiOutlineAcademicCap } from "react-icons/hi";

const education = [
  {
    degree: "B.E. Computer Science",
    school: "VGEC, Ahmedabad",
    year: "2024 – 2027",
  },
  {
    degree: "Diploma in Computer",
    school: "A.V.Parekh Technical Institute",
    year: "2021 – 2024",
    extra: "9.60 CGPA"
  },
  {
    degree: "Secondary Education",
    school: "Gangotri International School",
    year: "2021",
    extra: "98.99 PR"
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 bg-slate-50 dark:bg-[#020617] font-sans overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      
      {/* Background Grid Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex justify-center opacity-30">
        <div className="w-[1200px] h-full border-x border-slate-300 dark:border-slate-800/30 flex justify-between transition-colors duration-300">
          <div className="w-[1px] h-full bg-slate-300 dark:bg-slate-800/30"></div>
          <div className="w-[1px] h-full bg-slate-300 dark:bg-slate-800/30"></div>
          <div className="w-[1px] h-full bg-slate-300 dark:bg-slate-800/30"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-24 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            My Journey
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Education</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Timeline Zigzag Content */}
        <div className="relative">
          
          {/* Center Vertical Line */}
          <div className="absolute left-1/2 -ms-[1px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 hidden md:block">
             <motion.div 
               initial={{ height: 0 }}
               whileInView={{ height: "100%" }}
               viewport={{ once: true }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
               className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-transparent origin-top"
             />
          </div>

          <div className="space-y-12 md:space-y-0">
            {education.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative md:min-h-[200px] flex items-center">
                  
                  {/* Timeline Content */}
                  <div className={`flex flex-col md:flex-row w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    
                    {/* Card Side */}
                    <div className="w-full md:w-1/2 px-4 md:px-12 flex justify-center">
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full"
                      >
                        <div className="p-6 md:p-8 bg-white dark:bg-[#0a0f1c] border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-500/30 transition-all duration-300 shadow-xl dark:shadow-none relative group">
                          
                          {/* Year Badge */}
                          <div className={`absolute -top-4 ${isEven ? 'md:right-8' : 'md:left-8'} left-8`}>
                            <span className="px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                              {item.year}
                            </span>
                          </div>

                          <div className="flex items-start gap-4 mt-2">
                             <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                               <HiOutlineAcademicCap size={24} />
                             </div>
                             <div>
                               <h3 className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-100 mb-1">
                                 {item.degree}
                               </h3>
                               <p className="text-purple-600 dark:text-purple-400 font-semibold tracking-wide text-sm md:text-md uppercase mb-3">
                                 {item.school}
                               </p>
                               {item.extra && (
                                 <div className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-md text-[13px] font-medium text-slate-600 dark:text-slate-300">
                                    {item.extra}
                                 </div>
                               )}
                             </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Gap for spacing in zigzag */}
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>

                  {/* Central Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden md:block z-20">
                    <motion.div 
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      className="w-4 h-4 rounded-full bg-white dark:bg-[#020617] border-4 border-blue-500 shadow-[0_0_10px_#3b82f6]"
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
