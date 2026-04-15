"use client";
import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/contents/projects";

// Animation Variants for Sequence
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative bg-slate-50 dark:bg-[#020617] transition-colors duration-300">
      
      {/* Subtle Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-50">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-4xl mx-auto space-y-32 relative z-10">
        {/* Title */}
        <div className="text-center mb-32">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            My Work
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Vertical Stack List (No Cards) */}
        <div className="flex flex-col gap-40 md:gap-48">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-20%", amount: 0.3 }} 
              className="w-full group transition-all duration-700 opacity-60 hover:opacity-100"
            >
              
              <div className="flex flex-col space-y-8">
                
                {/* 1. Title */}
                <motion.h3 
                  variants={itemVariants}
                  className="text-4xl md:text-6xl font-black text-slate-700 dark:text-slate-100 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-blue-400 dark:group-hover:to-purple-400 transition-all duration-500"
                >
                  {project.title}
                </motion.h3>

                {/* 2. Description (1 line focus) */}
                <motion.p 
                  variants={itemVariants}
                  className="text-slate-500 dark:text-slate-200 text-lg md:text-2xl font-medium leading-relaxed max-w-3xl"
                >
                  {project.description}
                </motion.p>

                {/* 3. Tech Tags */}
                <motion.div 
                  variants={itemVariants}
                  className="flex flex-wrap gap-3 pt-2"
                >
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-200 border border-slate-300 dark:border-slate-800 rounded-full group-hover:border-blue-300 dark:group-hover:border-blue-500/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>

                {/* 4. Buttons */}
                <motion.div 
                  variants={itemVariants}
                  className="flex flex-row gap-6 pt-6"
                >
                  <Link 
                    href={project.demoLink} 
                    target="_blank"
                    className="flex items-center gap-3 pb-1 text-sm md:text-base font-bold text-slate-900 dark:text-white border-b-2 border-transparent hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all uppercase tracking-widest"
                  >
                    <span>Live Preview</span>
                    <FaExternalLinkAlt className="text-xs" />
                  </Link>

                  <Link 
                    href={project.githubLink} 
                    target="_blank"
                    className="flex items-center gap-3 pb-1 text-sm md:text-base font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white border-b-2 border-transparent hover:border-slate-800 dark:hover:border-slate-400 transition-all uppercase tracking-widest"
                  >
                    <span>Source Code</span>
                    <FaGithub className="text-sm" />
                  </Link>
                </motion.div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
