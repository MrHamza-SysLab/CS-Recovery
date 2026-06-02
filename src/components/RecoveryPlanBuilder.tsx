import React from 'react';
import { RecoveryAction } from '../types';
import { Sparkles, Coins, Smile, Heart, Check, Trash2, Award } from 'lucide-react';

interface RecoveryPlanBuilderProps {
  availableActions: RecoveryAction[];
  selectedActionIds: string[];
  onToggleAction: (actionId: string) => void;
  onClearPlan: () => void;
  currentMorale: number;
  currentSatisfaction: number;
}

export const RecoveryPlanBuilder: React.FC<RecoveryPlanBuilderProps> = ({
  availableActions,
  selectedActionIds,
  onToggleAction,
  onClearPlan,
  currentMorale,
  currentSatisfaction
}) => {
  // Let's compute proposed preview stats
  const totalCost = selectedActionIds.reduce((sum, id) => {
    const act = availableActions.find(a => a.id === id);
    return sum + (act?.cost || 0);
  }, 0);

  const satisfactionDelta = selectedActionIds.reduce((sum, id) => {
    const act = availableActions.find(a => a.id === id);
    return sum + (act?.satisfactionImpact || 0);
  }, 0);

  const moraleDelta = selectedActionIds.reduce((sum, id) => {
    const act = availableActions.find(a => a.id === id);
    return sum + (act?.moraleImpact || 0);
  }, 0);

  const finalSatisPreview = Math.min(100, Math.max(0, currentSatisfaction + satisfactionDelta));
  const finalMoralePreview = Math.min(100, Math.max(0, currentMorale + moraleDelta));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="recovery-builder-grid">
      {/* Action Selection Catalog (2 Cols on large screens) */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-slate-200 shadow-md gap-4">
          <div>
            <span className="font-mono text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">// STAGE 5 OPTIMIZATION BLUEPRINT</span>
            <h3 className="font-black text-[#1e3a8a] text-sm uppercase tracking-wide">Select Service Recovery Concessions</h3>
            <p className="text-xs text-slate-500 font-sans">Pick actions to resolve the crisis. Balance the costs with satisfaction gains.</p>
          </div>
          {selectedActionIds.length > 0 && (
            <button
              onClick={onClearPlan}
              className="flex items-center gap-1.5 px-3 py-1 text-xs text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-rose-200 font-bold uppercase tracking-wide"
              id="btn-clear-plan"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Selection</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableActions.map((action) => {
            const isSelected = selectedActionIds.includes(action.id);
            return (
              <button
                key={action.id}
                onClick={() => onToggleAction(action.id)}
                className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between h-52 relative group overflow-hidden ${
                  isSelected
                    ? 'bg-blue-50/70 border-2 border-[#1e3a8a] shadow-md'
                    : 'bg-white border-slate-200 hover:border-[#1e3a8a]/40 hover:shadow-sm'
                }`}
                id={`recovery-${action.id}`}
              >
                {/* Visual selected tag */}
                {isSelected && (
                  <div className="absolute top-0 right-0 bg-[#1e3a8a] text-white pl-4 pr-3 py-1 rounded-bl-xl flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}

                <div className="space-y-1.5 pr-6">
                  <span className="font-mono text-[8px] text-[#1e3a8a] font-bold block uppercase">// CONCESSION OFFER</span>
                  <h4 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-[#1e3a8a] transition-colors uppercase tracking-wide">
                    {action.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed line-clamp-3">
                    {action.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-150 flex items-center gap-2 justify-between w-full flex-wrap">
                  {/* Cost Stat */}
                  <div className="flex items-center gap-1 text-[10px] font-bold font-mono text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-150">
                    <Coins className="w-3 h-3 text-amber-500" />
                    <span>Cost: {action.cost}</span>
                  </div>

                  {/* Morale Impact */}
                  <div className="flex items-center gap-1 text-[10px] font-black font-sans uppercase">
                    <Heart className={`w-3 h-3 ${action.moraleImpact >= 0 ? 'text-emerald-500 animate-pulse' : 'text-rose-500'}`} />
                    <span className={action.moraleImpact >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                      Team: {action.moraleImpact >= 0 ? `+${action.moraleImpact}` : action.moraleImpact}
                    </span>
                  </div>

                  {/* Customer Satisfaction Impact */}
                  <div className="flex items-center gap-1 text-[10px] font-black font-sans text-blue-850 bg-blue-50 px-2 py-0.5 rounded border border-blue-150 shrink-0">
                    <Smile className="w-3 h-3 text-[#1e3a8a]" />
                    <span>Cust +{action.satisfactionImpact}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview Summary (Right panel) */}
      <div className="space-y-6" id="recovery-preview-panel">
        <div className="bg-slate-900 text-white rounded-xl border border-slate-800 shadow-xl overflow-hidden sticky top-6">
          <div className="bg-gradient-to-r from-blue-950 to-[#1e3a8a] p-5 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="font-extrabold text-xs uppercase font-mono tracking-wider text-slate-200">Live Recovery Dashboard</h3>
            </div>
          </div>

          <div className="p-5 space-y-6">
            {/* Simulation Preview Calculations */}
            <div className="space-y-4">
              {/* Customer Satisfaction Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wide">
                  <span className="text-slate-400 flex items-center gap-1.5"><Smile className="w-4 h-4 text-blue-400" /> Customer Satisfaction</span>
                  <span className="text-blue-400">{finalSatisPreview}%</span>
                </div>
                <div className="h-2.5 w-full bg-slate-850 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 transition-all duration-300 rounded-full"
                    style={{ width: `${finalSatisPreview}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>Current: {currentSatisfaction}%</span>
                  <span className="text-emerald-400 font-semibold">{satisfactionDelta >= 0 ? `+${satisfactionDelta}% gain` : `${satisfactionDelta}% loss`}</span>
                </div>
              </div>

              {/* Team Morale Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wide">
                  <span className="text-slate-400 flex items-center gap-1.5"><Heart className="w-4 h-4 text-rose-400" /> Team / Staff Morale</span>
                  <span className="text-rose-400">{finalMoralePreview}%</span>
                </div>
                <div className="h-2.5 w-full bg-slate-850 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all duration-300 rounded-full"
                    style={{ width: `${finalMoralePreview}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>Current: {currentMorale}%</span>
                  <span className={`${moraleDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'} font-semibold`}>
                    {moraleDelta >= 0 ? `+${moraleDelta}% gain` : `${moraleDelta}% impact`}
                  </span>
                </div>
              </div>

              {/* Operational Resource Budget */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wide">
                  <span className="text-slate-400 flex items-center gap-1.5"><Coins className="w-4 h-4 text-amber-500" /> Resource Expenditure</span>
                  <span className="text-amber-500">{totalCost} points</span>
                </div>
                <div className="h-2.5 w-full bg-slate-850 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 transition-all duration-300 rounded-full"
                    style={{ width: `${Math.min(100, (totalCost / 100) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>Limit: Safe Level</span>
                  <span className="text-slate-400">Higher cost flags district reviews</span>
                </div>
              </div>
            </div>

            {/* Selected summary items queue */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-black">// Active Actions Queue ({selectedActionIds.length})</span>
              {selectedActionIds.length === 0 ? (
                <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800 text-center text-xs text-slate-500 font-sans leading-relaxed">
                  No recovery actions currently queued. Select concessions on the left.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {selectedActionIds.map((id) => {
                    const act = availableActions.find(a => a.id === id);
                    return act ? (
                      <div key={id} className="flex justify-between items-center text-xs p-2 bg-slate-950/80 border border-slate-850 rounded">
                        <span className="text-slate-300 font-semibold truncate max-w-[200px]">{act.name}</span>
                        <span className="text-blue-400 font-semibold font-mono text-[10px]">+{act.satisfactionImpact}% Satis</span>
                      </div>
                    ) : null;
                  })}
                </div>
              )}
            </div>

            {/* Strategic Advice */}
            <div className="p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-[10px] text-slate-400 leading-normal flex items-start gap-2">
              <Award className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>
                <strong>Manager Advice</strong>: Deluxe accounts like Hassan Raza demand at least 85% Customer Satisfaction to prevent account closure, but spending over 60 budget concessions triggers audit reviews in district councils.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
