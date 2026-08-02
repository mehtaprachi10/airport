/**
 * Automated Operational Anomaly & Alert Engine
 */

export const detectSystemAnomalies = (datasets) => {
  if (!datasets) return [];

  const { flights = [], gateEvents = [], baggage = [], maintenance = [] } = datasets;
  const alerts = [];

  // 1. Gate Conflict Detection (Multiple flights assigned same gate concurrently)
  const gateOccupancy = {};
  gateEvents.forEach((event) => {
    const gateId = event.gate_id || event.gate;
    if (!gateId) return;

    if (!gateOccupancy[gateId]) gateOccupancy[gateId] = [];
    gateOccupancy[gateId].push(event);
  });

  Object.keys(gateOccupancy).forEach((gateId) => {
    if (gateOccupancy[gateId].length > 1) {
      alerts.push({
        id: `gate-conflict-${gateId}`,
        severity: 'CRITICAL',
        type: 'GATE_OVERLAP',
        title: `Gate Overlap at Gate ${gateId}`,
        message: `Multiple operational events detected for Gate ${gateId}. Risk of turnaround delay.`,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  });

  // 2. Flight Delay Alerts
  flights.forEach((flight) => {
    const status = String(flight.status || flight.flight_status).toLowerCase();
    const flightId = flight.flight_id || flight.flight_number || 'Unknown';

    if (status === 'delayed' || status === 'cancelled') {
      alerts.push({
        id: `flight-delay-${flightId}`,
        severity: status === 'cancelled' ? 'CRITICAL' : 'WARNING',
        type: 'FLIGHT_DISRUPT',
        title: `Flight ${flightId} ${status.toUpperCase()}`,
        message: `Flight ${flightId} is currently ${status}. Check passenger connections and gate reallocation.`,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  });

  // 3. Maintenance Service Holds
  maintenance.forEach((m, idx) => {
    const status = String(m.status || '').toLowerCase();
    if (status.includes('hold') || status.includes('in progress') || status.includes('critical')) {
      alerts.push({
        id: `maint-${idx}`,
        severity: 'WARNING',
        type: 'AIRCRAFT_HOLD',
        title: `Technical Hold on Aircraft #${m.aircraft_id || 'N/A'}`,
        message: `Issue logged: ${m.issue_type || 'Unscheduled Maintenance'}. Turnaround time affected.`,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  });

  // 4. Baggage Bottleneck Spike
  const delayedBags = baggage.filter((b) => {
    const st = String(b.status || '').toLowerCase();
    return st === 'delayed' || st === 'lost';
  });

  if (delayedBags.length > 5) {
    alerts.push({
      id: 'baggage-bottleneck',
      severity: 'WARNING',
      type: 'BAGGAGE_DELAY',
      title: 'Baggage Handling Bottleneck',
      message: `${delayedBags.length} baggage items flagged with handling exceptions across carousels.`,
      timestamp: new Date().toLocaleTimeString(),
    });
  }

  return alerts;
};