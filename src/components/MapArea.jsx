import React from 'react';
import { Network, Activity, Zap } from 'lucide-react';

export default function MapArea({ isChaosMode }) {
  return (
    <div className="relative flex-1 bg-[#0a0f1c] overflow-hidden rounded-tl-2xl border-t border-l border-card-border/50 shadow-[-10px_-10px_30px_rgba(0,0,0,0.5)] z-0">
      
      {/* Background Map Simulation Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        
        {/* Hexagonal grid placeholder */}
        <div className={`absolute inset-0 flex items-center justify-center transition-colors duration-1000 ${isChaosMode ? 'text-danger/10' : 'text-primary/10'}`}>
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
             <defs>
               <pattern id="hex" width="40" height="69.282" patternUnits="userSpaceOnUse" patternTransform="scale(0.5)">
                 <path d="M40 17.32l-20 11.547L0 17.32V-5.774l20-11.547L40-5.774V17.32zm0 46.188l-20 11.548-20-11.548V40.414L20 28.867l20 11.547v23.094z" fill="none" stroke="currentColor" strokeWidth="1"/>
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#hex)" />
           </svg>
        </div>

        {/* Global nodes representation */}
         {[...Array(8)].map((_, i) => (
           <div 
             key={i}
             className={`absolute rounded-full shadow-[0_0_20px_currentColor] animate-pulse`}
             style={{
               top: `${20 + Math.random() * 60}%`,
               left: `${10 + Math.random() * 80}%`,
               width: `${8 + Math.random() * 12}px`,
               height: `${8 + Math.random() * 12}px`,
               backgroundColor: 'currentColor',
               color: isChaosMode && Math.random() > 0.5 ? 'var(--color-danger)' : 'var(--color-primary)',
               animationDuration: `${1 + Math.random() * 3}s`
             }}
           ></div>
         ))}
      </div>

      {/* Map Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay pointer-events-none text-9xl font-black text-white/5 uppercase tracking-widest">
         WORLD MAP
      </div>

      {/* Floating Live Stats */}
      <div className="absolute bottom-8 left-8 flex gap-4 z-10 pointer-events-none">
        <FloatingStat icon={Network} label="Nodes Online" value="4,892" highlight="text-primary" />
        <FloatingStat icon={Activity} label="Optimization Node" value="ACTIVE" highlight="text-warning" />
        <FloatingStat icon={Zap} label="Saved per hr" value="$12.4k" highlight="text-primary" />
      </div>

    </div>
  );
}

function FloatingStat({ icon: Icon, label, value, highlight }) {
  return (
    <div className="glass-panel px-5 py-3 rounded-xl border border-card-border shadow-lg flex items-center gap-4">
       <div className={`p-2 rounded-lg bg-background ${highlight}`}>
          <Icon className="w-5 h-5" />
       </div>
       <div>
         <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-0.5">{label}</p>
         <p className="text-sm font-bold text-white tracking-widest">{value}</p>
       </div>
    </div>
  );
}
