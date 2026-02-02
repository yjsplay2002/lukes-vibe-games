import Decimal from 'decimal.js';
import { GeneratorDefinition, UpgradeDefinition, AchievementDefinition, GameState } from './types';

// ============================================
// GENERATORS - Tech company themed
// ============================================
export const generators: GeneratorDefinition[] = [
  {
    id: 'intern',
    name: 'Intern',
    description: 'A hardworking intern writing code for coffee',
    emoji: '👨‍💻',
    baseProduction: new Decimal(1),
    baseCost: new Decimal(10),
    costScaling: 1.15,
    unlockCondition: () => true,
  },
  {
    id: 'junior_dev',
    name: 'Junior Developer',
    description: 'Fresh out of bootcamp, eager to learn',
    emoji: '💻',
    baseProduction: new Decimal(5),
    baseCost: new Decimal(100),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(50),
  },
  {
    id: 'senior_dev',
    name: 'Senior Developer',
    description: '10x developer who actually knows what they are doing',
    emoji: '🧑‍💻',
    baseProduction: new Decimal(25),
    baseCost: new Decimal(1000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(500),
  },
  {
    id: 'tech_lead',
    name: 'Tech Lead',
    description: 'Leads the team and reviews all the PRs',
    emoji: '👨‍🏫',
    baseProduction: new Decimal(100),
    baseCost: new Decimal(10000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(5000),
  },
  {
    id: 'server_rack',
    name: 'Server Rack',
    description: 'Automated infrastructure that never sleeps',
    emoji: '🖥️',
    baseProduction: new Decimal(500),
    baseCost: new Decimal(100000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(50000),
  },
  {
    id: 'ai_assistant',
    name: 'AI Assistant',
    description: 'Claude-powered coding assistant',
    emoji: '🤖',
    baseProduction: new Decimal(2500),
    baseCost: new Decimal(1000000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(500000),
  },
  {
    id: 'startup',
    name: 'Acquired Startup',
    description: 'A whole team of developers working for you',
    emoji: '🏢',
    baseProduction: new Decimal(12500),
    baseCost: new Decimal(10000000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(5000000),
  },
  {
    id: 'data_center',
    name: 'Data Center',
    description: 'Massive computing power at your fingertips',
    emoji: '🏭',
    baseProduction: new Decimal(65000),
    baseCost: new Decimal(100000000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(50000000),
  },
  {
    id: 'tech_campus',
    name: 'Tech Campus',
    description: 'A full campus with thousands of engineers',
    emoji: '🏛️',
    baseProduction: new Decimal(350000),
    baseCost: new Decimal(1000000000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(500000000),
  },
  {
    id: 'global_network',
    name: 'Global Network',
    description: 'Offices in every major city worldwide',
    emoji: '🌐',
    baseProduction: new Decimal(2000000),
    baseCost: new Decimal(10000000000),
    costScaling: 1.15,
    unlockCondition: (state) => state.totalMoneyEarned.gte(5000000000),
  },
];

// ============================================
// UPGRADES
// ============================================
export const upgrades: UpgradeDefinition[] = [
  // Intern upgrades
  {
    id: 'coffee_machine',
    name: 'Coffee Machine',
    description: 'Interns work 2x faster with unlimited coffee',
    emoji: '☕',
    cost: new Decimal(100),
    effect: () => {},
    multiplier: { generatorId: 'intern', value: 2 },
    unlockCondition: (state) => state.generators['intern']?.owned.gte(5) ?? false,
  },
  {
    id: 'standing_desks',
    name: 'Standing Desks',
    description: 'Interns are 2x more productive standing up',
    emoji: '🪑',
    cost: new Decimal(500),
    effect: () => {},
    multiplier: { generatorId: 'intern', value: 2 },
    unlockCondition: (state) => state.generators['intern']?.owned.gte(15) ?? false,
  },
  
  // Junior dev upgrades
  {
    id: 'code_review',
    name: 'Code Review Process',
    description: 'Junior devs learn faster with proper reviews',
    emoji: '📝',
    cost: new Decimal(1000),
    effect: () => {},
    multiplier: { generatorId: 'junior_dev', value: 2 },
    unlockCondition: (state) => state.generators['junior_dev']?.owned.gte(5) ?? false,
  },
  {
    id: 'pair_programming',
    name: 'Pair Programming',
    description: 'Two heads are better than one',
    emoji: '👥',
    cost: new Decimal(5000),
    effect: () => {},
    multiplier: { generatorId: 'junior_dev', value: 2 },
    unlockCondition: (state) => state.generators['junior_dev']?.owned.gte(15) ?? false,
  },
  
  // Senior dev upgrades
  {
    id: 'mechanical_keyboards',
    name: 'Mechanical Keyboards',
    description: 'Seniors type 2x faster with clicky keyboards',
    emoji: '⌨️',
    cost: new Decimal(10000),
    effect: () => {},
    multiplier: { generatorId: 'senior_dev', value: 2 },
    unlockCondition: (state) => state.generators['senior_dev']?.owned.gte(5) ?? false,
  },
  {
    id: 'quiet_room',
    name: 'Quiet Focus Room',
    description: 'Seniors enter the flow state more easily',
    emoji: '🤫',
    cost: new Decimal(50000),
    effect: () => {},
    multiplier: { generatorId: 'senior_dev', value: 2 },
    unlockCondition: (state) => state.generators['senior_dev']?.owned.gte(15) ?? false,
  },
  
  // Tech lead upgrades
  {
    id: 'agile_training',
    name: 'Agile Training',
    description: 'Tech leads manage teams more efficiently',
    emoji: '📊',
    cost: new Decimal(100000),
    effect: () => {},
    multiplier: { generatorId: 'tech_lead', value: 2 },
    unlockCondition: (state) => state.generators['tech_lead']?.owned.gte(5) ?? false,
  },
  
  // Server upgrades
  {
    id: 'auto_scaling',
    name: 'Auto-Scaling',
    description: 'Servers automatically scale with demand',
    emoji: '📈',
    cost: new Decimal(1000000),
    effect: () => {},
    multiplier: { generatorId: 'server_rack', value: 2 },
    unlockCondition: (state) => state.generators['server_rack']?.owned.gte(5) ?? false,
  },
  
  // AI upgrades
  {
    id: 'fine_tuning',
    name: 'Fine-Tuned Models',
    description: 'AI assistants become 2x more helpful',
    emoji: '🧠',
    cost: new Decimal(10000000),
    effect: () => {},
    multiplier: { generatorId: 'ai_assistant', value: 2 },
    unlockCondition: (state) => state.generators['ai_assistant']?.owned.gte(5) ?? false,
  },
  
  // Global upgrades
  {
    id: 'remote_work',
    name: 'Remote Work Policy',
    description: 'All production increased by 50%',
    emoji: '🏠',
    cost: new Decimal(50000),
    effect: () => {},
    globalMultiplier: 1.5,
    unlockCondition: (state) => state.totalMoneyEarned.gte(25000),
  },
  {
    id: 'free_lunch',
    name: 'Free Lunch Program',
    description: 'All production increased by 50%',
    emoji: '🍕',
    cost: new Decimal(500000),
    effect: () => {},
    globalMultiplier: 1.5,
    unlockCondition: (state) => state.totalMoneyEarned.gte(250000),
  },
  {
    id: 'equity_program',
    name: 'Equity Program',
    description: 'All production doubled',
    emoji: '💰',
    cost: new Decimal(5000000),
    effect: () => {},
    globalMultiplier: 2,
    unlockCondition: (state) => state.totalMoneyEarned.gte(2500000),
  },
  
  // Click upgrades
  {
    id: 'better_mouse',
    name: 'Gaming Mouse',
    description: 'Click power increased by 2x',
    emoji: '🖱️',
    cost: new Decimal(200),
    effect: (state) => { state.clickMultiplier = state.clickMultiplier.mul(2); },
    unlockCondition: (state) => state.totalClicks >= 50,
  },
  {
    id: 'macro_keyboard',
    name: 'Macro Keyboard',
    description: 'Click power increased by 5x',
    emoji: '⌨️',
    cost: new Decimal(10000),
    effect: (state) => { state.clickMultiplier = state.clickMultiplier.mul(5); },
    unlockCondition: (state) => state.totalClicks >= 500,
  },
];

// ============================================
// ACHIEVEMENTS
// ============================================
export const achievements: AchievementDefinition[] = [
  {
    id: 'first_click',
    name: 'Hello World',
    description: 'Click for the first time',
    emoji: '👋',
    condition: (state) => state.totalClicks >= 1,
    reward: { type: 'multiplier', value: 1.1 },
  },
  {
    id: 'hundred_clicks',
    name: 'Carpal Tunnel',
    description: 'Click 100 times',
    emoji: '🖱️',
    condition: (state) => state.totalClicks >= 100,
    reward: { type: 'multiplier', value: 1.1 },
  },
  {
    id: 'thousand_clicks',
    name: 'Click Master',
    description: 'Click 1,000 times',
    emoji: '🏆',
    condition: (state) => state.totalClicks >= 1000,
    reward: { type: 'multiplier', value: 1.25 },
  },
  {
    id: 'first_intern',
    name: 'First Hire',
    description: 'Hire your first intern',
    emoji: '🎉',
    condition: (state) => state.generators['intern']?.owned.gte(1) ?? false,
    reward: { type: 'multiplier', value: 1.1 },
  },
  {
    id: 'ten_interns',
    name: 'Intern Army',
    description: 'Have 10 interns',
    emoji: '👨‍💻',
    condition: (state) => state.generators['intern']?.owned.gte(10) ?? false,
    reward: { type: 'multiplier', value: 1.15 },
  },
  {
    id: 'first_thousand',
    name: 'Seed Money',
    description: 'Earn $1,000 total',
    emoji: '💵',
    condition: (state) => state.totalMoneyEarned.gte(1000),
    reward: { type: 'multiplier', value: 1.1 },
  },
  {
    id: 'first_million',
    name: 'Millionaire',
    description: 'Earn $1,000,000 total',
    emoji: '💰',
    condition: (state) => state.totalMoneyEarned.gte(1000000),
    reward: { type: 'multiplier', value: 1.25 },
  },
  {
    id: 'first_billion',
    name: 'Billionaire',
    description: 'Earn $1,000,000,000 total',
    emoji: '🤑',
    condition: (state) => state.totalMoneyEarned.gte(1000000000),
    reward: { type: 'multiplier', value: 1.5 },
  },
  {
    id: 'first_prestige',
    name: 'IPO',
    description: 'Go public for the first time',
    emoji: '📈',
    condition: (state) => state.prestigeCount >= 1,
    reward: { type: 'multiplier', value: 1.5 },
  },
  {
    id: 'ten_prestiges',
    name: 'Serial Entrepreneur',
    description: 'Go public 10 times',
    emoji: '🚀',
    condition: (state) => state.prestigeCount >= 10,
    reward: { type: 'multiplier', value: 2 },
  },
];

// Helper to get generator by ID
export const getGeneratorById = (id: string): GeneratorDefinition | undefined => {
  return generators.find(g => g.id === id);
};

// Helper to get upgrade by ID  
export const getUpgradeById = (id: string): UpgradeDefinition | undefined => {
  return upgrades.find(u => u.id === id);
};

// Helper to get achievement by ID
export const getAchievementById = (id: string): AchievementDefinition | undefined => {
  return achievements.find(a => a.id === id);
};
