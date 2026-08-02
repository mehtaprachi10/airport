import { useEffect } from 'react';
import { useSimulationStore } from '../store/useSimulationStore';

export const useSimulationClock = () => {
  const { currentTime, isPlaying, speedMultiplier, advanceTime, togglePlay, setSpeed } =
    useSimulationStore();

  useEffect(() => {
    let interval = null;

    if (isPlaying) {
      // Tick every 1 second, advancing simulation time by speedMultiplier seconds
      interval = setInterval(() => {
        advanceTime(1 * speedMultiplier);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, speedMultiplier, advanceTime]);

  return {
    currentTime,
    isPlaying,
    speedMultiplier,
    togglePlay,
    setSpeed,
  };
};