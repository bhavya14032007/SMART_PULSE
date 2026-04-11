import React, { useState } from 'react';
import { Search, Truck, MapPin, ChevronRight, Package } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function FleetView({ shipments, loading, onSelectShipment }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = shipments.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background/30 backdrop-blur-md">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background/30 backdrop-blur-md overflow-hidden">
      <div className="p-8 pb-4">
        <h1 className="text-2xl font-bold text-white mb-2">Fleet Status</h1>
        <p className="text-text-muted text-sm mb-6">Real-time oversight of all {shipments.length} active logistics nodes.</p>
        
        <div className="relative group max-w-md">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
           <input 
              type="text" 
              placeholder="Search by ID, Destination or Type..." 
              className="w-full bg-card-bg/50 border border-card-border rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-8">
         <div className="grid grid-cols-1 gap-4">
            {filtered.map((shipment, idx) => (
              <motion.div 
                key={shipment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => onSelectShipment(shipment)}
                className="group flex items-center gap-6 p-4 rounded-2xl bg-card-bg/40 border border-card-border hover:border-primary/30 transition-all cursor-pointer hover:bg-card-bg/60"
              >
                <div className={clsx(
                  "w-12 h-12 rounded-xl flex items-center justify-center border",
                  shipment.riskScore > 70 ? "bg-danger/10 border-danger/30 text-danger" : "bg-primary/10 border-primary/30 text-primary"
                )}>
                  <Truck className="w-6 h-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">{shipment.id}</span>
                    <span className={clsx(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter border",
                      shipment.status === 'Rerouted' ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-primary/10 text-primary border-primary/20"
                    )}>
                      {shipment.status}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold truncate">{shipment.type || "Standard Freight"}</h3>
                </div>

                <div className="hidden md:block flex-1">
                  <div className="flex items-center gap-2 text-text-muted text-xs mb-1">
                    <MapPin className="w-3 h-3" />
                    Destination
                  </div>
                  <p className="text-sm text-text-main truncate">{shipment.destination}</p>
                </div>

                <div className="text-right">
                  <div className="text-xs text-text-muted mb-1">Risk Score</div>
                  <div className={clsx(
                    "text-lg font-bold",
                    shipment.riskScore > 70 ? "text-danger" : shipment.riskScore > 40 ? "text-yellow-400" : "text-green-400"
                  )}>
                    {Math.round(shipment.riskScore)}%
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors" />
              </motion.div>
            ))}

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-text-muted">
                 <Package className="w-12 h-12 mb-4 opacity-20" />
                 <p>No shipments found matching your search.</p>
              </div>
            )}
         </div>
      </div>
    </div>
  );
}
