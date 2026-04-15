"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["REST API", "Node.js", "Express", "PHP"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    skills: ["Vercel", "Netlify", "Render", "Git", "Postman", "AI/ML Basics"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } }
};

export default function Skills() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState(skillCategories[0].title);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration visual bugs with complex motion
  
  const activeCategory = skillCategories.find(c => c.title === activeTab);

  return (
    <section id="skills" className="relative py-28 px-6 bg-slate-50 dark:bg-[#020617] font-sans overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      
      {/* Soft Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-16">
        
        {/* Title */}
        <div className="text-center relative z-10 w-full mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            Tech Stack
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Skills</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 px-2">
          {skillCategories.map((category) => {
            const isActive = activeTab === category.title;
            return (
              <button
                key={category.title}
                onClick={() => setActiveTab(category.title)}
                className={`relative px-6 py-2.5 md:px-8 md:py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-300 overflow-hidden ${
                  isActive 
                    ? "text-white shadow-[0_0_20px_rgba(59,130,246,0.25)] dark:shadow-[0_0_20px_rgba(59,130,246,0.15)] border-transparent" 
                    : "text-slate-500 dark:text-slate-200 border border-slate-300 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 hover:text-slate-900 dark:hover:text-white bg-transparent"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Content Container */}
        <div className="min-h-[250px] flex items-center justify-center max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeCategory && (
              <motion.div
                key={activeCategory.title}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-wrap justify-center gap-4 md:gap-6 w-full"
              >
                {activeCategory.skills.map((skill) => (
                  <motion.div 
                    key={skill}
                    variants={itemVariants}
                    className="group relative px-6 py-4 md:px-8 md:py-5 rounded-2xl bg-white dark:bg-[#0a0f1c] border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-none hover:border-blue-400 dark:hover:border-blue-500/50 hover:shadow-xl dark:hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all duration-300 overflow-hidden flex items-center justify-center min-w-[140px] md:min-w-[160px]"
                  >
                    {/* Hover internal glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-blue-500/10 dark:group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-cyan-500/10 transition-all duration-500 pointer-events-none"></div>

                    <span className="relative z-10 text-lg md:text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-blue-400 dark:group-hover:to-purple-400 transition-all duration-300 capitalize tracking-wide">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
