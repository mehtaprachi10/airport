/**
 * Relational Data Transformer
 * Merges CSV datasets by flight_id, aircraft_id, and gate_id
 */

// Utility to match values safely regardless of type (string/number)
const match = (val1, val2) => {
  if (val1 === undefined || val1 === null || val2 === undefined || val2 === null) return false;
  return String(val1).trim().toLowerCase() === String(val2).trim().toLowerCase();
};

/**
 * Merges relational data for a specific selected flight
 */
export const getFlightRelationalDetails = (flightId, datasets) => {
  if (!flightId || !datasets) return null;

  const { flights = [], gateEvents = [], baggage = [], passengers = [], maintenance = [] } = datasets;

  // 1. Primary Flight Record
  const flight = flights.find((f) => 
    match(f.flight_id, flightId) || match(f.flight_number, flightId) || match(f.id, flightId)
  ) || null;

  const targetAircraftId = flight?.aircraft_id || flight?.aircraft;
  const targetGateId = flight?.gate_id || flight?.gate;

  // 2. Gate Activity History
  const flightGateEvents = gateEvents.filter((g) => 
    match(g.flight_id, flightId) || (targetGateId && match(g.gate_id, targetGateId))
  );

  // 3. Baggage Records
  const flightBaggage = baggage.filter((b) => match(b.flight_id, flightId));
  const loadedBags = flightBaggage.filter((b) => {
    const status = String(b.status || b.baggage_status).toLowerCase();
    return status === 'loaded' || status === 'claimed' || status === 'onboard';
  });
  const delayedBags = flightBaggage.filter((b) => {
    const status = String(b.status || b.baggage_status).toLowerCase();
    return status === 'delayed' || status === 'lost' || status === 'exception';
  });

  // 4. Passenger Manifest
  const flightPassengers = passengers.filter((p) => match(p.flight_id, flightId));
  const boardedPassengers = flightPassengers.filter((p) => {
    const status = String(p.status || p.passenger_status).toLowerCase();
    return status === 'boarded' || status === 'checked-in';
  });

  // 5. Aircraft Maintenance History
  const aircraftMaintenance = maintenance.filter((m) => 
    match(m.flight_id, flightId) || 
    (targetAircraftId && match(m.aircraft_id, targetAircraftId))
  );

  return {
    flight,
    gateHistory: flightGateEvents,
    baggage: {
      total: flightBaggage.length,
      loaded: loadedBags.length,
      delayed: delayedBags.length,
      items: flightBaggage,
    },
    passengers: {
      total: flightPassengers.length,
      boarded: boardedPassengers.length,
      items: flightPassengers,
    },
    maintenance: aircraftMaintenance,
  };
};