import React, { useState, useEffect } from 'react';
import { signInAnonymously } from 'firebase/auth';
import { auth } from './firebase';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MapArea from './components/MapArea';
import RiskFeed from './components/RiskFeed';
import FleetView from './components/FleetView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import ShipmentDetailModal from './components/ShipmentDetailModal';
import { useShipments } from './hooks/useShipments';

function App() {
  const { shipments, loading } = useShipments();
  const [isChaosMode, setIsChaosMode] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');

  // Ensure the browser client is authenticated so Firestore security rules pass.
  // Anonymous auth lets us read/write without requiring a user account.
  useEffect(() => {
    signInAnonymously(auth).catch((err) =>
      console.warn('[Auth] Anonymous sign-in failed:', err.message)
    );
  }, []);

  return (
    <div className="flex h-screen w-full bg-background text-text-main overflow-hidden selection:bg-primary/30">

      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <div className="flex-1 flex flex-col relative z-10">
        <Header isChaosMode={isChaosMode} setIsChaosMode={setIsChaosMode} />

        <main className="flex-1 flex overflow-hidden">
          {activeView === 'dashboard' && (
            <>
              {/* Map receives live shipments — ships move on the map */}
              <MapArea
                isChaosMode={isChaosMode}
                shipments={shipments}
                onSelectShipment={setSelectedShipment}
              />
              {loading ? (
                <div className="w-80 lg:w-96 flex items-center justify-center glass-panel border-l border-card-border">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                </div>
              ) : (
                <RiskFeed
                  shipments={shipments}
                  onSelectShipment={setSelectedShipment}
                  isChaosMode={isChaosMode}
                />
              )}
            </>
          )}

          {activeView === 'fleet' && (
            <FleetView shipments={shipments} loading={loading} onSelectShipment={setSelectedShipment} />
          )}

          {activeView === 'risk' && (
            <RiskFeed
              shipments={shipments.filter((s) => s.riskScore > 50)}
              onSelectShipment={setSelectedShipment}
              isChaosMode={true}
              isFullWidth
            />
          )}

          {activeView === 'analytics' && (
            <AnalyticsView shipments={shipments} />
          )}

          {activeView === 'settings' && (
            <SettingsView />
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
