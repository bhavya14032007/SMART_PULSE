import React, { useMemo } from 'react';
import ShipmentCard from './ShipmentCard';
import { Filter, SortDesc, ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';

export default function RiskFeed({ shipments, onSelectShipment, isChaosMode, isFullWidth }) {
  // Sort shipments: high risk first
  const sortedShipments = useMemo(() => {
    return [...shipments].sort((a, b) => b.riskScore - a.riskScore);
  }, [shipments]);

  return (
    <div className={clsx(
      "h-full glass-panel flex flex-col relative z-20",
      isFullWidth ? "w-full border-0" : "w-80 lg:w-96 border-l border-t-0 border-b-0 border-r-0"
    )}>
      <div className="p-4 border-b border-card-border flex items-center justify-between pt-6">
         <div>
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
               {isFullWidth ? <ShieldAlert className="w-4 h-4 text-danger" /> : null}
               {isFullWidth ? "Risk Control Center" : "Active Risks"}
               {isChaosMode && (
                 <span className="relative flex h-2 w-2 ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-danger"></span>
                 </span>
               )}
            </h2>
            <p className="text-xs text-text-muted mt-1">{sortedShipments.filter(s => s.riskScore > 40).length} critical points identified</p>
         </div>
         <div className="flex gap-2">
            <button className="p-2 bg-background/50 rounded-lg hover:bg-card-border transition-colors text-text-muted hover:text-white">
              <Filter className="w-4 h-4" />
            </button>
            <button className="p-2 bg-background/50 rounded-lg hover:bg-card-border transition-colors text-text-muted hover:text-white">
              <SortDesc className="w-4 h-4" />
            </button>
         </div>
      </div>

      <div className={clsx(
        "flex-1 overflow-y-auto p-4 space-y-4",
        isFullWidth && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 space-y-0 items-start align-top"
      )}>
        <AnimatePresence>
          {sortedShipments.map(shipment => (
            <motion.div
              key={shipment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <ShipmentCard 
                shipment={shipment} 
                onClick={onSelectShipment} 
              />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {sortedShipments.length === 0 && (
          <div className="h-full flex items-center justify-center text-text-muted text-sm col-span-full py-12">
             No active shipments.
          </div>
        )}
      </div>
    </div>
  );
}
