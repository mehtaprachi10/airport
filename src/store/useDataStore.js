import { create } from 'zustand';

export const useDataStore = create((set) => ({
  datasets: {
    flights: [],
    gateEvents: [],
    baggage: [],
    passengers: [],
    maintenance: [],
    staffShifts: [],
    securityScreening: [],
    retailTransactions: [],
  },
  isLoaded: false,

  setDatasets: (data) =>
    set({
      datasets: {
        flights: data.flights || [],
        gateEvents: data.gateEvents || [],
        baggage: data.baggage || [],
        passengers: data.passengers || [],
        maintenance: data.maintenance || [],
        staffShifts: data.staffShifts || [],
        securityScreening: data.securityScreening || [],
        retailTransactions: data.retailTransactions || [],
      },
      isLoaded: true,
    }),
}));