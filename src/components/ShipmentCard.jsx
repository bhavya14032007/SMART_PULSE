import React from 'react';
import { Package, MapPin, Navigation, Clock, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function ShipmentCard({ shipment, onClick }) {
  // Determine threat level styling based on riskScore
  let riskColor = 'border-card-border hover:border-primary/50';
  let badgeColor = 'bg-primary/20 text-primary border-primary/30';
  let iconColor = 'text-primary';
  let glow = '';

  if (shipment.riskScore >= 75) {
    riskColor = 'border-danger/60 hover:border-danger shadow-[0_0_15px_rgba(225,29,72,0.15)]';
    badgeColor = 'bg-danger/20 text-danger border-danger/30';
    iconColor = 'text-danger';
    glow = 'shadow-[inset_0_0_20px_rgba(225,29,72,0.1)]';
  } else if (shipment.riskScore >= 40) {
    riskColor = 'border-warning/60 hover:border-warning shadow-[0_0_15px_rgba(245,158,11,0.1)]';
    badgeColor = 'bg-warning/20 text-warning border-warning/30';
    iconColor = 'text-warning';
    glow = 'shadow-[inset_0_0_20px_rgba(245,158,11,0.05)]';
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onClick(shipment)}
      className={clsx(
        "cursor-pointer bg-card-bg backdrop-blur-md border rounded-xl p-4 transition-all duration-300 relative overflow-hidden group",
        riskColor,
        glow
      )}
    >
      {/* Background gradient hint */}
      <div className="absolute -right-10 -top-10 w-24 h-24 bg-current opacity-[0.03] rounded-full blur-2xl group-hover:opacity-10 transition-opacity" style={{ color: iconColor === 'text-danger' ? 'var(--color-danger)' : iconColor === 'text-warning' ? 'var(--color-warning)' : 'var(--color-primary)' }}></div>

      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={clsx("p-2 rounded-lg border", badgeColor)}>
            <Package className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">{shipment.id}</h3>
            <p className="text-[10px] text-text-muted mt-0.5">{shipment.type || 'Standard Freight'}</p>
          </div>
        </div>
        <div className={clsx("px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-wider flex items-center gap-1", badgeColor)}>
          {shipment.riskScore >= 75 && <AlertTriangle className="w-3 h-3" />}
          {shipment.status}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="flex items-center gap-1 text-[10px] text-text-muted mb-1 uppercase tracking-wider">
            <MapPin className="w-3 h-3" /> Origin
          </p>
          <p className="text-sm font-medium truncate" title={shipment.location}>{shipment.location}</p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-[10px] text-text-muted mb-1 uppercase tracking-wider">
             <Navigation className="w-3 h-3" /> Destination
          </p>
          <p className="text-sm font-medium truncate" title={shipment.destination}>{shipment.destination}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-card-border">
         <div className="flex items-center gap-1.5 text-xs text-text-muted">
           <Clock className="w-3 h-3" />
           ETA: <span className="text-white font-medium">{shipment.eta || '14:30 ZULU'}</span>
         </div>
         <div className="flex items-center gap-2">
            <span className="text-[10px] text-text-muted uppercase tracking-wider">Risk Index</span>
            <div className="h-1.5 w-16 bg-background rounded-full overflow-hidden">
               <div 
                 className={clsx("h-full", shipment.riskScore >= 75 ? 'bg-danger shadow-[0_0_8px_rgba(225,29,72,0.8)]' : shipment.riskScore >= 40 ? 'bg-warning shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'bg-primary shadow-[0_0_8px_rgba(14,165,233,0.8)]')} 
                 style={{ width: `${shipment.riskScore}%` }}
               />
            </div>
         </div>
      </div>
    </motion.div>
  );
}
