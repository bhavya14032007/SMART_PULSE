import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { GoogleGenAI, Type } from '@google/genai';
import * as dotenv from 'dotenv';
import fs from 'fs';

// Load environment variables
// Ensure we look in the parent directory since this script is run from the backend/ folder
dotenv.config({ path: '../.env' });

// ANSI color codes for our "hacker" presentation terminal vibes
const colors = {
  reset: "\x1b[0m",
  blue: "\x1b[36m",      // Cyan for info
  yellow: "\x1b[33m",    // Warning/Processing
  red: "\x1b[31m",       // Danger/Critical
  green: "\x1b[32m",     // Success
  magenta: "\x1b[35m"    // Gemini "Thinking"
};

/**
 * ---------------------------------------------------------
 * 1. FIREBASE ADMIN CONFIGURATION
 * ---------------------------------------------------------
 * We use the Admin SDK to bypass security rules from the 
 * backend and interact directly with Firestore.
 * NOTE: Replace path/to/service-account.json with your actual key file 
 * when running this locally, or inject it via ENV variables.
 */
try {
  // Read service account from file dynamically
  const serviceAccount = JSON.parse(fs.readFileSync(new URL('./serviceAccountKey.json', import.meta.url)));
  
  initializeApp({ 
    credential: cert(serviceAccount),
    projectId: 'supply-pulse-4b8a3'
  });
  console.log(`${colors.blue}[SYSTEM] Firebase Admin initialized.${colors.reset}`);
} catch (err) {
  console.log(`${colors.red}[SYSTEM ERROR] Failed to initialize Firebase Admin: ${err.message}${colors.reset}`);
}

const db = getFirestore();

/**
 * ---------------------------------------------------------
 * 2. GEMINI AI CONFIGURATION
 * ---------------------------------------------------------
 * Initializing the official Google GenAI 3.0+ SDK.
 * Make sure GEMINI_API_KEY is in your .env file!
 */
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * ---------------------------------------------------------
 * 3. THE WATCHER
 * ---------------------------------------------------------
 * This listener monitors the 'shipments' collection indefinitely.
 * It triggers whenever a shipment document is modified.
 */
function startWatcher() {
  console.log(`${colors.blue}[SYSTEM] Intelligence Node is online. Listening to 'shipments' collection...${colors.reset}`);

  db.collection('shipments').onSnapshot((snapshot) => {
    snapshot.docChanges().forEach(async (change) => {
      // We only care about Modified or Added shipments 
      if (change.type === 'modified' || change.type === 'added') {
        const shipment = change.doc.data();
        const docId = change.doc.id;

        // Condition Check: Does the risk score exceed 70, or manual flag?
        // And ensure we haven't already rerouted it to prevent infinite loops.
        if ((shipment.riskScore > 70 || shipment.needsOptimization) && shipment.status !== 'Rerouted') {
          console.log(`\n${colors.red}[ALERT] Critical risk detected on shipment ${docId}! Risk Score: ${shipment.riskScore}${colors.reset}`);
          console.log(`${colors.magenta}[AI_NODE] Engaging Gemini Operations Research Model for optimal rerouting...${colors.reset}`);
          
          // Trigger the AI optimization subroutine
          await analyzeRiskWithGemini(docId, shipment);
        }
      }
    });
  }, (error) => {
    console.error(`${colors.red}[WATCHER ERROR] Failed to listen to Firestore: ${error.message}${colors.reset}`);
  });
}

/**
 * ---------------------------------------------------------
 * 4. THE GEMINI CALL (THE CORE LOGIC)
 * ---------------------------------------------------------
 * Queries Gemini 3.1 to generate an optimally rerouted supply path.
 */
async function analyzeRiskWithGemini(docId, shipment) {
  try {
    // Construct the highly specific operations-research prompt
    const prompt = `
      You are an expert logistics AI for "Supply Master".
      A shipment is facing a critical disruption.
      
      Details:
      - Shipment ID: ${docId}
      - Current Location / Coordinates: ${shipment.location || shipment.lat + ',' + shipment.lng}
      - Intended Destination: ${shipment.destination}
      - Identified Risk Factor Score: ${shipment.riskScore}
      - Potential Cause for Disruption: ${shipment.type || "Macro-logistical delay (e.g. storm, conflict, traffic)."}
      
      Your mission is to map out a "Plan B" route consisting of new geographic waypoints to detour around the impacted area.
      
      You MUST strictly apply this formula:
      Total Cost = (Cost_delay * Time) + (Cost_fuel * Distance) + (Cost_risk * Probability)
      Prioritize minimizing the Total Cost, even if it drastically increases the total travel distance.

      Output strictly as raw JSON using the exact schema requested below. Do not include markdown codeblocks or any conversational text.
    `;

    // Define strict response schema so the application can ingest it programmatically
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        newWaypoints: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              lat: { type: Type.NUMBER },
              lng: { type: Type.NUMBER }
            },
            required: ["lat", "lng"]
          }
        },
        estimatedDelayHours: { type: Type.NUMBER },
        reason: { type: Type.STRING }
      },
      required: ["newWaypoints", "estimatedDelayHours", "reason"]
    };

    // Make the SDK request
    console.log(`${colors.yellow}[AI_NODE] Sending payload to Gemini 3.1 Pro...${colors.reset}`);
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro',
      contents: prompt,
      config: {
        // Enforce JSON using Structured Outputs for 100% reliability
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.1 // Low temperature for highly analytical/deterministic routing
      }
    });

    // ---------------------------------------------------------
    // 5. THE UPDATER
    // ---------------------------------------------------------
    
    // Parse the response
    const rawText = response.text;
    const aiPayload = JSON.parse(rawText);

    console.log(`${colors.green}[AI_NODE] Optimal route calculated successfully.${colors.reset}`);
    console.log(`${colors.blue}— Reason: ${aiPayload.reason}${colors.reset}`);
    console.log(`${colors.blue}— Estimated Delay Cost: +${aiPayload.estimatedDelayHours}hrs${colors.reset}`);

    // Update the database document
    await db.collection('shipments').doc(docId).update({
      newRoute: aiPayload.newWaypoints,
      status: 'Rerouted',
      optimizationNote: `Gemini AI: ${aiPayload.reason}. Delay: +${aiPayload.estimatedDelayHours}h`,
      // Reset flags so we don't infinitely trigger
      needsOptimization: false,
      riskScore: 35 // Dropped back down into "safe" levels since we rerouted
    });

    console.log(`${colors.green}[SYSTEM] Shipment ${docId} strictly rerouted and database synchronized.${colors.reset}\n`);

  } catch (err) {
    // Robust Error Handling
    console.log(`${colors.red}[AI_ERROR] Gemini optimization failed for shipment ${docId}: ${err.message}${colors.reset}`);
    
    // Fallback: Just mark it requires manual intervention
    await db.collection('shipments').doc(docId).update({
      status: 'FAIL_AI_REROUTE',
      optimizationNote: `AI Service Unavailable: ${err.message}`
    });
  }
}

// Kick off the intelligence engine!
startWatcher();
