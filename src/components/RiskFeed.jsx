import React, { useMemo } from 'react';
import ShipmentCard from './ShipmentCard';
import { Filter, SortDesc } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function RiskFeed({ shipments, onSelectShipment, isChaosMode }) {
  // Sort shipments: high risk first
  const sortedShipments = useMemo(() => {
    return [...shipments].sort((a, b) => b.riskScore - a.riskScore);
  }, [shipments]);

  return (
    <div className="h-full glass-panel border-l border-t-0 border-b-0 border-r-0 flex flex-col relative z-20 w-80 lg:w-96">
      <div className="p-4 border-b border-card-border flex items-center justify-between pt-6">
         <div>
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
               Active Risks
               {isChaosMode && (
                 <span className="relative flex h-2 w-2 ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-danger"></span>
                 </span>
               )}
            </h2>
            <p className="text-xs text-text-muted mt-1">{sortedShipments.filter(s => s.riskScore > 40).length} items require attention</p>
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

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {sortedShipments.map(shipment => (
            <ShipmentCard 
              key={shipment.id} 
              shipment={shipment} 
              onClick={onSelectShipment} 
            />
          ))}
        </AnimatePresence>
        
        {sortedShipments.length === 0 && (
          <div className="h-full flex items-center justify-center text-text-muted text-sm">
             No active shipments.
          </div>
        )}
      </div>
    </div>
  );
}
