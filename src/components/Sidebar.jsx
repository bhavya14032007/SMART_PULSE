import React from 'react';
import { LayoutDashboard, Truck, AlertTriangle, Settings, BarChart2 } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'fleet', icon: Truck, label: 'Fleet Status' },
  { id: 'risk', icon: AlertTriangle, label: 'Risk Center', badge: 3 },
  { id: 'analytics', icon: BarChart2, label: 'Analytics' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ activeView, onViewChange }) {
  return (
    <aside className="w-64 glass-panel border-r border-t-0 border-b-0 border-l-0 flex flex-col h-full z-20 relative">
      <div className="p-6 flex items-center gap-3 border-b border-card-border/50">
        {/* We use an img tag for the logo as requested */}
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(14,165,233,0.3)]">
           <img src="/ASSETS/LOGO.png" alt="SmartLink Logo" className="w-8 h-8 object-contain" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-wide text-white leading-tight">SmartLink</h1>
          <p className="text-xs text-primary font-medium tracking-widest uppercase">Command</p>
        </div>
      </div>

      <nav className="flex-1 p-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_0_20px_rgba(14,165,233,0.1)]" 
                  : "text-text-muted hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={clsx("w-5 h-5", isActive ? "text-primary" : "text-text-muted")} />
              {item.label}
              {item.badge && (
                <span className="ml-auto bg-danger/20 text-danger border border-danger/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-card-border/50">
        <div className="bg-background/50 rounded-xl p-4 border border-card-border/50">
          <p className="text-xs text-text-muted font-medium mb-3">System Health</p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-text-main">AI Node Status</span>
                <span className="text-primary">99.8%</span>
              </div>
              <div className="h-1.5 bg-background rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[99.8%] shadow-[0_0_10px_rgba(14,165,233,0.8)]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-text-main">Global Satellites</span>
                <span className="text-primary">Online</span>
              </div>
              <div className="h-1.5 bg-background rounded-full overflow-hidden flex gap-1">
                 {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-full flex-1 bg-primary shadow-[0_0_10px_rgba(14,165,233,0.8)]"></div>
                 ))}
                 <div className="h-full flex-1 bg-primary shadow-[0_0_10px_rgba(14,165,233,0.8)] opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
