import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MapArea from './components/MapArea';
import RiskFeed from './components/RiskFeed';
import ShipmentDetailModal from './components/ShipmentDetailModal';
import { useShipments } from './hooks/useShipments';

function App() {
  // Use the Firebase hook to decouple UI from data
  const { shipments, loading } = useShipments();
  const [isChaosMode, setIsChaosMode] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);

  // Note: Chaos Mode logic is now offloaded from the UI's local state!
  // In a real hackathon presentation, clicking "Chaos Mode" here might ping 
  // an API endpoint or update a Firebase doc that triggers the Node app to alter risk scores!
  // For now, it just shows visual warnings in the UI.

  return (
    <div className="flex h-screen w-full bg-background text-text-main overflow-hidden selection:bg-primary/30">
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col relative z-10">
        <Header isChaosMode={isChaosMode} setIsChaosMode={setIsChaosMode} />
        
        <main className="flex-1 flex overflow-hidden">
          {/* Main area showing map */}
          <MapArea isChaosMode={isChaosMode} />
          
          {/* Right panel showing risks */}
          {loading ? (
             <div className="w-80 lg:w-96 flex items-center justify-center glass-panel border-l border-card-border">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
             </div>
          ) : (
            <RiskFeed 
              shipments={shipments} 
              onSelectShipment={setSelectedShipment} 
              isChaosMode={isChaosMode} 
            />
          )}
        </main>
      </div>

      <ShipmentDetailModal 
        shipment={selectedShipment} 
        onClose={() => setSelectedShipment(null)} 
      />
      
    </div>
  );
}

export default App;
