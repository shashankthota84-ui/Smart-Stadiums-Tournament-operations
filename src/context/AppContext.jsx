import React, { createContext, useState, useEffect, useContext } from 'react';
import { mockFixtures, mockTournaments } from '../data/mockTournaments';
import { mockMatches } from '../data/mockMatches';
import { mockCrowdData } from '../data/mockCrowd';
import { mockSecurityAlerts, mockCameras, mockEnergyData, mockWeatherData } from '../data/mockSecurity';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Tournaments
  const [tournaments, setTournaments] = useState(mockTournaments);
  const [fixtures, setFixtures] = useState(mockFixtures);
  
  // Live Match
  const [liveMatches, setLiveMatches] = useState(mockMatches);
  
  // Crowd & Gates
  const [crowd, setCrowd] = useState(mockCrowdData);

  // Security Alert list
  const [alerts, setAlerts] = useState(mockSecurityAlerts);
  const [cameras, setCameras] = useState(mockCameras);

  // Energy & Weather
  const [energy, setEnergy] = useState(mockEnergyData);
  const [weather, setWeather] = useState(mockWeatherData);

  // Ticket Data
  const [tickets, setTickets] = useState([
    { id: "tkt-001", seat: "B-104-12", type: "Standard", price: 45, status: "Scanned", buyer: "John Doe", fraudRisk: "Safe", qrCode: "TKT-B10412-SECURED" },
    { id: "tkt-002", seat: "VIP-03-01", type: "VIP", price: 250, status: "Scanned", buyer: "Jane Smith", fraudRisk: "Safe", qrCode: "TKT-VIP0301-SECURED" },
    { id: "tkt-003", seat: "A-201-44", type: "Standard", price: 45, status: "Pending", buyer: "Robert Chen", fraudRisk: "Safe", qrCode: "TKT-A20144-PENDING" },
    { id: "tkt-004", seat: "C-112-08", type: "Standard", price: 60, status: "Blocked", buyer: "Malicious Actor", fraudRisk: "Blocked - Duplicate QR", qrCode: "TKT-C11208-DUPLICATE" }
  ]);

  // App Settings
  const [settings, setSettings] = useState({
    roofStatus: "Open",
    aiSecurityMode: "Automated",
    energySavingMode: "Eco-Max",
    systemNotifications: true,
    hvacTargetTemp: "22°C"
  });

  // Simulator Interval
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Randomly update live match timer & stats
      setLiveMatches(prevMatches => {
        return prevMatches.map(match => {
          if (match.status === "Live") {
            const timeVal = parseInt(match.time);
            if (timeVal < 90) {
              const nextTime = timeVal + 1;
              let nextScoreHome = match.homeScore;
              let nextScoreAway = match.awayScore;
              let nextTimeline = [...match.timeline];

              // Small chance of goal
              if (Math.random() > 0.96) {
                const isHomeGoal = Math.random() > 0.5;
                if (isHomeGoal) {
                  nextScoreHome += 1;
                  nextTimeline.unshift({
                    minute: nextTime,
                    team: "home",
                    type: "Goal",
                    player: "Messi",
                    detail: "Assisted by Kroos"
                  });
                } else {
                  nextScoreAway += 1;
                  nextTimeline.unshift({
                    minute: nextTime,
                    team: "away",
                    type: "Goal",
                    player: "De Bruyne",
                    detail: "Spectacular volley"
                  });
                }
              }

              // Small chance of card
              if (Math.random() > 0.97) {
                const isHomeCard = Math.random() > 0.5;
                nextTimeline.unshift({
                  minute: nextTime,
                  team: isHomeCard ? "home" : "away",
                  type: "Yellow Card",
                  player: isHomeCard ? "Silva" : "De Jong",
                  detail: "Foul stopped attack"
                });
              }

              return {
                ...match,
                time: `${nextTime}'`,
                homeScore: nextScoreHome,
                awayScore: nextScoreAway,
                timeline: nextTimeline
              };
            }
          }
          return match;
        });
      });

      // 2. Change Crowd wait times slightly
      setCrowd(prev => {
        const nextGates = prev.gates.map(gate => {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const newWait = Math.max(1, gate.waitTime + (Math.random() > 0.7 ? delta : 0));
          return {
            ...gate,
            waitTime: newWait,
            status: newWait > 10 ? "Congested" : "Optimal"
          };
        });
        return {
          ...prev,
          gates: nextGates,
          currentOccupancy: Math.min(prev.totalCapacity, prev.currentOccupancy + Math.floor(Math.random() * 10 - 2))
        };
      });

      // 3. Occasionally trigger a security alert simulator
      if (Math.random() > 0.98) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        const randomAlert = {
          id: `sec-${Date.now()}`,
          time: timeStr,
          type: "AI Heat Spot",
          severity: "Warning",
          location: "Gate C Exit Corridors",
          status: "Active",
          details: "AI identified congestion above 85% density. Recommended redirection active."
        };
        setAlerts(prev => [randomAlert, ...prev]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const addFixture = (fixture) => {
    setFixtures(prev => [...prev, { ...fixture, id: `f-${Date.now()}` }]);
  };

  const addAlert = (alert) => {
    setAlerts(prev => [{ ...alert, id: `sec-${Date.now()}` }, ...prev]);
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <AppContext.Provider value={{
      tournaments,
      fixtures,
      liveMatches,
      crowd,
      alerts,
      cameras,
      energy,
      weather,
      tickets,
      settings,
      addFixture,
      addAlert,
      updateSetting,
      setAlerts,
      setTickets
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
export default AppContext;
