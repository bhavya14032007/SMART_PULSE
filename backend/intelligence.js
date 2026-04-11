import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import fs from 'fs';

// Load environment variables
dotenv.config({ path: '../.env' });

// Verify API Key existence — uses strict equality, never .includes() a real key!
const API_KEY = process.env.GEMINI_API_KEY;
const isPlaceholder = !API_KEY ||
  API_KEY === 'PASTE_YOUR_GEMINI_API_KEY_HERE' ||
  API_KEY === 'your_gemini_api_key_here' ||
  API_KEY.trim().length < 20;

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
 * 1. FIREBASE ADMIN CONFIGURATION
 */
try {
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
 * 2. GEMINI AI CONFIGURATION
 */
if (isPlaceholder) {
  console.log(`\n${colors.red}[CRITICAL ERROR] Gemini API Key is missing or invalid!${colors.reset}`);
  console.log(`${colors.yellow}[ACTION REQUIRED] Please update the .env file with your key from https://aistudio.google.com/app/apikey${colors.reset}\n`);
}

const genAI = new GoogleGenerativeAI(API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

/**
 * 3. THE WATCHER
 */
function startWatcher() {
  console.log(`${colors.blue}[SYSTEM] Intelligence Node is online. Listening to 'shipments' collection...${colors.reset}`);

  db.collection('shipments').onSnapshot((snapshot) => {
    snapshot.docChanges().forEach(async (change) => {
      if (change.type === 'modified' || change.type === 'added') {
        const shipment = change.doc.data();
        const docId = change.doc.id;

        if ((shipment.riskScore > 70 || shipment.needsOptimization) && shipment.status !== 'Rerouted') {
          console.log(`\n${colors.red}[ALERT] Critical risk detected on shipment ${docId}! Risk Score: ${shipment.riskScore}${colors.reset}`);
          
          if (isPlaceholder) {
            console.log(`${colors.yellow}[AI_NODE] Skipping optimization: API Key not configured.${colors.reset}`);
            return;
          }

          console.log(`${colors.magenta}[AI_NODE] Engaging Gemini Operations Research Model for optimal rerouting...${colors.reset}`);
          await analyzeRiskWithGemini(docId, shipment);
        }
      }
    });
  }, (error) => {
    console.error(`${colors.red}[WATCHER ERROR] Failed to listen to Firestore: ${error.message}${colors.reset}`);
  });
}

/**
 * 4. THE GEMINI CALL
 */
async function analyzeRiskWithGemini(docId, shipment) {
  try {
    const prompt = `
      You are an expert logistics AI for "SmartLink Supply Command".
      A shipment is facing a critical disruption.
      
      Details:
      - Shipment ID: ${docId}
      - Current Location: ${shipment.location || shipment.lat + ',' + shipment.lng}
      - Intended Destination: ${shipment.destination}
      - Risk Factor Score: ${shipment.riskScore}
      - Potential Cause: ${shipment.type || "Macro-logistical delay."}
      
      Your mission is to map out a "Plan B" route with new geographic waypoints to detour around the impacted area.
      
      Output strictly as raw JSON using the exact schema below:
      {
        "newWaypoints": [{"lat": number, "lng": number}],
        "estimatedDelayHours": number,
        "reason": "string"
      }
    `;

    console.log(`${colors.yellow}[AI_NODE] Sending payload to Gemini 1.5 Pro...${colors.reset}`);
    
    // Structured response is simpler in the new SDK
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Cleanup AI text if it includes markdown blocks
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const aiPayload = JSON.parse(text);

    console.log(`${colors.green}[AI_NODE] Optimal route calculated successfully.${colors.reset}`);
    console.log(`${colors.blue}— Reason: ${aiPayload.reason}${colors.reset}`);
    console.log(`${colors.blue}— Estimated Delay: +${aiPayload.estimatedDelayHours}hrs${colors.reset}`);

    await db.collection('shipments').doc(docId).update({
      newRoute: aiPayload.newWaypoints,
      status: 'Rerouted',
      optimizationNote: `Gemini AI: ${aiPayload.reason}. Delay: +${aiPayload.estimatedDelayHours}h`,
      needsOptimization: false,
      riskScore: 35
    });

    console.log(`${colors.green}[SYSTEM] Shipment ${docId} rerouted and database synchronized.${colors.reset}\n`);

  } catch (err) {
    console.log(`${colors.red}[AI_ERROR] Gemini optimization failed: ${err.message}${colors.reset}`);
    await db.collection('shipments').doc(docId).update({
      status: 'FAIL_AI_REROUTE',
      optimizationNote: `AI Service Unavailable: ${err.message}`
    });
  }
}

startWatcher();
