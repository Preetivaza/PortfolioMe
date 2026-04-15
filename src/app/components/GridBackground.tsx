"use client";
import React from "react";

const GridBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#0d1224]">
      {/* Moving Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #16f2b3 1px, transparent 1px),
            linear-gradient(to bottom, #16f2b3 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
        }}
      />
      
      {/* Subtle Moving Light blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#16f2b3]/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-pink-500/5 blur-[140px] rounded-full animate-bounce" />
    </div>
  );
};

export default GridBackground;
