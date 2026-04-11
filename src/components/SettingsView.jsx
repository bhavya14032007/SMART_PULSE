import React from 'react';
import { Settings, Bell, Shield, Globe, Cpu, User } from 'lucide-react';

export default function SettingsView() {
  const sections = [
    { title: 'System', icon: Cpu, items: ['AI Model Configuration', 'API Key Management', 'Compute Resources'] },
    { title: 'Notifications', icon: Bell, items: ['Email Alerts', 'System Notifications', 'WhatsApp Integration'] },
    { title: 'Security', icon: Shield, items: ['Two-Factor Auth', 'Access Logs', 'Encryption Keys'] },
    { title: 'Global', icon: Globe, items: ['Timezone (UTC)', 'Language (English)', 'Units (km/h)'] },
  ];

  return (
    <div className="flex-1 p-8 bg-background/30 backdrop-blur-md overflow-y-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
      <p className="text-text-muted text-sm mb-8">Manage your SmartLink command center configuration.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
        {sections.map(section => (
          <div key={section.title} className="glass-panel p-6 rounded-2xl border border-card-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <section.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">{section.title}</h3>
            </div>
            
            <div className="space-y-4">
              {section.items.map(item => (
                <div key={item} className="flex items-center justify-between group cursor-pointer">
                  <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">{item}</span>
                  <div className="w-8 h-4 bg-background border border-card-border rounded-full relative">
                     <div className="absolute left-1 top-1 w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="glass-panel p-6 rounded-2xl border border-primary/20 bg-primary/5 col-span-full">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                 <User className="w-6 h-6" />
              </div>
              <div>
                 <h4 className="text-white font-bold">Admin User</h4>
                 <p className="text-xs text-text-muted">Command Administrator • smartlink-admin-01</p>
              </div>
              <button className="ml-auto px-4 py-2 bg-primary/20 border border-primary/30 rounded-lg text-primary text-xs font-bold hover:bg-primary/30 transition-all">
                 LOG OUT
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
