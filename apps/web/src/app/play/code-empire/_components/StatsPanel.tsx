'use client';

import { useState } from 'react';
import { useGameStore } from '@/game/store';
import { achievements } from '@/game/data';

export function StatsPanel() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [importData, setImportData] = useState('');
  const [importError, setImportError] = useState('');

  const {
    totalMoneyEarned,
    totalClicks,
    totalPlayTime,
    prestigeCount,
    prestigePoints,
    unlockedAchievements,
    formatNumber,
    save,
    reset,
    exportSave,
    importSave,
    getTotalProduction,
  } = useGameStore();

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
  };

  const handleExport = () => {
    const data = exportSave();
    navigator.clipboard.writeText(data);
    alert('Save data copied to clipboard!');
  };

  const handleImport = () => {
    if (!importData.trim()) {
      setImportError('Please paste your save data');
      return;
    }
    
    const success = importSave(importData.trim());
    if (success) {
      setShowExportModal(false);
      setImportData('');
      setImportError('');
      alert('Save imported successfully!');
    } else {
      setImportError('Invalid save data');
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
      if (confirm('REALLY delete everything?')) {
        reset();
      }
    }
  };

  const unlockedAchievementsList = achievements.filter(a => unlockedAchievements.has(a.id));
  const lockedAchievementsList = achievements.filter(a => !unlockedAchievements.has(a.id));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">Total Earned</div>
            <div className="text-xl font-bold text-green-400">
              ${formatNumber(totalMoneyEarned)}
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">Per Second</div>
            <div className="text-xl font-bold text-blue-400">
              ${formatNumber(getTotalProduction())}/s
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">Total Clicks</div>
            <div className="text-xl font-bold text-purple-400">
              {totalClicks.toLocaleString()}
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">Play Time</div>
            <div className="text-xl font-bold text-yellow-400">
              {formatTime(totalPlayTime)}
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">IPOs</div>
            <div className="text-xl font-bold text-pink-400">
              {prestigeCount}
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-sm text-slate-400">Stock Value</div>
            <div className="text-xl font-bold text-orange-400">
              {formatNumber(prestigePoints)}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">
          Achievements ({unlockedAchievementsList.length}/{achievements.length})
        </h2>
        
        {unlockedAchievementsList.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {unlockedAchievementsList.map((ach) => (
              <div
                key={ach.id}
                className="p-3 rounded-lg bg-yellow-900/20 border border-yellow-500/30 text-center"
                title={ach.description}
              >
                <div className="text-2xl mb-1">{ach.emoji}</div>
                <div className="text-sm text-yellow-400 truncate">{ach.name}</div>
              </div>
            ))}
          </div>
        )}

        {lockedAchievementsList.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {lockedAchievementsList.map((ach) => (
              <div
                key={ach.id}
                className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/30 text-center opacity-50"
                title="???"
              >
                <div className="text-2xl mb-1">🔒</div>
                <div className="text-sm text-slate-500 truncate">???</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Save Management</h2>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          <button
            onClick={save}
            className="min-h-[48px] sm:min-h-0 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 transition-colors w-full sm:w-auto"
          >
            💾 Save Now
          </button>
          <button
            onClick={handleExport}
            className="min-h-[48px] sm:min-h-0 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors w-full sm:w-auto"
          >
            📤 Export
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="min-h-[48px] sm:min-h-0 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 transition-colors w-full sm:w-auto"
          >
            📥 Import
          </button>
          <button
            onClick={handleReset}
            className="min-h-[48px] sm:min-h-0 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition-colors w-full sm:w-auto"
          >
            🗑️ Reset
          </button>
        </div>
      </div>

      {showExportModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-slate-800 p-4 sm:p-6 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Import Save</h3>
            <textarea
              value={importData}
              onChange={(e) => setImportData(e.target.value)}
              placeholder="Paste your save data here..."
              className="w-full h-32 p-3 rounded-lg bg-slate-700 border border-slate-600 
                         focus:border-purple-500 focus:outline-none resize-none"
            />
            {importError && (
              <p className="text-red-400 text-sm mt-2">{importError}</p>
            )}
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleImport}
                className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-500"
              >
                Import
              </button>
              <button
                onClick={() => {
                  setShowExportModal(false);
                  setImportData('');
                  setImportError('');
                }}
                className="flex-1 py-2 rounded-lg bg-slate-600 hover:bg-slate-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
