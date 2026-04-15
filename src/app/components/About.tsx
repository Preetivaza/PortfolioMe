"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FiDownload, FiMessageCircle } from "react-icons/fi";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 bg-slate-50 dark:bg-[#020617] font-sans overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      
      {/* Attractive Nebula Motion Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large Gradient Blobs */}
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[15%] w-96 h-96 bg-purple-600/10 rounded-full blur-3xl mix-blend-screen"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[15%] w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl mix-blend-screen"
        />
        <motion.div
          animate={{ x: [0, 50, -50, 0], y: [0, -100, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] left-[40%] w-64 h-64 bg-blue-600/10 rounded-full blur-3xl mix-blend-screen"
        />

        {/* Floating Technical Particles */}
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, Math.random() * -80 - 40, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{ duration: 8 + Math.random() * 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute rounded-full bg-cyan-400"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              boxShadow: "0 0 8px rgba(34, 211, 238, 0.6)",
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        
        {/* Title */}
        <div className="text-center mb-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            Profile
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">About</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-7 flex flex-col space-y-10 order-2 lg:order-1">
            
            <div className="space-y-6 text-slate-600 dark:text-slate-200 text-[15px] md:text-lg leading-relaxed">
              
             

              <p>
               I’m <span className="text-blue-700 dark:text-white font-medium">Preeti Vaza</span>, currently working on building web applications using the MERN stack with a focus on practical implementation. I have developed projects such as <span className="text-blue-700 dark:text-white font-medium">Inventory Management</span>, <span className="text-blue-700 dark:text-white font-medium">Sadak Suraksha</span>, <span className="text-blue-700 dark:text-white font-medium">AgriSense</span>, and a <span className="text-blue-700 dark:text-white font-medium">Disaster Duty Management System</span>, where I implemented features like authentication, REST APIs, and database handling. 
              </p>

             <p>
              I actively solve Data Structures and Algorithms problems on LeetCode and Codeforces. Going forward, I aim to strengthen my backend expertise and build scalable, real-world systems.
             </p>
              
              <p>
                I am also deeply interested in <span className="text-blue-700 dark:text-white font-medium">Networking</span>, <span className="text-blue-700 dark:text-white font-medium">AI/ML</span>, and <span className="text-blue-700 dark:text-white font-medium">scalable system design</span>, and I’m always exploring new technologies to grow as a developer.
              </p>
            </div>

            {/* Buttons */}
            <div className="pt-2 flex flex-wrap gap-4">
              <Link 
                href="/CV_Preeti.pdf"
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-900 to-purple-800 text-white font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <FiDownload className="text-lg" />
                <span>Resume</span>
              </Link>
              
              <Link 
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-slate-200 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-800 transition-all"
              >
                <FiMessageCircle className="text-lg" />
                <span>Contact</span>
              </Link>
            </div>

          </div>

          {/* Right Side: Photo with New Animation */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-72 h-72 md:w-80 md:h-80 group"
            >
              
              {/* Pulsing Gradient Behind Image */}
              <motion.div 
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-4 bg-gradient-to-r from-purple-600/40 to-cyan-500/40 blur-2xl rounded-full"
              ></motion.div>

              {/* Rotating Dashed Border */}
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 border-[2px] border-dashed border-cyan-400/30 rounded-full"
              ></motion.div>

              {/* Counter Rotating Dotted Border */}
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 border-[1px] border-dotted border-purple-500/40 rounded-full"
              ></motion.div>

              {/* Circular Profile Image */}
              <div className="relative w-full h-full rounded-full p-1 bg-white dark:bg-[#0f172a] z-10 border border-slate-200 dark:border-slate-700/50 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-slate-200/80 dark:from-slate-900/80 to-transparent z-20"></div>
                  <Image 
                    src="/preeti.jpeg" 
                    alt="Preeti Vaza"
                    fill
                    sizes="(max-width: 768px) 300px, 400px"
                    className="object-cover relative z-10"
                  />
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
