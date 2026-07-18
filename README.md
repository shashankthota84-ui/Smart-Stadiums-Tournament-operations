# 🚀 SmartArena AI

> **"The Future of Intelligent Stadium Management"**

SmartArena AI is a premium, production-quality dashboard built using React, HTML5, CSS3, and React Router. It serves as an enterprise-grade venue management and tournament operations console designed to emulate software used by FIFA, the Olympics, or the NBA.

---

## 🎨 Color Palette & Glassmorphic UI

The visual design implements modern glassmorphism aesthetics utilizing:
- **Primary Accent**: `#2563EB` (Blue)
- **Secondary Highlight**: `#06B6D4` (Cyan)
- **Safe State**: `#22C55E` (Green)
- **Warning Indicator**: `#F59E0B` (Orange)
- **Danger Alert**: `#EF4444` (Red)
- **Base Background**: `#0F172A` (Dark slate)
- **Card Overlays**: `rgba(30, 41, 59, 0.7)` with `backdrop-filter: blur(12px)`

---

## 📂 Project Architecture

```text
src/
├── components/
│   ├── AI/
│   │   └── AIAssistant.jsx (Floating AI assistant widget with smart keyword matching)
│   ├── Navigation/
│   │   ├── Header.jsx (Includes live clock, active alerts counts, and weather reports)
│   │   └── Sidebar.jsx (Collapsible routing layout sidebar)
│   └── UI/
│       ├── Badge.jsx (Color-coded status pills)
│       ├── Button.jsx (Gradient and outline controls)
│       ├── Card.jsx (Glassmorphic containers)
│       ├── Loader.jsx (Fidelity loader spinners)
│       ├── Modal.jsx (Custom dialog box windows)
│       ├── ProgressBar.jsx (Custom responsive value progress bars)
│       ├── SearchBox.jsx (Header/table search fields)
│       ├── StatCard.jsx (KPI metrics)
│       └── Table.jsx (Structured registers data grids)
├── context/
│   └── AppContext.jsx (Dynamic context provider with simulated timers for matches, queues, and security feeds)
├── data/
│   ├── mockCrowd.js (Stadium gates queue data and parking occupancies)
│   ├── mockMatches.js (Match events statistics)
│   ├── mockSecurity.js (Incident registry feeds, CCTV networks, and energy scores)
│   └── mockTournaments.js (Cup fixtures, teams, and venues)
├── pages/
│   ├── Analytics.jsx (Energy telemetry grid and SVG performance charts)
│   ├── CrowdMonitoring.jsx (Queue wait times and interactive density heatmaps)
│   ├── Dashboard.jsx (KPI overview and live events widget)
│   ├── Landing.jsx (Hero banner, metric summaries, and testimonies)
│   ├── LiveMatch.jsx (Live events timeline tracker, ratings, and stats)
│   ├── Notifications.jsx (History log registry dispatcher)
│   ├── SecurityCenter.jsx (Surveillance grids, reports dispatch, and cam feeds)
│   ├── Settings.jsx (Operational roof parameters and system modes)
│   ├── StadiumMap.jsx (Interactive facility directory map)
│   ├── TicketManagement.jsx (Duplicate passes validator and QR ticket previews)
│   └── Tournaments.jsx (Fixtures scheduler with a dynamic creation form modal)
├── styles/
│   ├── variables.css (Design system tokens)
│   └── global.css (General styling layout grids and classes)
├── App.jsx (Root routing configurations)
└── main.jsx
```

---

## ⚡ Simulated AI Capabilities (Client-Side)

SmartArena AI runs time-based intervals that simulate real-world hardware telemetry changes in the browser:
1. **AI Match Telemetry**: Generates live goals, yellow cards, substitutions, and updates possession ratios on active matches.
2. **AI Crowd Prediction & Gates**: Shifts gate waiting times dynamically to test congestion levels and alerts.
3. **AI Security Dispatcher**: Randomly generates high-occupancy congestion spots and lists options for dispatcher redirects.
4. **AI Ticket Fraud System**: Detects duplications, maps QR verification statuses, and allows blocking suspicious tokens.
5. **AI Assistant chatbot**: Evaluates key queries (such as seating capacities, weather checks, schedules) and returns corresponding reports.

---

## 🛠️ Getting Started & Local Runs

### Installation
Clone the repository and run:
```bash
# Install dependencies
npm install

# Start local server
npm run dev
```

### Production Build
```bash
npm run build
```
