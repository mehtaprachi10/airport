# ✈️ AOCC Command Center — Airport Operations Control Center

An enterprise-grade, real-time **Airport Operations Control Center (AOCC)** dashboard designed for high-throughput operational telemetry, automated gate conflict resolution, passenger queue balancing, and fleet maintenance management.

Engineered with a high-density, low-latency dark theme UI tailored for airport dispatchers, airside duty officers, and system administrators.

---

## 📸 Key Operational Views & Features

* **Flight Schedule Monitor**: Real-time filtering, search, and status tracking (On Time, Boarding, Delayed, Cancelled) across all scheduled inbound and outbound flights.
* **Interactive Terminal Gate Occupancy**: Visual tracking of active gates across Terminal 1 & 2 with immediate visual callouts for double-booking and turnaround overlap conflicts.
* **Baggage Handling Telemetry**: Real-time counters for processed, loaded, delayed, and exception baggage with severity highlights.
* **Security Checkpoint Wait-Times**: Dynamic queue load analytics across terminal security checkpoints (A, B, C) to predict and mitigate bottlenecking.
* **Fleet Maintenance Hold Tracker**: Active inspection tracking, maintenance log status, and ground-hold alerts indexed by aircraft tail numbers.
* **Relational Drilldown Engine**: Click any flight in the schedule to instantly open a multi-tab side drawer cross-referencing passenger logs, baggage status, assigned staff shifts, and maintenance histories.
* **Shift Handover & PDF Report Generator**: Export live operational snapshots, system metrics, and incident logs for duty shift changes with a single click.

---

## 📂 Complete Project Directory Structure

```text
airport-control-center/
├── public/
│   └── data/                       # Operational CSV Datasets
│       ├── flights.csv
│       ├── gate_events.csv
│       ├── baggage.csv
│       ├── passengers.csv
│       ├── maintenance_logs.csv
│       ├── staff_shifts.csv
│       ├── security_screening.csv
│       ├── retail_transactions.csv
│       └── data_dictionary.md
├── src/
│   ├── assets/                     # Static styles & imagery
│   ├── components/                 # UI Modular Widgets
│   │   ├── baggage/
│   │   │   └── BaggageStatusGrid.jsx
│   │   ├── common/
│   │   │   └── Badge.jsx
│   │   ├── flights/
│   │   │   ├── FlightDetailDrawer.jsx
│   │   │   └── FlightTable.jsx
│   │   ├── gates/
│   │   │   └── GateGanttChart.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── MainLayout.jsx
│   │   ├── maintenance/
│   │   │   └── MaintenanceList.jsx
│   │   └── passengers/
│   │       └── SecurityWaitTimes.jsx
│   ├── services/                   # Data Parsers & Analytic Engines
│   │   ├── anomalyDetector.js
│   │   ├── csvParser.js
│   │   ├── dataTransformers.js
│   │   └── reportGenerator.js
│   ├── store/                      # Zustand Global State
│   │   ├── useDataStore.js
│   │   └── useSimulationStore.js
│   ├── App.jsx                     # Root Dashboard Layout Component
│   ├── index.css                   # Tailwind Directives & Custom Scrollbars
│   └── main.jsx                    # Application Entry Point
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md


                             [ flights.csv ]
                                     │
      ┌──────────────────┬───────────┴───────────┬──────────────────┐
      ▼                  ▼                       ▼                  ▼
[ gate_events.csv ] [ baggage.csv ]     [ passengers.csv ]  [ maintenance_logs.csv ]
      │                                          │                  │
      └──────────────────┬───────────────────────┘                  │
                         ▼                                          ▼
             [ security_screening.csv ]                  [ staff_shifts.csv ]
