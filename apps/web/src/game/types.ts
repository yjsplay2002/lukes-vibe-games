import Decimal from 'decimal.js';

// Configure Decimal for large numbers
Decimal.set({ precision: 50, rounding: Decimal.ROUND_DOWN });

export interface GeneratorDefinition {
  id: string;
  name: string;
  description: string;
  emoji: string;
  baseProduction: Decimal;
  baseCost: Decimal;
  costScaling: number; // Cost multiplier per purchase (e.g., 1.15 = 15% increase)
  unlockCondition: (state: GameState) => boolean;
}

export interface UpgradeDefinition {
  id: string;
  name: string;
  description: string;
  emoji: string;
  cost: Decimal;
  effect: (state: GameState) => void;
  multiplier?: { generatorId: string; value: number };
  globalMultiplier?: number;
  unlockCondition: (state: GameState) => boolean;
}

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  emoji: string;
  condition: (state: GameState) => boolean;
  reward?: { type: 'multiplier' | 'currency'; value: number };
}

export interface GeneratorState {
  owned: Decimal;
  totalProduced: Decimal;
}

export interface GameState {
  // Resources
  money: Decimal;
  totalMoneyEarned: Decimal;
  
  // Generators
  generators: Record<string, GeneratorState>;
  generatorMultipliers: Record<string, Decimal>;
  
  // Upgrades
  purchasedUpgrades: Set<string>;
  
  // Prestige
  prestigePoints: Decimal;
  totalPrestigePoints: Decimal;
  prestigeCount: number;
  
  // Global multipliers
  globalMultiplier: Decimal;
  clickMultiplier: Decimal;
  
  // Achievements
  unlockedAchievements: Set<string>;
  
  // Stats
  totalClicks: number;
  totalPlayTime: number;
  lastUpdate: number;
  lastSave: number;
  
  // Settings
  settings: {
    notationsType: 'standard' | 'scientific' | 'engineering';
    autoSave: boolean;
    soundEnabled: boolean;
    theme: 'light' | 'dark' | 'system';
  };
}

export interface GameActions {
  // Core actions
  click: () => void;
  tick: (delta: number) => void;
  
  // Generator actions
  buyGenerator: (id: string, amount?: number) => boolean;
  getGeneratorCost: (id: string, amount?: number) => Decimal;
  getGeneratorProduction: (id: string) => Decimal;
  canAffordGenerator: (id: string, amount?: number) => boolean;
  
  // Upgrade actions
  buyUpgrade: (id: string) => boolean;
  canAffordUpgrade: (id: string) => boolean;
  
  // Prestige actions
  canPrestige: () => boolean;
  getPrestigeGain: () => Decimal;
  prestige: () => void;
  getPrestigeMultiplier: () => Decimal;
  
  // Save/Load
  save: () => void;
  load: () => void;
  reset: () => void;
  exportSave: () => string;
  importSave: (data: string) => boolean;
  
  // Offline progress
  calculateOfflineProgress: (offlineSeconds: number) => Decimal;
  
  // Utilities
  getTotalProduction: () => Decimal;
  formatNumber: (num: Decimal | number) => string;
  checkAchievements: () => Decimal;
}

export type GameStore = GameState & GameActions;
