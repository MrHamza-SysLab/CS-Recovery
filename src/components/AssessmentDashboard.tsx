import React from 'react';
import { Competencies, CompetencyKey, Badge } from '../types';
import { achievements } from '../data/scenarios';
import { Award, UserCheck, ShieldAlert, Sparkles, MessageSquareShare, ArrowUpRight, Flame, Map, CheckCircle2, RotateCcw } from 'lucide-react';

interface AssessmentDashboardProps {
  scores: Competencies;
  satisfaction: number;
  morale: number;
  onReplay: () => void;
}

export const AssessmentDashboard: React.FC<AssessmentDashboardProps> = ({
  scores,
  satisfaction,
  morale,
  onReplay
}) => {
  // Let's normalize scores to a 0-100 gauge
  // The scenarios add e.g. +15 here and -10 there. We will cap them at 0-100 or scale them nicely.
  // Standard maximum accumulated points might be around 45 to 60. Let's map each competency score
  // to a 0-100 percentage. We will assume a max benchmark score of 50 for a clean 0-100 conversion.
  const maxBenchmark = 50;

  const normalize = (val: number) => {
    const rawPct = Math.round((val / maxBenchmark) * 100);
    return Math.min(100, Math.max(0, rawPct));
  };

  const parsedScores = {
    CustomerFocus: normalize(scores.CustomerFocus),
    Communication: normalize(scores.Communication),
    EmotionalIntelligence: normalize(scores.EmotionalIntelligence),
    Leadership: normalize(scores.Leadership),
    ProblemSolving: normalize(scores.ProblemSolving),
    ServiceRecovery: normalize(scores.ServiceRecovery)
  };

  // Overall Score is the average of our 6 normalized competencies
  const overallScore = Math.min(100, Math.round(
    (parsedScores.CustomerFocus +
      parsedScores.Communication +
      parsedScores.EmotionalIntelligence +
      parsedScores.Leadership +
      parsedScores.ProblemSolving +
      parsedScores.ServiceRecovery) / 6
  ));

  // Determine Branch Manager Performance Rating
  let ratingTitle = 'Service Recovery Required';
  let ratingDesc = 'Performance needs immediate attention. Customer and internal staff workflows show structural gaps. Additional training is highly recommended.';
  let ratingColor = 'text-rose-500 bg-rose-50 border-rose-200';
  let ratingAccent = 'bg-rose-500';

  if (overallScore >= 90) {
    ratingTitle = 'Platinum Branch Manager';
    ratingDesc = 'Exceptional customer handling, elite emotional quotient, same-day service recovery, and stellar staff development practices.';
    ratingColor = 'text-blue-700 bg-blue-50 border-blue-200';
    ratingAccent = 'bg-blue-600';
  } else if (overallScore >= 80) {
    ratingTitle = 'Gold Branch Manager';
    ratingDesc = 'Strong, reliable leadership performance. Able to handle high-friction escalations and coach junior staff with minor operational gaps.';
    ratingColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
    ratingAccent = 'bg-emerald-600';
  } else if (overallScore >= 70) {
    ratingTitle = 'Silver Branch Manager';
    ratingDesc = 'Adequate performance. Demonstrates the required knowledge of procedures, but lacks the quick proactive empathy needed for premium customer retention.';
    ratingColor = 'text-yellow-700 bg-yellow-50 border-yellow-250';
    ratingAccent = 'bg-yellow-500';
  } else if (overallScore >= 60) {
    ratingTitle = 'Bronze Branch Manager';
    ratingDesc = 'Functional performance, but needs immediate coaching in customer-facing negotiations, active staff support, and structured recovery plans.';
    ratingColor = 'text-orange-700 bg-orange-50 border-orange-200';
    ratingAccent = 'bg-orange-500';
  }

  // Calculate Unlocked Achievements
  const unlockedBadges = achievements.filter((badge) => {
    if (badge.id === 'ret_specialist') {
      return satisfaction >= badge.threshold;
    }
    const val = parsedScores[badge.requiredCompetency];
    return val >= badge.threshold;
  });

  // Evaluate Strengths and Development Areas based on sub-scores
  const sortedCompetencies = (Object.keys(parsedScores) as CompetencyKey[]).map(key => ({
    key,
    name: key.replace(/([A-Z])/g, ' $1').trim(),
    score: parsedScores[key]
  })).sort((a, b) => b.score - a.score);

  const topCategory = sortedCompetencies[0];
  const lowestCategory = sortedCompetencies[sortedCompetencies.length - 1];

  // Dynamic Content Generation based on best/worst performance
  const getStrengthBullet = (key: CompetencyKey) => {
    switch (key) {
      case 'CustomerFocus':
        return 'Demonstrates exceptional customer devotion, putting high-net-worth client security on absolute priority during crisis.';
      case 'Communication':
        return 'Maintains concise, professional and jargon-free dialogue pathways even under intense emotional escalation pressure.';
      case 'EmotionalIntelligence':
        return 'Displays outstanding emotional composure, de-escalating angry lobby outbursts with validation and poise.';
      case 'Leadership':
        return 'Provides psychological safety and structured coaching support to front desk team members during crisis hurdles.';
      case 'ProblemSolving':
        return 'Acutely conducts forensic root-cause analysis, tracing SWIFT and database codes with excellent precision.';
      case 'ServiceRecovery':
        return 'Assembles brilliant recovery plans, blending client feed waivers with executive touches to guarantee long-term retention.';
      default:
        return 'Strong capacity to balance multiple competing tasks in high-stress retail environments.';
    }
  };

  const getDevelopmentBullet = (key: CompetencyKey) => {
    switch (key) {
      case 'CustomerFocus':
        return 'Tended to lean primarily on regulatory and procedural constraints instead of validating customer-facing urgencies.';
      case 'Communication':
        return 'Dialogue selections occasional included technical routing jargon, which alienated confused or upset clients.';
      case 'EmotionalIntelligence':
        return 'Demonstrated occasional defensiveness or rushed actions when client outbursts became confrontational.';
      case 'Leadership':
        return 'Showed a slight tendency to emphasize clerical errors or side-step staff mentoring channels under stress.';
      case 'ProblemSolving':
        return 'Rushed past system diagnostics log analysis in favor of unverified quick-fixes.';
      case 'ServiceRecovery':
        return 'Recovery plans had low budget coordination, either over-spending resources or falling below satisfaction thresholds.';
      default:
        return 'Improve structural alignment between branch priorities and central compliance guidelines.';
    }
  };

  const getLearningPath = (key: CompetencyKey) => {
    switch (key) {
      case 'CustomerFocus':
      case 'EmotionalIntelligence':
        return 'VIP Relations Mastery (Module 3: Managing High-Friction Demands), Emotional Quotient & De-escalation Core';
      case 'Communication':
        return 'Jargon-Free Crisis Dialogue (Unit 1A), Executive Presence & Negotiation Skills';
      case 'Leadership':
        return 'Servant Coaching & Multi-Tier Delegation Models for Retail Branch Leaders';
      case 'ProblemSolving':
      case 'ServiceRecovery':
      default:
        return 'High-Value Client Recovery Blueprinting (Level 2), International Correspondent SWIFT Clearing Diagnostics';
    }
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-5 h-5 text-blue-500" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-indigo-500" />;
      case 'HeartHandshake': return <UserCheck className="w-5 h-5 text-pink-500" />;
      case 'MessageSquareShare': return <MessageSquareShare className="w-5 h-5 text-teal-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-yellow-500" />;
      case 'UserCheck':
      default: return <Sparkles className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn" id="assessment-dashboard-root">
      {/* Overview Block */}
      <div className="bg-gradient-to-br from-[#1e3a8a] to-blue-950 text-white p-8 rounded-2xl border-b-4 border-blue-900 shadow-xl relative overflow-hidden">
        {/* Ambient background accent */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-200 block font-bold">// Final Executive Performance Appraisal</span>
            <h2 className="text-3xl font-black tracking-tight uppercase text-white">{ratingTitle}</h2>
            <p className="text-sm max-w-2xl text-blue-100 leading-relaxed font-sans">{ratingDesc}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 text-center shrink-0 w-full md:w-40 shadow-inner">
            <span className="block text-[10px] uppercase tracking-widest font-mono text-blue-200">Executive Score</span>
            <span className="block text-4xl font-black mt-1 text-white tracking-tight">{overallScore}%</span>
            <span className="text-[10px] text-blue-300 font-mono block mt-1">Branch target: 75%</span>
          </div>
        </div>
      </div>

      {/* Grid: Indicators and Competency Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Competencies Progress (2 Columns) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-6">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2 uppercase tracking-wide">
              <Sparkles className="w-5 h-5 text-[#1e3a8a]" />
              <span>Competency Gap Audit Appraisal</span>
            </h3>
            <p className="text-xs text-slate-500 font-sans">Normalised across 6 core banking execution variables.</p>
          </div>

          <div className="space-y-4">
            {sortedCompetencies.map(({ key, name, score }) => (
              <div key={key} className="space-y-1.5" id={`metric-chart-${key}`}>
                <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                  <span className="text-slate-600">{name}</span>
                  <span className="text-[#1e3a8a]">{score}%</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      score >= 95 ? 'bg-emerald-600' : score >= 85 ? 'bg-blue-600' : score >= 70 ? 'bg-cyan-600' : 'bg-amber-600'
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Customer Satisfaction and Team Morale Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold text-left">Hassan Satisfaction Rating</span>
                <span className="text-2xl font-black text-[#1e3a8a]">{satisfaction}%</span>
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-md ${satisfaction >= 85 ? 'text-emerald-700 bg-emerald-50 border border-emerald-155' : 'text-rose-700 bg-rose-50 border border-rose-150'}`}>
                {satisfaction >= 85 ? 'RETAINED' : 'RISK DEPOSIT'}
              </span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold text-left">Fatima Team Morale</span>
                <span className="text-2xl font-black text-[#1e3a8a]">{morale}%</span>
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-md ${morale >= 70 ? 'text-emerald-700 bg-emerald-50 border border-emerald-155' : 'text-orange-700 bg-orange-50 border border-orange-150'}`}>
                {morale >= 70 ? 'INSTRUCTED / STABLE' : 'TEAM WEARIED'}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Achievements unlocked */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2 uppercase tracking-wide">
              <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
              <span>Leadership Achievements</span>
            </h3>
            <p className="text-xs text-slate-500 font-sans">Decorations awarded from committed decisions.</p>
          </div>

          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {unlockedBadges.length === 0 ? (
              <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-semibold leading-relaxed">
                No badges unlocked in this cycle. Strive for higher executive poise next run to claim decorations.
              </div>
            ) : (
              unlockedBadges.map((badge) => (
                <div key={badge.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-150 flex items-start gap-3 shadow-sm hover:border-[#1e3a8a]" id={`badge-${badge.id}`}>
                  <div className="p-2 bg-white rounded-lg border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                    {getBadgeIcon(badge.icon)}
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-black text-slate-900 block leading-tight">{badge.name}</span>
                    <p className="text-[10px] text-slate-500 font-sans leading-relaxed">{badge.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Strengths & Development Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="strengths-development-panel">
        {/* Strengths Column */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <h3 className="font-black text-emerald-800 text-xs flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded uppercase tracking-wider border border-emerald-100 max-w-max">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Identified Leadership Strengths</span>
          </h3>
          <ul className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="font-semibold text-xs text-slate-650">{getStrengthBullet(topCategory.key)}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="font-semibold text-xs text-slate-650">Consistently protected standard compliance protocols while de-escalating customer emotions.</span>
            </li>
          </ul>
        </div>

        {/* Development Areas Column */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <h3 className="font-black text-[#1e3a8a] text-xs flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded uppercase tracking-wider border border-blue-100 max-w-max">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Targeted Improvement Areas</span>
          </h3>
          <ul className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <li className="flex items-start gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a] mt-1.5 shrink-0" />
              <span className="font-semibold text-xs text-slate-650">{getDevelopmentBullet(lowestCategory.key)}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a] mt-1.5 shrink-0" />
              <span className="font-semibold text-xs text-slate-650">Minimize reliance on remote operations modules—resolve friction directly in terminal.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Learning Path */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border-b-4 border-slate-950 shadow-xl relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 opacity-5 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "100% 8px" }} />
        
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative z-10">
          <div className="space-y-2 flex-1">
            <h3 className="font-black text-base flex items-center gap-2 uppercase tracking-wider text-cyan-300">
              <Map className="w-5 h-5 text-cyan-400" />
              <span>Recommended Technical Learning Path</span>
            </h3>
            <p className="text-xs text-slate-400">Curated management outline tailored to your growth category: <strong>{lowestCategory.name} (Priority Gap)</strong>.</p>
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold font-mono tracking-wide text-cyan-300">
              {getLearningPath(lowestCategory.key)}
            </div>
          </div>
          <button
            onClick={onReplay}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#1e3a8a] transition-all text-xs font-black uppercase tracking-wider shrink-0 shadow-lg border border-white"
            id="btn-restart-simulation"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Simulation Terminal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
