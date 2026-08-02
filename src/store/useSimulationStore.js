import { create } from 'zustand';

export const useSimulationStore = create((set) => ({
  // Clock state
  currentTime: new Date('2026-08-02T10:00:00'),
  isPlaying: true,
  speedMultiplier: 1,

  // Selected operational entities
  selectedFlightId: null,
  activeModuleView: 'dashboard', // 'dashboard' | 'flights' | 'gates' | 'baggage'

  // Actions
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setSpeed: (speed) => set({ speedMultiplier: speed }),
  setSelectedFlightId: (id) => set({ selectedFlightId: id }),
  setActiveModuleView: (view) => set({ activeModuleView: view }),
  advanceTime: (seconds) =>
    set((state) => ({
      currentTime: new Date(state.currentTime.getTime() + seconds * 1000),
    })),
}));