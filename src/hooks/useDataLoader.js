import { useState, useEffect } from 'react';
import { loadAllAirportData } from '../services/csvParser';

export const useDataLoader = () => {
  const [datasets, setDatasets] = useState({
    flights: [],
    gateEvents: [],
    baggage: [],
    passengers: [],
    maintenance: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        setLoading(true);
        const data = await loadAllAirportData();
        if (isMounted && data) {
          setDatasets({
            flights: data.flights || [],
            gateEvents: data.gateEvents || [],
            baggage: data.baggage || [],
            passengers: data.passengers || [],
            maintenance: data.maintenance || [],
          });
        }
      } catch (err) {
        if (isMounted) setError(err.message || 'Error loading CSV datasets');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { datasets, loading, error };
};