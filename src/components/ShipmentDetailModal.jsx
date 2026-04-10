import React from 'react';
import { X, Navigation, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShipmentDetailModal({ shipment, onClose }) {
  return (
    <AnimatePresence>
      {shipment && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-card-bg border-l border-card-border shadow-[-20px_0_40px_rgba(0,0,0,0.5)] z-50 flex flex-col"
          >
            {/* Header */}
            <div className={`p-6 border-b border-card-border border-t-4 ${shipment.riskScore >= 75 ? 'border-t-danger' : shipment.riskScore >= 40 ? 'border-t-warning' : 'border-t-primary'}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-wide">{shipment.id}</h2>
                  <p className="text-xs text-text-muted uppercase tracking-wider">{shipment.carrier || 'Global Freight Node'}</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-lg bg-background hover:bg-card-border text-text-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex gap-2 mt-4">
                 <div className={`px-3 py-1 rounded w-max text-xs font-bold border uppercase tracking-wider flex items-center gap-1.5 ${shipment.riskScore >= 75 ? 'bg-danger/20 text-danger border-danger/30' : shipment.riskScore >= 40 ? 'bg-warning/20 text-warning border-warning/30' : 'bg-primary/20 text-primary border-primary/30'}`}>
                    {shipment.riskScore >= 75 ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                    {shipment.status}
                 </div>
                 <div className="px-3 py-1 bg-background text-text-muted rounded text-xs border border-card-border font-medium flex items-center gap-1.5">
                    Risk Score: {shipment.riskScore}
                 </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Route Section */}
              <section>
                <h3 className="text-xs text-text-muted font-bold uppercase tracking-widest mb-4">Route Blueprint</h3>
                <div className="relative pl-6 space-y-6">
                   <div className="absolute left-2.5 top-2 bottom-2 w-px bg-card-border"></div>
                   
                   <div className="relative">
                      <div className="absolute -left-6 w-3 h-3 rounded-full border-2 border-card-bg bg-text-muted"></div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Origin</p>
                      <p className="text-sm font-semibold text-white">{shipment.location}</p>
                   </div>
                   <div className="relative">
                      <div className="absolute -left-6 w-3 h-3 rounded-full border-2 border-card-bg bg-text-white"></div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Destination</p>
                      <p className="text-sm font-semibold text-white">{shipment.destination}</p>
                   </div>
                </div>
              </section>

              {/* AI Override Plan (Plan B) */}
              {shipment.riskScore >= 40 && (
                <section className="bg-background/80 border border-warning/30 rounded-xl p-5 relative overflow-hidden">
                   <div className="absolute -right-10 -top-10 w-32 h-32 bg-warning opacity-10 rounded-full blur-3xl pointer-events-none"></div>
                   
                   <h3 className="text-xs text-warning font-bold uppercase tracking-widest flex items-center gap-2 mb-4">
                     <Zap className="w-4 h-4" /> AI Trajectory Re-calc Active
                   </h3>
                   
                   <div className="flex items-center justify-between gap-4 text-xs">
                      <div className="p-3 bg-card-bg rounded border border-card-border flex-1">
                         <p className="text-[10px] text-text-muted mb-1 opacity-70 uppercase">Original Route</p>
                         <p className="font-semibold text-text-muted line-through decoration-danger">Suez Canal</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-text-muted flex-shrink-0" />
                      <div className="p-3 bg-warning/10 rounded border border-warning/30 flex-1 relative overflow-hidden">
                         <div className="absolute inset-0 border-2 border-warning shadow-[inset_0_0_10px_rgba(245,158,11,0.2)] rounded pointer-events-none animate-pulse"></div>
                         <p className="text-[10px] text-warning mb-1 uppercase font-bold">Plan B Implemented</p>
                         <p className="font-semibold text-white">Cape of Good Hope</p>
                      </div>
                   </div>
                   <p className="text-xs text-text-muted mt-4 leading-relaxed tracking-wide">
                     System initiated automated rerouting due to identified risk factor at {shipment.location}. Estimated delay: +48h. Cost impact optimized to minimum variation.
                   </p>
                </section>
              )}

              {/* Freight Info */}
              <section className="grid grid-cols-2 gap-4">
                 <div className="glass-panel p-4 rounded-xl border border-card-border">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Manifest</p>
                    <p className="text-sm font-semibold text-white">Heavy Machinery</p>
                 </div>
                 <div className="glass-panel p-4 rounded-xl border border-card-border">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Value</p>
                    <p className="text-sm font-semibold text-white">$4.2M USD</p>
                 </div>
              </section>

            </div>
            
            {/* Footer */}
            <div className="p-6 border-t border-card-border">
               <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold text-sm tracking-wider uppercase rounded-xl transition-colors shadow-[0_0_20px_rgba(14,165,233,0.3)]">
                 Contact Captain
               </button>
            </div>
            
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Ensure Zap icon works if imported
import { Zap } from 'lucide-react';
