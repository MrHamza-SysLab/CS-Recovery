import React, { useState } from 'react';
import { RootCause } from '../types';
import { Search, FileText, User, CreditCard, History, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';

interface InvestigationPanelProps {
  rootCause: RootCause;
  customerName: string;
  onAnswerSelected: (questionId: string, optionId: string) => void;
  selectedAnswers: Record<string, string>;
}

export const InvestigationPanel: React.FC<InvestigationPanelProps> = ({
  rootCause,
  customerName,
  onAnswerSelected,
  selectedAnswers
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'history' | 'complaint' | 'internal'>('complaint');

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl" id="investigation-dashboard">
      {/* Panel Banner */}
      <div className="bg-gradient-to-r from-blue-950 to-[#1e3a8a] p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-yellow-400/10 text-yellow-500 rounded-xl border border-yellow-500/20 shadow-inner">
            <Search className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="font-mono text-[9px] text-yellow-500 tracking-widest font-black uppercase">// STAGE 2 AUDIT ENGINE UNIT</span>
            <h2 className="text-base font-black font-sans uppercase text-white">Forensic Transaction Investigation</h2>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950 overflow-x-auto scroller-style">
        <button
          onClick={() => setActiveTab('complaint')}
          className={`flex items-center gap-2 py-3.5 px-5 text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'complaint'
              ? 'border-b-2 border-yellow-500 text-yellow-500 bg-slate-900'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
          id="tab-complaint"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
          <span>Complaint Dossier</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 py-3.5 px-5 text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'profile'
              ? 'border-b-2 border-yellow-500 text-yellow-500 bg-slate-900'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
          id="tab-profile"
        >
          <User className="w-3.5 h-3.5 text-blue-400" />
          <span>Client Profile</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 py-3.5 px-5 text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'history'
              ? 'border-b-2 border-yellow-500 text-yellow-500 bg-slate-900'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
          id="tab-history"
        >
          <History className="w-3.5 h-3.5 text-indigo-400" />
          <span>Account Ledger</span>
        </button>
        <button
          onClick={() => setActiveTab('internal')}
          className={`flex items-center gap-2 py-3.5 px-5 text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'internal'
              ? 'border-b-2 border-yellow-500 text-yellow-500 bg-slate-900'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
          id="tab-internal"
        >
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span>System Trace</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-6 min-h-[280px]">
        {activeTab === 'complaint' && (
          <div className="space-y-4 animate-fadeIn" id="panel-complaint">
            <h3 className="text-yellow-500 text-sm font-mono tracking-wide uppercase">Active Incident Record</h3>
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
              <div className="flex justify-between border-b border-slate-800 pb-2.5">
                <span className="text-slate-400 text-sm">Affected Account Name:</span>
                <span className="font-semibold text-slate-200">{customerName} (Corporate/Premium)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2.5">
                <span className="text-slate-400 text-sm">Reported Issue:</span>
                <span className="font-semibold text-orange-400">{rootCause.title}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2.5">
                <span className="text-slate-400 text-sm">Description:</span>
                <span className="font-semibold text-slate-200 text-right max-w-md">{rootCause.description}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400 text-sm">Direct Incident Severity:</span>
                <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">Critical Relationship Tier</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 italic">
              *Notice to Auditor: Compare these facts directly with the Internal Tech Notes tab to understand the physical bottleneck.
            </p>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn" id="panel-profile">
            <div className="space-y-4">
              <h3 className="text-blue-400 text-sm font-mono tracking-wide uppercase">Core Demographics</h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-sans">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Relationship Length:</span>
                  <span className="text-slate-200 font-semibold">12 Years (Elite Legacy)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Assigned Lounge Tier:</span>
                  <span className="text-amber-500 font-bold">Golden Plus VIP Wealth</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Authorized Spouses/Representatives:</span>
                  <span className="text-slate-200">Farah Raza (Wife)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Total Holdings Value:</span>
                  <span className="text-emerald-400 font-extrabold">$3,425,000 USD</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-blue-400 text-sm font-mono tracking-wide uppercase">Linked Products</h3>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-blue-400" /> Commercial Checking</span>
                  <span className="font-mono text-slate-300 font-medium">$1,220,000</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-emerald-400" /> Wealth Investment</span>
                  <span className="font-mono text-slate-300 font-medium">$2,110,000</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-purple-400" /> Corporate Credit Line</span>
                  <span className="font-mono text-slate-300 font-medium">Approved ($95,000)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4 animate-fadeIn" id="panel-history">
            <h3 className="text-indigo-400 text-sm font-mono tracking-wide uppercase">Historical Ledger Entries (Last 3 Weeks)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-300 border-collapse">
                <thead>
                  <tr className="bg-slate-950 text-slate-400 text-xs font-mono uppercase border-b border-slate-800">
                    <th className="p-3">Reference ID</th>
                    <th className="p-3">Channel / Description</th>
                    <th className="p-3">Value</th>
                    <th className="p-3 text-right">Settlement Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr className="hover:bg-slate-900/40">
                    <td className="p-3 font-mono text-xs text-slate-500">TX-20228394</td>
                    <td className="p-3">Commercial Inward Wire Clearance</td>
                    <td className="p-3 text-emerald-400">+$250,000</td>
                    <td className="p-3 text-right text-emerald-500 font-semibold flex items-center justify-end gap-1"><CheckCircle className="w-3.5 h-3.5" /> Cleared</td>
                  </tr>
                  <tr className="hover:bg-slate-900/40">
                    <td className="p-3 font-mono text-xs text-slate-500">TX-20119334</td>
                    <td className="p-3">Premium Debit Card Point of Sale (Grand Meridian Cafe)</td>
                    <td className="p-3 text-rose-400">-$2,120</td>
                    <td className="p-3 text-right text-emerald-500 font-semibold flex items-center justify-end gap-1"><CheckCircle className="w-3.5 h-3.5" /> Cleared</td>
                  </tr>
                  <tr className="hover:bg-slate-900/40 text-slate-400">
                    <td className="p-3 font-mono text-xs text-slate-500">TX-19948293</td>
                    <td className="p-3">High-Value Safe Box Annual Lease Waiver</td>
                    <td className="p-3 text-slate-200">$0.00</td>
                    <td className="p-3 text-right text-teal-400 font-semibold flex items-center justify-end gap-1"><CheckCircle className="w-3.5 h-3.5" /> Waived</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'internal' && (
          <div className="space-y-4 animate-fadeIn" id="panel-internal">
            <h3 className="text-teal-400 text-sm font-mono tracking-wide uppercase">Confidential Internal Dossier</h3>
            <div className="bg-slate-950 p-5 rounded-xl border border-teal-500/20 text-teal-100 font-mono text-sm leading-relaxed space-y-3">
              <div className="flex items-center gap-2 text-teal-400 border-b border-teal-950 pb-2 font-semibold">
                <AlertTriangle className="w-4 h-4" />
                <span>OFFICIAL DIAGNOSTICS DECRYPT KEY:</span>
              </div>
              <p className="text-xs text-slate-300">
                The core banking ledger registers the following background details logged by the processing engine:
              </p>
              <div className="p-3.5 bg-teal-950/20 border border-teal-900 rounded text-teal-300 text-xs">
                {rootCause.internalNotes}
              </div>
              <p className="text-xs text-slate-400 leading-normal">
                *Note to Manager: These technical details explain why the customer experienced the delay shown in the Complaint Details tab. Use this knowledge to answer the questions below.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Answer Assessment Area */}
      <div className="bg-slate-950 p-6 border-t border-slate-800 space-y-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-yellow-500" />
          <h4 className="font-bold text-slate-200">Investigative Questions for Branch Director</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rootCause.questions.map((q, idx) => {
            const selectedOptId = selectedAnswers[q.id];
            return (
              <div key={q.id} className="space-y-3 bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-yellow-500">DIAGNOSIS TASK {idx + 1} OF 2</span>
                  <p className="text-sm font-semibold text-slate-200 mt-1 mb-3">{q.text}</p>
                </div>
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isSelected = selectedOptId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => onAnswerSelected(q.id, opt.id)}
                        className={`w-full text-left text-xs p-3 rounded-lg border transition-all flex items-start gap-2.5 ${
                          isSelected
                            ? 'bg-blue-600/20 border-blue-500 text-blue-200'
                            : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900 hover:border-slate-700 text-slate-300'
                        }`}
                        id={`opt-${opt.id}`}
                      >
                        <div className={`mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                          isSelected ? 'border-blue-400 bg-blue-500' : 'border-slate-600'
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
