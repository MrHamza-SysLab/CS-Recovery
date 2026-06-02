import React from 'react';
import { DynamicEvent } from '../types';
import { AlertCircle, ShieldCheck, Flame, UserCheck, Smartphone } from 'lucide-react';

interface EventOverlayProps {
  event: DynamicEvent;
  onChoiceSelected: (choiceId: string) => void;
}

export const EventOverlay: React.FC<EventOverlayProps> = ({ event, onChoiceSelected }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn" id="dynamic-event-modal">
      <div className="bg-slate-900 border-2 border-yellow-500 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl relative animate-scaleIn">
        {/* Hot Accent Bar */}
        <div className="bg-gradient-to-r from-blue-950 to-[#1e3a8a] p-5 text-white flex items-center gap-3 border-b-2 border-yellow-500">
          <AlertCircle className="w-6 h-6 text-yellow-500 animate-pulse shrink-0" />
          <div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-blue-200 font-extrabold block">// CRITICAL BRANCH INTERRUPT MODULE</span>
            <h3 className="text-base font-black tracking-tight uppercase text-white mt-0.5">{event.title}</h3>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 md:p-8 space-y-6">
          <p className="text-slate-300 text-xs leading-relaxed font-sans bg-slate-950/50 p-5 rounded-xl border border-slate-800">
            {event.description}
          </p>

          <span className="text-[10px] font-mono font-black text-yellow-500 tracking-wider block uppercase">// CHOOSE EXECUTIVE ACTION PATH</span>

          {/* Response Selection Grid */}
          <div className="space-y-3">
            {event.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onChoiceSelected(option.id)}
                className="w-full text-left p-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-[#1e3a8a]/20 hover:border-yellow-500/70 text-slate-200 hover:text-white transition-all flex items-start gap-3.5 group cursor-pointer"
                id={`event-opt-${option.id}`}
              >
                <div className="p-2 bg-slate-900 group-hover:bg-[#1e3a8a]/40 rounded-lg border border-slate-800 group-hover:border-yellow-500/30 shrink-0 text-slate-400 group-hover:text-yellow-400 transition-all">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-200 group-hover:text-white text-xs font-bold leading-relaxed uppercase tracking-wide">
                    {option.text}
                  </p>
                  <div className="flex gap-3 mt-1.5 text-[9px] text-slate-500 font-mono">
                    <span className="group-hover:text-yellow-500 lowercase font-black">// commits immediate branch telemetry updates</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Security Warning Notice */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800/60 text-[9px] text-slate-400 font-mono flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Operational compliance registries are compiling this choice. Outward decision yields are permanent.</span>
        </div>
      </div>
    </div>
  );
};
