# 🛡️ TrafficGuard — Nagpur Traffic AI Command Center

## Tech Stack Documentation (JavaScript Edition)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                  CLIENT (Browser)                    │
│  React 18 (JSX) + JavaScript + Vite + TailwindCSS   │
│  Leaflet Maps · Recharts · Lucide Icons              │
├─────────────────────────────────────────────────────┤
│                  SERVER (Node.js)                     │
│  Express.js REST API (JS) + Vite Middleware          │
├─────────────────────────────────────────────────────┤
│               AI / ML LAYER                          │
│  Google Gemini 3.7 Flash (GenAI SDK)                 │
│  Custom Risk Scoring Engine (Local JS)               │
└─────────────────────────────────────────────────────┘
```

---

## 🎨 Frontend

| Technology | Version | Purpose |
|---|---|---|
| **React** | `^18.2.0` | UI component library (JSX / SPA) |
| **JavaScript (ES6+)** | Native | Core logic and UI components |
| **Vite** | `^5.2.0` | Lightning-fast dev server & HMR bundler |
| **TailwindCSS** | `^3.4.4` | Utility-first CSS framework for rapid UI |
| **PostCSS** | `^8.4.38` | CSS transformations pipeline |
| **Autoprefixer** | `^10.4.19` | Automatic vendor prefixing |

### UI Libraries

| Library | Version | Purpose |
|---|---|---|
| **Leaflet** | `^1.9.4` | Interactive traffic maps |
| **React-Leaflet** | `^4.2.1` | React bindings for Leaflet |
| **Recharts** | `^3.10.1` | Data visualization charts & analytics |
| **Lucide React** | `^0.344.0` | Modern icon set (Car, AlertOctagon, Zap, etc.) |
| **Canvas Confetti** | `^1.9.4` | Celebration/success animations |

### Typography (Google Fonts)

| Font | Usage |
|---|---|
| **Plus Jakarta Sans** | Primary UI font (400–800 weights) |
| **JetBrains Mono** | Code/data display monospace font |

---

## ⚙️ Backend

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | Runtime | Server-side JavaScript execution |
| **Express.js** | `^4.19.2` | REST API framework |
| **dotenv** | `^16.4.5` | Environment variable management |

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health check |
| `POST` | `/api/gemini/assistant` | AI assistant query (Gemini or local fallback) |

---

## 🤖 AI / Intelligence Layer

| Component | Technology | Description |
|---|---|---|
| **Cloud AI** | Google Gemini 3.7 Flash (`@google/genai`) | Natural language AI assistant for traffic command decisions |
| **Local Risk Engine** | Custom JavaScript algorithm (`aiRiskEngine.js`) | Weighted multi-factor risk scoring (congestion, accidents, violations, obstructions, pedestrian density, weather, events) |
| **Fallback Engine** | Rule-based pattern matching | Keyword-based response system when Gemini API is unavailable |

---

## 🧩 Project Module Structure

```
src/
├── App.jsx                          # Main application shell
├── main.jsx                         # React entry point
├── index.css                        # Global styles
├── types.js                         # Core JavaScript data definitions
│
├── components/
│   ├── Navbar.jsx                   # Top navigation bar
│   ├── Sidebar.jsx                  # Side navigation panel
│   ├── KPIHeader.jsx                # Key Performance Indicator cards
│   ├── Footer.jsx                   # App footer
│   ├── SimulateIncidentModal.jsx    # Incident simulation UI
│   ├── LocationDetailsModal.jsx     # Junction detail view
│   │
│   ├── AI/                          # AI-powered features
│   │   ├── AIDeploymentRecommendations.jsx
│   │   └── AIAssistantModal.jsx
│   │
│   ├── Analytics/                   # Risk analysis dashboards
│   │   └── RiskAnalysisView.jsx
│   │
│   ├── Auth/                        # Authentication
│   │   └── LoginPage.jsx
│   │
│   ├── CCTV/                        # CCTV monitoring
│   │   └── CCTVMonitorView.jsx
│   │
│   ├── Citizen/                     # Citizen report portal
│   │   └── CitizenReportPage.jsx
│   │
│   ├── Comparison/                  # AI vs Baseline comparison
│   │   └── BaselineComparison.jsx
│   │
│   ├── Deployment/                  # Officer deployment
│   │   └── DeploymentPlanner.jsx
│   │
│   ├── Incidents/                   # Incident management
│   │   ├── RecentIncidentsTable.jsx
│   │   └── IncidentsView.jsx
│   │
│   ├── Inspector/                   # Inspector notifications
│   │   └── InspectorNotificationBanner.jsx
│   │
│   ├── Map/                         # Live traffic map
│   │   └── TrafficMap.jsx
│   │
│   ├── Personnel/                   # Personnel management
│   │   └── PersonnelView.jsx
│   │
│   ├── Reports/                     # Report generation
│   │   └── ReportsView.jsx
│   │
│   └── Settings/                    # App settings
│       └── SettingsView.jsx
│
├── context/
│   └── AuthContext.jsx              # Authentication state management
│
├── data/
│   └── mockData.js                  # Mock data for 15 Nagpur junctions
│
├── types/
│   ├── authTypes.js                 # Auth data constants
│   └── citizenReportTypes.js        # Citizen report utilities
│
└── utils/
    └── aiRiskEngine.js              # AI risk scoring algorithm
```

---

## 🚀 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server (HMR) → `http://localhost:5173` |
| `npm run build` | Vite production JavaScript build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks for JS/JSX |

---

## 🔑 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Optional | Google Gemini API key. Falls back to local rule engine if not set. |

---

> **Built for Nagpur City Traffic Police Command Center**  
> *AI-powered traffic management & public safety platform*
