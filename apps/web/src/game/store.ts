'use client';

import { create } from 'zustand';
import Decimal from 'decimal.js';
import { GameStore, GameState } from './types';
import { generators, upgrades, achievements, getGeneratorById, getUpgradeById } from './data';

const SAVE_KEY = 'code_empire_save';
const PRESTIGE_THRESHOLD = new Decimal(1000000);
const PRESTIGE_SCALING = 0.5;

const createInitialState = (): GameState => ({
  money: new Decimal(0),
  totalMoneyEarned: new Decimal(0),
  generators: {},
  generatorMultipliers: {},
  purchasedUpgrades: new Set(),
  prestigePoints: new Decimal(0),
  totalPrestigePoints: new Decimal(0),
  prestigeCount: 0,
  globalMultiplier: new Decimal(1),
  clickMultiplier: new Decimal(1),
  unlockedAchievements: new Set(),
  totalClicks: 0,
  totalPlayTime: 0,
  lastUpdate: Date.now(),
  lastSave: Date.now(),
  settings: {
    notationsType: 'standard',
    autoSave: true,
    soundEnabled: true,
    theme: 'dark',
  },
});

const formatNumber = (num: Decimal | number): string => {
  const d = num instanceof Decimal ? num : new Decimal(num);
  
  if (d.lt(1000)) {
    return d.toFixed(2);
  }
  if (d.lt(1000000)) {
    return d.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  if (d.lt(1e15)) {
    const suffixes = ['', 'K', 'M', 'B', 'T'];
    const tier = Math.floor(Decimal.log10(d).toNumber() / 3);
    const suffix = suffixes[tier];
    const scale = new Decimal(10).pow(tier * 3);
    return d.div(scale).toFixed(2) + suffix;
  }
  return d.toExponential(2);
};

const serializeState = (state: GameState): string => {
  return JSON.stringify({
    money: state.money.toString(),
    totalMoneyEarned: state.totalMoneyEarned.toString(),
    generators: Object.fromEntries(
      Object.entries(state.generators).map(([k, v]) => [
        k,
        { owned: v.owned.toString(), totalProduced: v.totalProduced.toString() }
      ])
    ),
    generatorMultipliers: Object.fromEntries(
      Object.entries(state.generatorMultipliers).map(([k, v]) => [k, v.toString()])
    ),
    purchasedUpgrades: Array.from(state.purchasedUpgrades),
    prestigePoints: state.prestigePoints.toString(),
    totalPrestigePoints: state.totalPrestigePoints.toString(),
    prestigeCount: state.prestigeCount,
    globalMultiplier: state.globalMultiplier.toString(),
    clickMultiplier: state.clickMultiplier.toString(),
    unlockedAchievements: Array.from(state.unlockedAchievements),
    totalClicks: state.totalClicks,
    totalPlayTime: state.totalPlayTime,
    lastUpdate: state.lastUpdate,
    lastSave: Date.now(),
    settings: state.settings,
  });
};

interface SavedGeneratorState {
  owned: string;
  totalProduced: string;
}

const deserializeState = (data: string): Partial<GameState> | null => {
  try {
    const parsed = JSON.parse(data);
    const generatorEntries = Object.entries(parsed.generators || {}) as [string, SavedGeneratorState][];
    const multiplierEntries = Object.entries(parsed.generatorMultipliers || {}) as [string, string][];
    
    return {
      money: new Decimal(parsed.money),
      totalMoneyEarned: new Decimal(parsed.totalMoneyEarned),
      generators: Object.fromEntries(
        generatorEntries.map(([k, v]) => [
          k,
          { owned: new Decimal(v.owned), totalProduced: new Decimal(v.totalProduced) }
        ])
      ),
      generatorMultipliers: Object.fromEntries(
        multiplierEntries.map(([k, v]) => [k, new Decimal(v)])
      ),
      purchasedUpgrades: new Set(parsed.purchasedUpgrades || []),
      prestigePoints: new Decimal(parsed.prestigePoints || 0),
      totalPrestigePoints: new Decimal(parsed.totalPrestigePoints || 0),
      prestigeCount: parsed.prestigeCount || 0,
      globalMultiplier: new Decimal(parsed.globalMultiplier || 1),
      clickMultiplier: new Decimal(parsed.clickMultiplier || 1),
      unlockedAchievements: new Set(parsed.unlockedAchievements || []),
      totalClicks: parsed.totalClicks || 0,
      totalPlayTime: parsed.totalPlayTime || 0,
      lastUpdate: parsed.lastUpdate || Date.now(),
      lastSave: parsed.lastSave || Date.now(),
      settings: parsed.settings || createInitialState().settings,
    };
  } catch {
    return null;
  }
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...createInitialState(),

  click: () => {
    set((state) => {
      const clickValue = state.clickMultiplier.mul(state.globalMultiplier).mul(state.getPrestigeMultiplier());
      const newMoney = state.money.add(clickValue);
      const newTotal = state.totalMoneyEarned.add(clickValue);
      return {
        money: newMoney,
        totalMoneyEarned: newTotal,
        totalClicks: state.totalClicks + 1,
      };
    });
    get().checkAchievements();
  },

  tick: (delta: number) => {
    set((state) => {
      let production = new Decimal(0);
      const newGenerators = { ...state.generators };

      for (const gen of generators) {
        const genState = state.generators[gen.id];
        if (!genState || genState.owned.lte(0)) continue;

        const genMultiplier = state.generatorMultipliers[gen.id] || new Decimal(1);
        const genProduction = gen.baseProduction
          .mul(genState.owned)
          .mul(genMultiplier)
          .mul(state.globalMultiplier)
          .mul(state.getPrestigeMultiplier())
          .mul(delta);

        production = production.add(genProduction);
        newGenerators[gen.id] = {
          ...genState,
          totalProduced: genState.totalProduced.add(genProduction),
        };
      }

      return {
        money: state.money.add(production),
        totalMoneyEarned: state.totalMoneyEarned.add(production),
        generators: newGenerators,
        totalPlayTime: state.totalPlayTime + delta,
        lastUpdate: Date.now(),
      };
    });
    get().checkAchievements();
  },

  buyGenerator: (id: string, amount = 1) => {
    const state = get();
    const gen = getGeneratorById(id);
    if (!gen) return false;

    const cost = state.getGeneratorCost(id, amount);
    if (state.money.lt(cost)) return false;

    set((s) => {
      const current = s.generators[id] || { owned: new Decimal(0), totalProduced: new Decimal(0) };
      return {
        money: s.money.sub(cost),
        generators: {
          ...s.generators,
          [id]: {
            ...current,
            owned: current.owned.add(amount),
          },
        },
      };
    });
    get().checkAchievements();
    return true;
  },

  getGeneratorCost: (id: string, amount = 1) => {
    const state = get();
    const gen = getGeneratorById(id);
    if (!gen) return new Decimal(Infinity);

    const owned = state.generators[id]?.owned || new Decimal(0);
    let totalCost = new Decimal(0);

    for (let i = 0; i < amount; i++) {
      const cost = gen.baseCost.mul(new Decimal(gen.costScaling).pow(owned.add(i)));
      totalCost = totalCost.add(cost);
    }

    return totalCost.ceil();
  },

  getGeneratorProduction: (id: string) => {
    const state = get();
    const gen = getGeneratorById(id);
    if (!gen) return new Decimal(0);

    const genState = state.generators[id];
    if (!genState || genState.owned.lte(0)) return new Decimal(0);

    const genMultiplier = state.generatorMultipliers[id] || new Decimal(1);
    return gen.baseProduction
      .mul(genState.owned)
      .mul(genMultiplier)
      .mul(state.globalMultiplier)
      .mul(state.getPrestigeMultiplier());
  },

  canAffordGenerator: (id: string, amount = 1) => {
    const state = get();
    const cost = state.getGeneratorCost(id, amount);
    return state.money.gte(cost);
  },

  buyUpgrade: (id: string) => {
    const state = get();
    const upgrade = getUpgradeById(id);
    if (!upgrade) return false;
    if (state.purchasedUpgrades.has(id)) return false;
    if (state.money.lt(upgrade.cost)) return false;

    set((s) => {
      const newMultipliers = { ...s.generatorMultipliers };
      let newGlobalMultiplier = s.globalMultiplier;

      if (upgrade.multiplier) {
        const current = newMultipliers[upgrade.multiplier.generatorId] || new Decimal(1);
        newMultipliers[upgrade.multiplier.generatorId] = current.mul(upgrade.multiplier.value);
      }

      if (upgrade.globalMultiplier) {
        newGlobalMultiplier = newGlobalMultiplier.mul(upgrade.globalMultiplier);
      }

      const newPurchased = new Set(s.purchasedUpgrades);
      newPurchased.add(id);

      return {
        money: s.money.sub(upgrade.cost),
        purchasedUpgrades: newPurchased,
        generatorMultipliers: newMultipliers,
        globalMultiplier: newGlobalMultiplier,
      };
    });

    if (upgrade.effect) {
      upgrade.effect(get());
    }

    return true;
  },

  canAffordUpgrade: (id: string) => {
    const state = get();
    const upgrade = getUpgradeById(id);
    if (!upgrade) return false;
    if (state.purchasedUpgrades.has(id)) return false;
    return state.money.gte(upgrade.cost);
  },

  canPrestige: () => {
    const state = get();
    return state.totalMoneyEarned.gte(PRESTIGE_THRESHOLD);
  },

  getPrestigeGain: () => {
    const state = get();
    if (state.totalMoneyEarned.lt(PRESTIGE_THRESHOLD)) return new Decimal(0);
    return state.totalMoneyEarned.div(PRESTIGE_THRESHOLD).pow(PRESTIGE_SCALING).floor();
  },

  prestige: () => {
    const state = get();
    if (!state.canPrestige()) return;

    const gain = state.getPrestigeGain();
    
    set((s) => ({
      money: new Decimal(0),
      totalMoneyEarned: new Decimal(0),
      generators: {},
      generatorMultipliers: {},
      purchasedUpgrades: new Set(),
      globalMultiplier: new Decimal(1),
      clickMultiplier: new Decimal(1),
      prestigePoints: s.prestigePoints.add(gain),
      totalPrestigePoints: s.totalPrestigePoints.add(gain),
      prestigeCount: s.prestigeCount + 1,
    }));
  },

  getPrestigeMultiplier: () => {
    const state = get();
    return state.prestigePoints.add(1).pow(0.5);
  },

  checkAchievements: () => {
    const state = get();
    let achievementMultiplier = new Decimal(1);
    const newAchievements = new Set(state.unlockedAchievements);
    let changed = false;

    for (const achievement of achievements) {
      if (!state.unlockedAchievements.has(achievement.id) && achievement.condition(state)) {
        newAchievements.add(achievement.id);
        changed = true;
      }
      if (newAchievements.has(achievement.id) && achievement.reward?.type === 'multiplier') {
        achievementMultiplier = achievementMultiplier.mul(achievement.reward.value);
      }
    }

    if (changed) {
      set({ unlockedAchievements: newAchievements });
    }

    return achievementMultiplier;
  },

  save: () => {
    const state = get();
    const data = serializeState(state);
    if (typeof window !== 'undefined') {
      localStorage.setItem(SAVE_KEY, data);
      set({ lastSave: Date.now() });
    }
  },

  load: () => {
    if (typeof window === 'undefined') return;
    const data = localStorage.getItem(SAVE_KEY);
    if (!data) return;

    const loaded = deserializeState(data);
    if (loaded) {
      const offlineTime = (Date.now() - (loaded.lastUpdate || Date.now())) / 1000;
      set({ ...loaded, lastUpdate: Date.now() });
      
      if (offlineTime > 10) {
        const earnings = get().calculateOfflineProgress(offlineTime);
        if (earnings.gt(0)) {
          set((s) => ({
            money: s.money.add(earnings),
            totalMoneyEarned: s.totalMoneyEarned.add(earnings),
          }));
        }
      }
    }
  },

  reset: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(SAVE_KEY);
    }
    set(createInitialState());
  },

  exportSave: () => {
    return btoa(serializeState(get()));
  },

  importSave: (data: string) => {
    try {
      const decoded = atob(data);
      const loaded = deserializeState(decoded);
      if (loaded) {
        set({ ...loaded, lastUpdate: Date.now() });
        return true;
      }
    } catch {
      return false;
    }
    return false;
  },

  calculateOfflineProgress: (offlineSeconds: number) => {
    const state = get();
    const cappedSeconds = Math.min(offlineSeconds, 8 * 60 * 60);
    
    let totalProduction = new Decimal(0);
    for (const gen of generators) {
      totalProduction = totalProduction.add(state.getGeneratorProduction(gen.id));
    }

    return totalProduction.mul(cappedSeconds).mul(0.5);
  },

  getTotalProduction: () => {
    const state = get();
    let total = new Decimal(0);
    for (const gen of generators) {
      total = total.add(state.getGeneratorProduction(gen.id));
    }
    return total;
  },

  formatNumber,
}));
