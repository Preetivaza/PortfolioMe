"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-50 dark:bg-[#020617] border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            Get in Touch
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Contact</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          <div className="space-y-8 flex flex-col justify-center">
            <div className="space-y-6">
              <a href="mailto:preetivaza@gmail.com" className="flex items-center gap-4 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors group p-4 bg-white dark:bg-slate-900/30 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/30 shadow-sm dark:shadow-none">
                <FaEnvelope className="text-xl text-blue-600 dark:text-blue-400" />
                <span className="font-medium">preetivaza@gmail.com</span>
              </a>
              <div className="flex gap-6 justify-center md:justify-start pt-4">
                 <a href="https://github.com/Preetivaza" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="GitHub"><FaGithub /></a>
                 <a href="https://www.linkedin.com/in/vazapreeti3015/" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="LinkedIn"><FaLinkedin /></a>
                 <a href="https://leetcode.com/u/preeti_2930/" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="LeetCode"><SiLeetcode /></a>
                 <a href="https://codeforces.com/profile/PewPreeiiee" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="Codeforces"><SiCodeforces /></a>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <input type="text" placeholder="Name" className="w-full bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 dark:focus:border-blue-500/50 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors shadow-sm dark:shadow-none" />
            <input type="email" placeholder="Email" className="w-full bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 dark:focus:border-blue-500/50 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors shadow-sm dark:shadow-none" />
            <textarea placeholder="Message" rows={5} className="w-full bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 dark:focus:border-blue-500/50 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors resize-none shadow-sm dark:shadow-none"></textarea>
            <button className="group relative w-full py-4 bg-gradient-to-r from-blue-900 to-purple-800 text-white font-bold rounded-lg overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-xs tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.15)]">
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
