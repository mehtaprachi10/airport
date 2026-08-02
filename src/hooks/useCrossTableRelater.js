import { useMemo } from 'react';
import { getFlightRelationalDetails } from '../services/dataTransformers';

export const useCrossTableRelater = (selectedFlightId, datasets) => {
  const relationalData = useMemo(() => {
    if (!selectedFlightId || !datasets) return null;
    return getFlightRelationalDetails(selectedFlightId, datasets);
  }, [selectedFlightId, datasets]);

  return relationalData;
};