export const quickPrompts = [
  'Summarize top 3 bottlenecks right now',
  'Suggest gate reallocation for delayed flights',
  'Which aircraft have critical maintenance holds?',
  'What is the highest risk operational issue?' 
];

export const generateAIOperationalAdvice = (prompt, datasets = {}, alerts = []) => {
  const lowerPrompt = String(prompt || '').toLowerCase();
  const { flights = [], baggage = [], maintenance = [] } = datasets;
  const delayedFlights = flights.filter((flight) => {
    const status = String(flight.status || flight.flight_status || '').toLowerCase();
    return status === 'delayed' || status === 'cancelled';
  });
  const conflictAlerts = alerts.filter((alert) => alert.type === 'GATE_OVERLAP');
  const baggageDelayCount = baggage.filter((bag) => {
    const status = String(bag.status || '').toLowerCase();
    return status === 'delayed' || status === 'lost';
  }).length;
  const maintenanceHolds = maintenance.filter((m) => {
    const status = String(m.status || '').toLowerCase();
    return status.includes('hold') || status.includes('critical') || status.includes('in progress');
  });

  if (!prompt || !prompt.trim()) {
    return `AI Ops: Please provide a query or click one of the quick prompts to generate a tactical advisory summary.`;
  }

  if (lowerPrompt.includes('top 3 bottlenecks')) {
    const items = [];
    if (conflictAlerts.length > 0) {
      items.push(`Gate overlaps detected at ${conflictAlerts.length} location(s). Prioritize reallocation before turnaround windows tighten.`);
    }
    if (baggageDelayCount > 0) {
      items.push(`${baggageDelayCount} baggage items are currently delayed, creating a downstream processing backlog.`);
    }
    if (delayedFlights.length > 0) {
      items.push(`${delayedFlights.length} flights are delayed or cancelled, increasing terminal congestion risk.`);
    }
    if (items.length === 0) {
      items.push(`No major bottlenecks visible in the current system snapshot. Maintain standard monitoring cadence.`);
    }

    return `AI Ops Tactical Summary:\n- ${items.slice(0, 3).join('\n- ')}`;
  }

  if (lowerPrompt.includes('gate reallocation')) {
    const candidate = delayedFlights.find((flight) => flight.gate_id || flight.gate);
    if (candidate) {
      return `AI Ops Advisory:\n- Flight ${candidate.flight_id || candidate.flight_number || 'UNKNOWN'} is delayed and assigned at ${candidate.gate_id || candidate.gate || 'Unassigned'}.\n- Recommend moving this flight to an available standby gate and alert ground handling for priority turn.`;
    }
    return `AI Ops Advisory:\n- No delayed flights with an assigned gate are available for immediate reallocation. Review incoming arrivals and maintain gate buffer.`;
  }

  if (lowerPrompt.includes('critical maintenance')) {
    if (maintenanceHolds.length === 0) {
      return `AI Ops Advisory:\n- No aircraft currently flagged with critical maintenance holds. Systems are stable in the technical bay.`;
    }
    return `AI Ops Advisory:\n- Aircraft with active holds:\n${maintenanceHolds
      .slice(0, 5)
      .map((m, idx) => `${idx + 1}. ${m.aircraft_id || m.aircraft || 'N/A'} - ${m.issue_type || 'Maintenance Issue'} (${m.status || 'Hold'})`)
      .join('\n')}`;
  }

  if (lowerPrompt.includes('highest risk') || lowerPrompt.includes('risk')) {
    if (conflictAlerts.length > 0) {
      return `AI Ops Risk Assessment:\n- Highest risk is gate overlap at ${conflictAlerts.length} location(s). This condition is currently rated CRITICAL and should be addressed immediately.`;
    }
    if (delayedFlights.length > 0) {
      return `AI Ops Risk Assessment:\n- Flight disruptions represent the top risk vector. Monitor passenger rekeying and connection recovery.`;
    }
    return `AI Ops Risk Assessment:\n- No critical risk vectors detected. Maintain situational awareness on baggage processing and refresh status every 10 minutes.`;
  }

  return `AI Ops Response:\n- Executing tactical scan for: "${prompt}"\n- ${conflictAlerts.length ? `We have ${conflictAlerts.length} gate conflict alert(s).` : 'Gate network appears stable.'}\n- ${delayedFlights.length ? `${delayedFlights.length} disrupted flight(s) remain under watch.` : 'No active flight delays requiring tactical reassignment.'}`;
};