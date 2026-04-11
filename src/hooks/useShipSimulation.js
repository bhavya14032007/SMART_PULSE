import { useState, useEffect, useRef } from 'react';

// Destination name → [lat, lng] lookup
export const DESTINATION_LAT_LNG = {
  'Los Angeles, CA': [34.0522, -118.2437],
  'New York, NY': [40.7128, -74.006],
  'London, UK': [51.5074, -0.1278],
  'Miami, FL': [25.7617, -80.1918],
  'Tokyo, JP': [35.6762, 139.6503],
  'Sydney, AU': [-33.8688, 151.2093],
  'Dubai, UAE': [25.2048, 55.2708],
  'Mumbai, IN': [19.076, 72.8777],
  'Guangzhou, CN': [23.1291, 113.2644],
  'Antwerp, BE': [51.2194, 4.4025],
};

// How many degrees each ship moves per tick (~simulation speed)
const SPEED_DEG = 0.06;

/**
 * useShipSimulation
 * Given a list of Firestore shipments (each with lat/lng),
 * this hook simulates ships slowly sailing toward their destination.
 * Returns: { [shipmentId]: { lat, lng } }
 */
export function useShipSimulation(shipments) {
  const positionsRef = useRef({});
  const [positions, setPositions] = useState({});

  // Initialize positions for newly added ships from Firestore data
  useEffect(() => {
    if (!shipments || shipments.length === 0) return;
    const prev = positionsRef.current;
    let changed = false;
    const next = { ...prev };

    shipments.forEach((s) => {
      if (s.lat != null && s.lng != null && !next[s.id]) {
        next[s.id] = { lat: s.lat, lng: s.lng };
        changed = true;
      }
    });

    if (changed) {
      positionsRef.current = next;
      setPositions({ ...next });
    }
  }, [shipments]);

  // Tick: nudge each ship toward its destination
  useEffect(() => {
    if (!shipments || shipments.length === 0) return;

    const interval = setInterval(() => {
      const cur = positionsRef.current;
      const next = { ...cur };
      let changed = false;

      shipments.forEach((s) => {
        if (!next[s.id]) return;
        const dest = DESTINATION_LAT_LNG[s.destination];
        if (!dest) return;

        const dLat = dest[0] - next[s.id].lat;
        const dLng = dest[1] - next[s.id].lng;
        const dist = Math.sqrt(dLat * dLat + dLng * dLng);

        if (dist < 0.1) return; // Arrived

        const step = SPEED_DEG;
        next[s.id] = {
          lat: next[s.id].lat + (dLat / dist) * step,
          lng: next[s.id].lng + (dLng / dist) * step,
        };
        changed = true;
      });

      if (changed) {
        positionsRef.current = next;
        setPositions({ ...next });
      }
    }, 1500); // tick every 1.5 seconds

    return () => clearInterval(interval);
  }, [shipments]);

  return positions;
}
