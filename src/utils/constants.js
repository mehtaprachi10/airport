/**
 * Airport Operations Control Center (AOCC) Constants
 */

// Simulation Clock Presets
export const SIMULATION_SPEEDS = [
  { label: '1x', multiplier: 1 },
  { label: '5x', multiplier: 5 },
  { label: '60x', multiplier: 60 },
];

export const INITIAL_SIMULATION_TIME = '2026-08-02T10:00:00';

// Status Color Mappings (Tailwind Classes)
export const STATUS_COLORS = {
  // Positive / Nominal Statuses
  ON_TIME: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
  BOARDED: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
  LOADED: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
  CLAIMED: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
  COMPLETED: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',

  // Warning / In-Progress Statuses
  BOARDING: 'bg-amber-950/80 text-amber-300 border-amber-800',
  DELAYED: 'bg-amber-950/80 text-amber-300 border-amber-800',
  IN_PROGRESS: 'bg-amber-950/80 text-amber-800 text-amber-300',
  SECURITY: 'bg-sky-950/80 text-sky-300 border-sky-800',

  // Critical / Incident Statuses
  CANCELLED: 'bg-rose-950/80 text-rose-300 border-rose-800',
  CRITICAL: 'bg-rose-950/80 text-rose-300 border-rose-800',
  CONFLICT: 'bg-rose-950/80 text-rose-300 border-rose-800',
  LOST: 'bg-rose-950/80 text-rose-300 border-rose-800',

  // Default Fallback
  DEFAULT: 'bg-slate-800 text-slate-300 border-slate-700',
};

// Incident Severity Levels
export const SEVERITY_LEVELS = {
  CRITICAL: {
    label: 'CRITICAL INCIDENT',
    badgeClass: 'bg-rose-950 text-rose-300 border-rose-800',
  },
  WARNING: {
    label: 'OPERATIONAL WARNING',
    badgeClass: 'bg-amber-950 text-amber-300 border-amber-800',
  },
  INFO: {
    label: 'SYSTEM NOTICE',
    badgeClass: 'bg-sky-950 text-sky-300 border-sky-800',
  },
};

// Terminal & Checkpoint Categories
export const TERMINALS = [
  { id: 'ALL', name: 'All Terminals' },
  { id: 'T1', name: 'Terminal 1 (Domestic)' },
  { id: 'T2', name: 'Terminal 2 (International)' },
];

export const SECURITY_CHECKPOINTS = [
  { id: 'CP_A', name: 'Checkpoint A (T1 North)', maxCapacity: 150 },
  { id: 'CP_B', name: 'Checkpoint B (T1 South)', maxCapacity: 120 },
  { id: 'CP_C', name: 'Checkpoint C (T2 Main)', maxCapacity: 200 },
];

// Operational Module Navigation Views
export const MODULE_VIEWS = {
  DASHBOARD: 'dashboard',
  FLIGHTS: 'flights',
  GATES: 'gates',
  BAGGAGE: 'baggage',
  PASSENGERS: 'passengers',
  MAINTENANCE: 'maintenance',
};