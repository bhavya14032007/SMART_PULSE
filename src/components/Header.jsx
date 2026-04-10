import React from 'react';
import { Globe, Activity, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header({ isChaosMode, setIsChaosMode }) {
  return (
    <header className="h-20 glass-panel border-b border-t-0 border-l-0 border-r-0 px-8 flex items-center justify-between z-10 relative">
      <div className="flex items-center gap-6">
        <h2 className="text-xl font-semibold tracking-tight">Global Command Overview</h2>
        
        <div className="h-6 w-[1px] bg-card-border"></div>
        
        <div className="flex gap-6">
           <div className="flex items-center gap-2">
             <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
             </div>
             <span className="text-sm text-text-muted">Live Sync Active</span>
           </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex gap-4">
          <StatBadge icon={Globe} label="Active Routes" value="1,204" />
          <StatBadge icon={Activity} label="Efficiency" value="94%" trend="+2.1%" />
        </div>

        <div className="h-8 w-[1px] bg-card-border"></div>

        <button
          onClick={() => setIsChaosMode(!isChaosMode)}
          className={`relative group px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 overflow-hidden flex items-center gap-2
            ${isChaosMode 
              ? 'bg-danger/20 text-danger border-2 border-danger shadow-[0_0_20px_rgba(225,29,72,0.4)]' 
              : 'bg-card-bg text-text-muted border border-card-border hover:text-danger hover:border-danger hover:bg-danger/10'
            }`}
        >
          {isChaosMode ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              <ShieldAlert className="w-4 h-4" />
            </motion.div>
          ) : (
            <ShieldAlert className="w-4 h-4" />
          )}
          <span className="relative z-10">{isChaosMode ? 'DISRUPTIONS ACTIVE' : 'CHAOS MODE'}</span>
          
          {isChaosMode && (
            <div className="absolute inset-0 bg-danger/10 animate-pulse pointer-events-none"></div>
          )}
        </button>
      </div>
    </header>
  );
}

function StatBadge({ icon: Icon, label, value, trend }) {
  return (
    <div className="flex items-center gap-3 bg-background/50 border border-card-border px-4 py-2 rounded-xl">
      <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">{label}</p>
        <div className="flex items-end gap-2">
          <p className="text-sm font-bold text-white leading-none">{value}</p>
          {trend && <span className="text-[10px] text-primary font-medium leading-none">{trend}</span>}
        </div>
      </div>
    </div>
  );
}
