import { doc, setDoc } from 'firebase/firestore';
import { db } from '../src/firebase.js';

const initialShipments = [
  { id: 'SHP-1100', location: 'Port of Shanghai', lat: 31.2304, lng: 121.4737, destination: 'Los Angeles, CA', status: 'On-time', currentRoute: ['Shanghai', 'Pacific Basin', 'LA'], riskScore: 12, type: 'Electronics' },
  { id: 'SHP-2200', location: 'Rotterdam', lat: 51.9225, lng: 4.47917, destination: 'New York, NY', status: 'On-time', currentRoute: ['Rotterdam', 'Atlantic Ocean', 'NY'], riskScore: 25, type: 'Pharmaceuticals' },
  { id: 'SHP-3300', location: 'Suez Canal', lat: 30.5852, lng: 32.2654, destination: 'London, UK', status: 'Delayed', currentRoute: ['Suez', 'Mediterranean', 'London'], riskScore: 78, type: 'Machinery', needsOptimization: true },
  { id: 'SHP-4400', location: 'Panama Canal', lat: 9.1438, lng: -79.7348, destination: 'Miami, FL', status: 'On-time', currentRoute: ['Panama', 'Caribbean', 'Miami'], riskScore: 18, type: 'Textiles' },
  { id: 'SHP-5500', location: 'Strait of Malacca', lat: 4.2105, lng: 101.9758, destination: 'Tokyo, JP', status: 'Monitoring', currentRoute: ['Malacca', 'South China Sea', 'Tokyo'], riskScore: 40, type: 'Automotive Parts' },
  { id: 'SHP-6600', location: 'Singapore', lat: 1.3521, lng: 103.8198, destination: 'Sydney, AU', status: 'On-time', currentRoute: ['Singapore', 'Java Sea', 'Sydney'], riskScore: 5, type: 'Consumer Goods' },
  { id: 'SHP-7700', location: 'Hamburg', lat: 53.5511, lng: 9.9937, destination: 'Dubai, UAE', status: 'On-time', currentRoute: ['Hamburg', 'Mediterranean', 'Dubai'], riskScore: 15, type: 'Industrial Equipment' },
  { id: 'SHP-8800', location: 'Cape Town', lat: -33.9249, lng: 18.4241, destination: 'Mumbai, IN', status: 'On-time', currentRoute: ['Cape Town', 'Indian Ocean', 'Mumbai'], riskScore: 22, type: 'Raw Materials' },
  { id: 'SHP-9900', location: 'Los Angeles', lat: 34.0522, lng: -118.2437, destination: 'Guangzhou, CN', status: 'On-time', currentRoute: ['LA', 'Pacific Ocean', 'Guangzhou'], riskScore: 10, type: 'Recyclables' },
  { id: 'SHP-1010', location: 'Santos', lat: -23.9535, lng: -46.3350, destination: 'Antwerp, BE', status: 'On-time', currentRoute: ['Santos', 'Atlantic Ocean', 'Antwerp'], riskScore: 35, type: 'Agriculture' }
];

async function seed() {
  console.log("Seeding database...");
  for (const shipment of initialShipments) {
    await setDoc(doc(db, 'shipments', shipment.id), shipment);
    console.log(`- Seeded ${shipment.id}`);
  }
  console.log("Database seeded successfully! You can exit this script.");
  process.exit(0);
}

seed().catch(console.error);
