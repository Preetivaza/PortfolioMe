"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
}

interface CodeforcesStats {
  rating: number;
  rank: string;
  maxRating: number;
  maxRank: string;
}

export default function CodingProfiles() {
  const [lcData, setLcData] = useState<LeetCodeStats | null>(null);
  const [cfData, setCfData] = useState<CodeforcesStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch LeetCode
        const lcRes = await fetch("https://leetcode-api-faisalshohag.vercel.app/preeti_2930");
        const lcJson = await lcRes.json();
        
        // Fetch Codeforces
        const cfRes = await fetch("https://codeforces.com/api/user.info?handles=PewPreeiiee");
        const cfJson = await cfRes.json();

        if (lcRes.ok && lcJson) {
          setLcData({
            totalSolved: lcJson.totalSolved,
            easySolved: lcJson.easySolved,
            mediumSolved: lcJson.mediumSolved,
            hardSolved: lcJson.hardSolved,
            ranking: lcJson.ranking,
          });
        }
        
        if (cfRes.ok && cfJson.status === "OK" && cfJson.result.length > 0) {
          setCfData({
            rating: cfJson.result[0].rating,
            rank: cfJson.result[0].rank,
            maxRating: cfJson.result[0].maxRating,
            maxRank: cfJson.result[0].maxRank,
          });
        }
      } catch (error) {
        console.error("Failed to fetch coding stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <section id="coding-profiles" className="relative py-24 px-6 bg-[#020617] border-t border-slate-900 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-2"
          >
            Competitive
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-700 dark:text-slate-100 mb-4"
          >
            Coding <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Profiles</span>
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
             <div className="w-10 h-10 border-4 border-slate-800 border-t-cyan-400 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* LeetCode Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative p-8 bg-[#0a0f1c]/80 border border-slate-800/80 rounded-2xl hover:border-yellow-500/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(234,179,8,0.15)] hover:bg-[#0f172a] transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-bl-full blur-2xl"></div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20 group-hover:scale-110 transition-transform">
                   <SiLeetcode className="text-yellow-500 size-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">LeetCode</h3>
                  <a href="https://leetcode.com/u/preeti_2930/" target="_blank" rel="noreferrer" className="text-slate-400 text-sm hover:text-yellow-400 transition-colors">@preeti_2930</a>
                </div>
              </div>

              {lcData ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Total Solved</p>
                      <p className="text-4xl font-bold text-white">{lcData.totalSolved}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-slate-500 text-xs uppercase tracking-wider">Global Rank</p>
                       <p className="text-lg font-semibold text-yellow-400">#{lcData.ranking.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                    <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-center">
                      <p className="text-emerald-400 text-xs font-bold uppercase mb-1">Easy</p>
                      <p className="text-emerald-300 text-xl font-semibold">{lcData.easySolved}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-center">
                      <p className="text-yellow-400 text-xs font-bold uppercase mb-1">Medium</p>
                      <p className="text-yellow-300 text-xl font-semibold">{lcData.mediumSolved}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/10 text-center">
                      <p className="text-rose-400 text-xs font-bold uppercase mb-1">Hard</p>
                      <p className="text-rose-300 text-xl font-semibold">{lcData.hardSolved}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 italic">Failed to load LeetCode stats.</p>
              )}
            </motion.div>

            {/* Codeforces Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative p-8 bg-[#0a0f1c]/80 border border-slate-800/80 rounded-2xl hover:border-red-500/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(239,68,68,0.15)] hover:bg-[#0f172a] transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full blur-2xl"></div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 group-hover:scale-110 transition-transform">
                   <SiCodeforces className="text-blue-500 size-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Codeforces</h3>
                  <a href="https://codeforces.com/profile/PewPreeiiee" target="_blank" rel="noreferrer" className="text-slate-400 text-sm hover:text-blue-400 transition-colors">@PewPreeiiee</a>
                </div>
              </div>

              {cfData ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Current Rating</p>
                      <div className="flex items-baseline gap-3">
                         <p className="text-4xl font-bold text-white">{cfData.rating}</p>
                         <span className="text-blue-400 font-semibold px-2 py-0.5 bg-blue-500/10 rounded border border-blue-500/20 text-sm capitalize">{cfData.rank}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800 flex flex-col gap-2">
                    <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Platform Records</p>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                      <span className="text-slate-300 font-medium">Max Rating Achieved</span>
                      <span className="text-red-400 font-bold text-lg">{cfData.maxRating}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
                      <span className="text-slate-300 font-medium">Highest Rank</span>
                      <span className="text-indigo-400 font-bold capitalize">{cfData.maxRank}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 italic">Failed to load Codeforces stats.</p>
              )}
            </motion.div>

          </div>
        )}
      </div>
    </section>
  );
}
