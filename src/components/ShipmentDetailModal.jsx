import React from 'react';
import { X, Navigation, AlertTriangle, ArrowRight, CheckCircle2, Zap, Package, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShipmentDetailModal({ shipment, onClose }) {
  if (!shipment) return null;

  const riskColor =
    shipment.riskScore >= 75
      ? 'border-t-danger'
      : shipment.riskScore >= 40
      ? 'border-t-warning'
      : 'border-t-primary';

  const badgeColor =
    shipment.riskScore >= 75
      ? 'bg-danger/20 text-danger border-danger/30'
      : shipment.riskScore >= 40
      ? 'bg-warning/20 text-warning border-warning/30'
      : 'bg-primary/20 text-primary border-primary/30';

  // Route display
  const originLabel = shipment.location ?? 'Unknown Origin';
  const destLabel = shipment.destination ?? 'Unknown Destination';
  const routeStops = shipment.currentRoute ?? [originLabel, '...', destLabel];

  // AI reroute display
  const hasReroute = shipment.status === 'Rerouted' && shipment.newRoute?.length > 0;
  const aiNote = shipment.optimizationNote ?? null;

  return (
    <AnimatePresence>
      {shipment && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-card-bg border-l border-card-border shadow-[-20px_0_40px_rgba(0,0,0,0.5)] z-50 flex flex-col border-t-4 ${riskColor}`}
          >
            {/* Header */}
            <div className="p-6 border-b border-card-border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-wide">{shipment.id}</h2>
                  <p className="text-xs text-text-muted uppercase tracking-wider mt-0.5">
                    {shipment.type ?? 'Standard Freight'} · Global Freight Node
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-background hover:bg-card-border text-text-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-2">
                <div className={`px-3 py-1 rounded w-max text-xs font-bold border uppercase tracking-wider flex items-center gap-1.5 ${badgeColor}`}>
                  {shipment.riskScore >= 75 ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                  {shipment.status}
                </div>
                <div className="px-3 py-1 bg-background text-text-muted rounded text-xs border border-card-border font-medium flex items-center gap-1.5">
                  Risk Index: <span className={shipment.riskScore >= 75 ? 'text-danger font-bold' : shipment.riskScore >= 40 ? 'text-warning font-bold' : 'text-primary font-bold'}>{shipment.riskScore}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">

              {/* Route Blueprint */}
              <section>
                <h3 className="text-xs text-text-muted font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5" /> Route Blueprint
                </h3>
                <div className="relative pl-6 space-y-5">
                  <div className="absolute left-2.5 top-2 bottom-2 w-px bg-card-border" />

                  <div className="relative">
                    <div className="absolute -left-6 w-3 h-3 rounded-full border-2 border-primary bg-primary/30" />
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Origin</p>
                    <p className="text-sm font-semibold text-white">{originLabel}</p>
                    {shipment.lat != null && (
                      <p className="text-[10px] text-text-muted font-mono mt-0.5">{shipment.lat.toFixed(4)}°, {shipment.lng.toFixed(4)}°</p>
                    )}
                  </div>

                  {routeStops.slice(1, -1).map((stop, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-6 w-3 h-3 rounded-full border-2 border-card-border bg-card-bg" />
                      <p className="text-sm text-text-muted">{stop}</p>
                    </div>
                  ))}

                  <div className="relative">
                    <div className="absolute -left-6 w-3 h-3 rounded-full border-2 border-primary bg-card-bg" />
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Destination</p>
                    <p className="text-sm font-semibold text-white">{destLabel}</p>
                  </div>
                </div>
              </section>

              {/* AI Reroute section  */}
              {(hasReroute || shipment.riskScore >= 40) && (
                <section className="bg-background/80 border border-warning/30 rounded-xl p-5 relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-warning opacity-10 rounded-full blur-3xl pointer-events-none" />

                  <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-4 text-warning">
                    <Zap className="w-4 h-4" />
                    {hasReroute ? 'AI Reroute Applied' : 'AI Trajectory Analysis Active'}
                  </h3>

                  <div className="flex items-center justify-between gap-4 text-xs">
                    <div className="p-3 bg-card-bg rounded border border-card-border flex-1">
                      <p className="text-[10px] text-text-muted mb-1 uppercase">Original Route</p>
                      <p className={`font-semibold ${hasReroute ? 'text-text-muted line-through decoration-danger' : 'text-white'}`}>
                        {routeStops[0] ?? originLabel}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-muted flex-shrink-0" />
                    <div className="p-3 bg-warning/10 rounded border border-warning/30 flex-1 relative overflow-hidden">
                      {hasReroute && (
                        <div className="absolute inset-0 border border-warning shadow-[inset_0_0_10px_rgba(245,158,11,0.2)] rounded pointer-events-none animate-pulse" />
                      )}
                      <p className="text-[10px] text-warning mb-1 uppercase font-bold">
                        {hasReroute ? 'Plan B Active' : 'Calculating…'}
                      </p>
                      <p className="font-semibold text-white">
                        {hasReroute
                          ? `${shipment.newRoute[0]?.lat?.toFixed(2)}°, ${shipment.newRoute[0]?.lng?.toFixed(2)}°`
                          : 'Standby…'}
                      </p>
                    </div>
                  </div>

                  {aiNote && (
                    <p className="text-xs text-text-muted mt-4 leading-relaxed tracking-wide">{aiNote}</p>
                  )}
                  {!aiNote && (
                    <p className="text-xs text-text-muted mt-4 leading-relaxed tracking-wide">
                      Risk threshold exceeded at <strong className="text-white">{originLabel}</strong>. AI Node is analysing route vectors and computing optimal bypass.
                    </p>
                  )}
                </section>
              )}

              {/* Freight Info */}
              <section className="grid grid-cols-2 gap-4">
                <div className="glass-panel p-4 rounded-xl border border-card-border">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Package className="w-3 h-3" /> Manifest
                  </p>
                  <p className="text-sm font-semibold text-white">{shipment.type ?? 'Standard Freight'}</p>
                </div>
                <div className="glass-panel p-4 rounded-xl border border-card-border">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> ETA
                  </p>
                  <p className="text-sm font-semibold text-white">{shipment.eta ?? '—'}</p>
                </div>
              </section>

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-card-border">
              <button className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold text-sm tracking-wider uppercase rounded-xl transition-colors shadow-[0_0_20px_rgba(14,165,233,0.3)]">
                Contact Operations Center
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
