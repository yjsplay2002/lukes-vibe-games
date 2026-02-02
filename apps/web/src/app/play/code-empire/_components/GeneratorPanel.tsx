'use client';

import { useGameStore } from '@/game/store';
import { generators } from '@/game/data';
import Decimal from 'decimal.js';

export function GeneratorPanel() {
  const { 
    money, 
    generators: ownedGenerators, 
    buyGenerator, 
    getGeneratorCost, 
    getGeneratorProduction,
    canAffordGenerator,
    formatNumber,
    totalMoneyEarned,
  } = useGameStore();

  const availableGenerators = generators.filter(gen => 
    gen.unlockCondition({ totalMoneyEarned } as Parameters<typeof gen.unlockCondition>[0])
  );

  const handleBuy = (id: string, amount: number) => {
    for (let i = 0; i < amount; i++) {
      if (!buyGenerator(id)) break;
    }
  };

  const getMaxAffordable = (id: string): number => {
    let count = 0;
    let totalCost = new Decimal(0);
    let currentMoney = money;
    
    while (count < 100) {
      const cost = getGeneratorCost(id, 1);
      const owned = ownedGenerators[id]?.owned || new Decimal(0);
      const nextCost = generators.find(g => g.id === id)!.baseCost
        .mul(new Decimal(generators.find(g => g.id === id)!.costScaling).pow(owned.add(count)));
      
      if (currentMoney.lt(nextCost)) break;
      currentMoney = currentMoney.sub(nextCost);
      count++;
    }
    
    return count;
  };

  if (availableGenerators.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <div className="text-4xl mb-4">💡</div>
        <p>Start clicking to earn money and unlock your first hire!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Hire Team Members</h2>
        <div className="text-sm text-slate-400">
          Balance: <span className="text-green-400">${formatNumber(money)}</span>
        </div>
      </div>

      {availableGenerators.map((gen) => {
        const owned = ownedGenerators[gen.id]?.owned || new Decimal(0);
        const cost = getGeneratorCost(gen.id);
        const production = getGeneratorProduction(gen.id);
        const canAfford = canAffordGenerator(gen.id);
        const maxAffordable = getMaxAffordable(gen.id);

        return (
          <div
            key={gen.id}
            className={`p-4 rounded-xl border transition-all ${
              canAfford
                ? 'bg-slate-700/50 border-purple-500/30 hover:border-purple-500/60'
                : 'bg-slate-800/30 border-slate-700/30 opacity-60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="text-4xl mx-auto sm:mx-0">{gen.emoji}</div>
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="font-semibold truncate">{gen.name}</h3>
                  <span className="bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded text-sm">
                    x{formatNumber(owned)}
                  </span>
                </div>
                <p className="text-sm text-slate-400 truncate">{gen.description}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-1 text-sm">
                  <span className="text-green-400">+${formatNumber(production)}/s</span>
                  <span className="text-slate-500">|</span>
                  <span className={canAfford ? 'text-yellow-400' : 'text-red-400'}>
                    ${formatNumber(cost)}
                  </span>
                </div>
              </div>
              <div className="flex flex-row sm:flex-col gap-2 sm:gap-1">
                <button
                  onClick={() => handleBuy(gen.id, 1)}
                  disabled={!canAfford}
                  className={`flex-1 sm:flex-none px-4 py-3 min-h-[48px] rounded-lg font-medium transition-all ${
                    canAfford
                      ? 'bg-purple-600 hover:bg-purple-500 active:scale-95'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Buy 1
                </button>
                {maxAffordable >= 10 && (
                  <button
                    onClick={() => handleBuy(gen.id, 10)}
                    className="flex-1 sm:flex-none px-4 py-2 min-h-[44px] rounded-lg text-sm bg-purple-600/50 hover:bg-purple-500/50 transition-all"
                  >
                    Buy 10
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {availableGenerators.length < generators.length && (
        <div className="text-center py-4 text-slate-500 text-sm">
          More hires unlock as you earn more money...
        </div>
      )}
    </div>
  );
}
