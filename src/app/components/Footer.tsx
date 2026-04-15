"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-900 bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} PREETI VAZA
        </p>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
          Built with Next.js & TypeScript
        </p>
      </div>
    </footer>
  );
}
