import React from 'react';
import { MetricCard } from '../common/MetricCard';
import { Plane, Luggage, DoorClosed, ShieldCheck } from 'lucide-react';

export const SystemSummaryCards = ({ datasets }) => {
  const flights = datasets?.flights || [];
  const baggage = datasets?.baggage || [];
  const gateEvents = datasets?.gateEvents || [];
  const passengers = datasets?.passengers || [];

  const delayedFlights = flights.filter(
    (f) => String(f.status || f.flight_status).toLowerCase() === 'delayed'
  ).length;

  const delayedBags = baggage.filter(
    (b) => String(b.status || b.baggage_status).toLowerCase() === 'delayed'
  ).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <MetricCard
        title="Active Flights"
        value={flights.length}
        subtext={`${delayedFlights} Delayed Records`}
        icon={Plane}
        variant={delayedFlights > 0 ? 'warning' : 'primary'}
      />
      <MetricCard
        title="Gate Events"
        value={gateEvents.length}
        subtext="Live Allocations"
        icon={DoorClosed}
        variant="default"
      />
      <MetricCard
        title="Luggage Processed"
        value={baggage.length}
        subtext={`${delayedBags} Handling Exceptions`}
        icon={Luggage}
        variant={delayedBags > 0 ? 'danger' : 'success'}
      />
      <MetricCard
        title="Passengers Tracked"
        value={passengers.length}
        subtext="Security Checkpoints Active"
        icon={ShieldCheck}
        variant="success"
      />
    </div>
  );
};