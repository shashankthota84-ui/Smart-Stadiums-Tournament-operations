export const mockCrowdData = {
  totalCapacity: 65000,
  currentOccupancy: 58420,
  occupancyPercentage: 89.8,
  predictedFinalOccupancy: 61200,
  riskLevel: "Low",
  congestionZones: [
    { zone: "North Concourse", level: "High", risk: "Medium" },
    { zone: "Gate B Plaza", level: "Critical", risk: "High" },
    { zone: "South Food Court", level: "Medium", risk: "Low" }
  ],
  gates: [
    { name: "Gate A (Main North)", flowRate: "85/min", status: "Optimal", waitTime: 4 },
    { name: "Gate B (East)", flowRate: "120/min", status: "Congested", waitTime: 12 },
    { name: "Gate C (West)", flowRate: "60/min", status: "Optimal", waitTime: 3 },
    { name: "Gate D (VIP South)", flowRate: "25/min", status: "Optimal", waitTime: 2 }
  ],
  foodCourts: [
    { name: "Arena Burgers (East)", queue: 15, waitTime: 8, capacity: "80%" },
    { name: "Pizza Corner (West)", queue: 4, waitTime: 2, capacity: "30%" },
    { name: "Taco Express (North)", queue: 22, waitTime: 11, capacity: "95%" }
  ],
  parkingLots: [
    { name: "Lot Alpha (VIP)", occupied: 450, total: 500, percentage: 90 },
    { name: "Lot Beta (General)", occupied: 2450, total: 3000, percentage: 81 },
    { name: "Lot Gamma (Overflow)", occupied: 820, total: 1500, percentage: 54 }
  ],
  heatMapPoints: [
    { x: 30, y: 40, value: 95, label: "Gate B Entry" },
    { x: 70, y: 35, value: 85, label: "East Food Stall" },
    { x: 50, y: 80, value: 40, label: "South VIP Area" },
    { x: 20, y: 75, value: 65, label: "West Restrooms" },
    { x: 80, y: 70, value: 90, label: "Taco Stand Queue" }
  ]
};
