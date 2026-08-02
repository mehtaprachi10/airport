import { useMemo } from 'react';

const createContext = () => {
  if (typeof window === 'undefined') return null;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  return new AudioContext();
};

export const useSoundEffects = (enabled = true) => {
  const audioContext = useMemo(() => createContext(), []);

  const playTone = (frequency, duration = 120, type = 'sine') => {
    if (!enabled || !audioContext) return;
    if (audioContext.state === 'suspended') {
      audioContext.resume().catch(() => null);
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0.05, audioContext.currentTime);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration / 1000);
  };

  return {
    playChime: () => playTone(880, 100, 'triangle'),
    playAlert: () => playTone(220, 260, 'sine'),
    playToggle: () => playTone(660, 90, 'square'),
  };
};