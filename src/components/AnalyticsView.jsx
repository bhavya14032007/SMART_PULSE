import React from 'react';
import { BarChart2, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AnalyticsView({ shipments }) {
  const stats = [
    { label: 'Total Volume', value: shipments.length, icon: BarChart2, color: 'text-primary' },
    { label: 'High Risk', value: shipments.filter(s => s.riskScore > 70).length, icon: AlertCircle, color: 'text-danger' },
    { label: 'Optimized', value: shipments.filter(s => s.status === 'Rerouted').length, icon: CheckCircle2, color: 'text-green-500' },
    { label: 'Avg Delay', value: '4.2h', icon: Clock, color: 'text-yellow-500' },
  ];

  return (
    <div className="flex-1 p-8 bg-background/30 backdrop-blur-md overflow-y-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Analytics</h1>
      <p className="text-text-muted text-sm mb-8">Performance metrics and predictive risk analytics.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-2xl border border-card-border"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              <TrendingUp className="w-4 h-4 text-green-500 opacity-50" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-text-muted font-medium uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-card-border h-80 flex flex-col">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Traffic Volume Distribution</h3>
          <div className="flex-1 flex items-end gap-3 px-2">
             {[40, 70, 45, 90, 65, 80, 50, 60, 30, 85].map((h, i) => (
               <motion.div 
                 key={i}
                 initial={{ height: 0 }}
                 animate={{ height: `${h}%` }}
                 transition={{ delay: 0.5 + (i * 0.05) }}
                 className="flex-1 bg-primary/20 border-t border-primary/50 rounded-t-sm"
               ></motion.div>
             ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-text-muted font-mono uppercase">
             <span>00:00</span>
             <span>12:00</span>
             <span>23:59</span>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-card-border h-80">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Risk Factor Correlation</h3>
          <div className="space-y-6">
             {[
               { label: 'Weather Disruption', value: 78, color: 'bg-danger' },
               { label: 'Geopolitical Tension', value: 45, color: 'bg-yellow-500' },
               { label: 'Infrastructure Failure', value: 22, color: 'bg-green-500' },
               { label: 'Labor Disputes', value: 12, color: 'bg-primary' },
             ].map((item, i) => (
               <div key={item.label}>
                 <div className="flex justify-between text-xs mb-2">
                   <span className="text-text-main">{item.label}</span>
                   <span className="text-text-muted">{item.value}%</span>
                 </div>
                 <div className="h-1.5 bg-background rounded-full overflow-hidden">
                   <motion.div 
                      className={`h-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ delay: 0.8 + (i * 0.1) }}
                   ></motion.div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
