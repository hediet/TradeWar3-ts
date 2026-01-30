import { create } from 'zustand';
import type { HexCoord } from '@/types/game';

type Screen = 'menu' | 'lobby' | 'game';

interface BattleParticle {
  id: string;
  coords: HexCoord;
  startTime: number;
}

interface UIStore {
  screen: Screen;
  setScreen: (screen: Screen) => void;
  hoveredHex: HexCoord | null;
  setHoveredHex: (hex: HexCoord | null) => void;
  lastClickedHex: HexCoord | null;
  setLastClickedHex: (hex: HexCoord | null) => void;
  battleParticles: BattleParticle[];
  addBattleParticle: (coords: HexCoord) => void;
  removeBattleParticle: (id: string) => void;
  playerName: string;
  setPlayerName: (name: string) => void;
  isHost: boolean;
  setIsHost: (isHost: boolean) => void;
  pingLatency: number | null;
  setPingLatency: (latency: number | null) => void;
  musicVolume: number;
  setMusicVolume: (volume: number) => void;
  sfxVolume: number;
  setSfxVolume: (volume: number) => void;
}

let particleId = 0;

// Load commander name from localStorage
function loadPlayerName(): string {
  try {
    return localStorage.getItem('tradewar-commander-name') || '';
  } catch {
    return '';
  }
}

// Save commander name to localStorage
function savePlayerName(name: string): void {
  try {
    localStorage.setItem('tradewar-commander-name', name);
  } catch {
    // Ignore localStorage errors
  }
}

// Load volume setting from localStorage
function loadVolume(key: string, defaultValue: number): number {
  try {
    const stored = localStorage.getItem(`tradewar-${key}`);
    if (stored !== null) {
      const value = parseFloat(stored);
      if (!isNaN(value) && value >= 0 && value <= 1) {
        return value;
      }
    }
  } catch {
    // Ignore localStorage errors
  }
  return defaultValue;
}

// Save volume setting to localStorage
function saveVolume(key: string, value: number): void {
  try {
    localStorage.setItem(`tradewar-${key}`, value.toString());
  } catch {
    // Ignore localStorage errors
  }
}

export const useUIStore = create<UIStore>((set) => ({
  screen: 'menu',
  setScreen: (screen) => set({ screen }),

  hoveredHex: null,
  setHoveredHex: (hex) => set({ hoveredHex: hex }),

  lastClickedHex: null,
  setLastClickedHex: (hex) => set({ lastClickedHex: hex }),

  battleParticles: [],
  addBattleParticle: (coords) => {
    const id = `particle-${particleId++}`;
    set((s) => ({
      battleParticles: [...s.battleParticles, { id, coords, startTime: Date.now() }],
    }));
    setTimeout(() => {
      set((s) => ({
        battleParticles: s.battleParticles.filter((p) => p.id !== id),
      }));
    }, 1000);
  },

  playerName: loadPlayerName(),
  setPlayerName: (name) => {
    savePlayerName(name);
    set({ playerName: name });
  },

  isHost: false,
  setIsHost: (isHost) => set({ isHost }),

  pingLatency: null,
  setPingLatency: (latency) => set({ pingLatency: latency }),

  removeBattleParticle: (id) =>
    set((s) => ({
      battleParticles: s.battleParticles.filter((p) => p.id !== id),
    })),

  musicVolume: loadVolume('music-volume', 0.7),
  setMusicVolume: (volume) => {
    saveVolume('music-volume', volume);
    set({ musicVolume: volume });
  },

  sfxVolume: loadVolume('sfx-volume', 0.7),
  setSfxVolume: (volume) => {
    saveVolume('sfx-volume', volume);
    set({ sfxVolume: volume });
  },
}));
