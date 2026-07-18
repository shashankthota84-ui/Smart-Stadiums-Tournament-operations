export const mockSecurityAlerts = [
  {
    id: "sec-101",
    time: "10:14:05",
    type: "Crowd Swell",
    severity: "Warning",
    location: "Gate B Entry Gate",
    status: "Active",
    details: "High rate of flow causing queuing bottleneck. AI suggests opening Auxiliary Gate B2."
  },
  {
    id: "sec-102",
    time: "10:02:11",
    type: "Unattended Bag",
    severity: "Danger",
    location: "Block 104, Row K",
    status: "Investigating",
    details: "Suspicious package detected by AI Camera 14. Dispatching Ground Unit Delta."
  },
  {
    id: "sec-103",
    time: "09:45:00",
    type: "Minor Incident",
    severity: "Info",
    location: "Parking Lot Beta",
    status: "Resolved",
    details: "Minor fender bender resolved by traffic coordinators."
  }
];

export const mockCameras = [
  { id: "cam-1", name: "Camera 01 - Main Entrance", status: "Online", feedUrl: "Normal Activity", riskScore: 12 },
  { id: "cam-2", name: "Camera 02 - Gate B Plaza", status: "Online", feedUrl: "High Congestion", riskScore: 78 },
  { id: "cam-3", name: "Camera 03 - VIP Lounge", status: "Online", feedUrl: "Normal Activity", riskScore: 5 },
  { id: "cam-4", name: "Camera 04 - Block 104 Stand", status: "Online", feedUrl: "Crowd Tracking", riskScore: 82 },
  { id: "cam-5", name: "Camera 05 - Food Court North", status: "Online", feedUrl: "Normal Activity", riskScore: 28 },
  { id: "cam-6", name: "Camera 06 - Exit Route South", status: "Offline", feedUrl: "No Signal", riskScore: 0 }
];

export const mockEnergyData = {
  currentDraw: "4.2 MW",
  coolingLoad: "1.8 MW",
  lightingUsage: "0.9 MW",
  otherUsage: "1.5 MW",
  energyScore: 94,
  savingStatus: "Active",
  optimizations: [
    { system: "HVAC Zone 3", action: "Dynamic adjustment applied (+1.5C setpoint)", savings: "18%" },
    { system: "Floodlights", action: "Smart LED Dimming scheduled (pre-match stage)", savings: "12%" },
    { system: "Concourse Displays", action: "Eco-standby for empty blocks", savings: "5%" }
  ]
};

export const mockWeatherData = {
  temp: "27°C",
  condition: "Partly Cloudy",
  humidity: "62%",
  windSpeed: "14 km/h",
  rainProbability: "15%",
  matchRisk: "Low",
  recommendation: "Keep roof open. Standard game parameters apply."
};
