import React, { useState, useEffect } from 'react';
import { GameState, ArrivalScenario, RootCause, EscalationEvent, LeadershipSituation, Competencies, DynamicEvent } from './types';
import { arrivalScenarios, rootCauses, escalationEvents, leadershipSituations, recoveryActions, dynamicEvents } from './data/scenarios';
import { VisualAvatar } from './components/VisualAvatar';
import { InvestigationPanel } from './components/InvestigationPanel';
import { RecoveryPlanBuilder } from './components/RecoveryPlanBuilder';
import { AssessmentDashboard } from './components/AssessmentDashboard';
import { EventOverlay } from './components/EventOverlay';
import { 
  Award, ShieldAlert, Sparkles, MessageSquareShare, UserCheck, Heart, Smile, Coins, 
  ArrowUpRight, RotateCcw, Play, BookOpen, User, Users, AlertTriangle, ChevronRight, 
  CheckCircle2, RefreshCw, FileText
} from 'lucide-react';

const INITIAL_CORES: Competencies = {
  CustomerFocus: 0,
  Communication: 0,
  EmotionalIntelligence: 0,
  Leadership: 0,
  ProblemSolving: 0,
  ServiceRecovery: 0
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    playerName: '',
    currentStage: 1,
    scores: { ...INITIAL_CORES },
    morale: 60,
    satisfaction: 45,
    step: 'intro',
    selectedArrivalScenario: null,
    selectedRootCause: null,
    selectedEscalations: [],
    selectedLeadership: null,
    stage1ChoiceId: null,
    stage2AnswerIds: {},
    stage3ChoiceIds: {},
    stage4ChoiceId: null,
    selectedRecoveryActionIds: [],
    escalationIndex: 0,
    activeEvent: null,
    triggeredEventIds: [],
    eventChoiceHistory: [],
    feedbackLog: []
  });

  // Current stage active option show feedback state
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [activeFeedbackText, setActiveFeedbackText] = useState<string>('');
  const [activeFeedbackScoreDiff, setActiveFeedbackScoreDiff] = useState<Partial<Competencies>>({});
  const [tempChoiceId, setTempChoiceId] = useState<string | null>(null);

  // Initialize and randomize game parameters
  const initializeGame = (pName: string) => {
    // 1. Pick 1 random arrival scenario
    const randArrival = arrivalScenarios[Math.floor(Math.random() * arrivalScenarios.length)];
    
    // 2. Pick 1 random root cause
    const randRootCause = rootCauses[Math.floor(Math.random() * rootCauses.length)];

    // 3. Pick 2 random escalations (unique ones)
    const shuffledEscs = [...escalationEvents].sort(() => 0.5 - Math.random());
    const randEscs = shuffledEscs.slice(0, 2);

    // 4. Pick 1 random leadership situation
    const randLead = leadershipSituations[Math.floor(Math.random() * leadershipSituations.length)];

    setGameState({
      playerName: pName || 'Branch Director',
      currentStage: 1,
      scores: { ...INITIAL_CORES },
      morale: 60,
      satisfaction: 45,
      step: 'playing',
      selectedArrivalScenario: randArrival,
      selectedRootCause: randRootCause,
      selectedEscalations: randEscs,
      selectedLeadership: randLead,
      stage1ChoiceId: null,
      stage2AnswerIds: {},
      stage3ChoiceIds: {},
      stage4ChoiceId: null,
      selectedRecoveryActionIds: [],
      escalationIndex: 0,
      activeEvent: null,
      triggeredEventIds: [],
      eventChoiceHistory: [],
      feedbackLog: []
    });

    setShowFeedback(false);
    setActiveFeedbackText('');
    setActiveFeedbackScoreDiff({});
    setTempChoiceId(null);
  };

  // Helper to adjust scores and metrics
  const applyScoreUpdate = (
    scoreDiff: Partial<Competencies>, 
    satImpact: number = 0, 
    morImpact: number = 0
  ) => {
    setGameState(prev => {
      const nextScores = { ...prev.scores };
      (Object.keys(scoreDiff) as (keyof Competencies)[]).forEach((key) => {
        nextScores[key] = Math.max(0, nextScores[key] + (scoreDiff[key] || 0));
      });

      return {
        ...prev,
        scores: nextScores,
        satisfaction: Math.min(100, Math.max(0, prev.satisfaction + satImpact)),
        morale: Math.min(100, Math.max(0, prev.morale + morImpact))
      };
    });
  };

  // --- STAGE 1 CHOICE HANDLING ---
  const handleStage1Select = (optionId: string) => {
    const scenario = gameState.selectedArrivalScenario;
    if (!scenario) return;

    const option = scenario.options.find(o => o.id === optionId);
    if (!option) return;

    setTempChoiceId(optionId);
    setActiveFeedbackText(option.feedback);
    setActiveFeedbackScoreDiff(option.scores);

    // Morale & satisfaction adjustments from initial options
    let satImpact = 0;
    let morImpact = 0;
    if (optionId.includes('empathetic')) {
      satImpact = 20;
      morImpact = 10;
    } else if (optionId.includes('procedural')) {
      satImpact = -5;
      morImpact = -5;
    } else if (optionId.includes('defensive')) {
      satImpact = -15;
      morImpact = -12;
    }

    applyScoreUpdate(option.scores, satImpact, morImpact);

    setGameState(prev => ({
      ...prev,
      stage1ChoiceId: optionId,
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: 1,
          title: 'Customer Arrival Response',
          text: option.text,
          feedback: option.feedback,
          scoreDiff: option.scores
        }
      ]
    }));
    setShowFeedback(true);
  };

  // --- STAGE 2 ANSWER SELECTION ---
  const handleStage2Select = (qId: string, optId: string) => {
    setGameState(prev => ({
      ...prev,
      stage2AnswerIds: {
        ...prev.stage2AnswerIds,
        [qId]: optId
      }
    }));
  };

  const handleStage2Submit = () => {
    const rc = gameState.selectedRootCause;
    if (!rc) return;

    // Check answers
    let totalSats = 0;
    let totalMors = 0;
    let combinedFeedback: string[] = [];
    const aggregatedScores: Partial<Competencies> = {};

    rc.questions.forEach((q) => {
      const selectedId = gameState.stage2AnswerIds[q.id];
      const opt = q.options.find(o => o.id === selectedId);
      if (opt) {
        // Track score modifiers
        Object.keys(opt.scores).forEach((scoreKey) => {
          const key = scoreKey as keyof Competencies;
          aggregatedScores[key] = (aggregatedScores[key] || 0) + (opt.scores[key] || 0);
        });

        if (opt.isCorrect) {
          totalSats += 10;
          totalMors += 5;
        } else {
          totalSats -= 10;
          totalMors -= 5;
        }
        combinedFeedback.push(`${q.text.slice(0, 30)}...: ${opt.feedback}`);
      }
    });

    applyScoreUpdate(aggregatedScores, totalSats, totalMors);

    setGameState(prev => ({
      ...prev,
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: 2,
          title: `Fact-Finding: ${rc.title}`,
          text: `Investigated queue root cause: ${rc.title}`,
          feedback: combinedFeedback.join(' | '),
          scoreDiff: aggregatedScores
        }
      ]
    }));

    setActiveFeedbackText(`Forensic Report Completed!\n\nRoot Cause: ${rc.title}.\nYour tactical approach has been audited by compliance.`);
    setActiveFeedbackScoreDiff(aggregatedScores);
    setShowFeedback(true);
  };

  // --- STAGE 3 COICES HANDLING (2 escalations) ---
  const handleStage3Select = (optionId: string) => {
    const esc = gameState.selectedEscalations[gameState.escalationIndex];
    if (!esc) return;

    const opt = esc.options.find(o => o.id === optionId);
    if (!opt) return;

    setTempChoiceId(optionId);
    setActiveFeedbackText(opt.feedback);
    setActiveFeedbackScoreDiff(opt.scores);

    let satImpact = 0;
    let morImpact = 0;
    if (optionId.includes('empathy') || optionId.includes('recovery') || optionId.includes('assertive') || optionId.includes('focus') || optionId.includes('prof')) {
      satImpact = 15;
      morImpact = 5;
    } else if (optionId.includes('compliant') || optionId.includes('cold') || optionId.includes('timid') || optionId.includes('insist') || optionId.includes('scared')) {
      satImpact = -10;
      morImpact = -5;
    } else {
      satImpact = -25;
      morImpact = -15;
    }

    applyScoreUpdate(opt.scores, satImpact, morImpact);

    setGameState(prev => ({
      ...prev,
      stage3ChoiceIds: {
        ...prev.stage3ChoiceIds,
        [esc.id]: optionId
      },
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: 3,
          title: `Escalation Event: ${esc.title}`,
          text: opt.text,
          feedback: opt.feedback,
          scoreDiff: opt.scores
        }
      ]
    }));
    setShowFeedback(true);
  };

  // --- STAGE 4 COICES HANDLING ---
  const handleStage4Select = (optionId: string) => {
    const lead = gameState.selectedLeadership;
    if (!lead) return;

    const opt = lead.options.find(o => o.id === optionId);
    if (!opt) return;

    setTempChoiceId(optionId);
    setActiveFeedbackText(opt.feedback);
    setActiveFeedbackScoreDiff(opt.scores);

    let satImpact = 0;
    let morImpact = 0;
    if (optionId.includes('coach') || optionId.includes('defend')) {
      satImpact = 10;
      morImpact = 25;
    } else if (optionId.includes('clinical') || optionId.includes('firm')) {
      satImpact = 5;
      morImpact = -15;
    } else {
      satImpact = -10;
      morImpact = -20;
    }

    applyScoreUpdate(opt.scores, satImpact, morImpact);

    setGameState(prev => ({
      ...prev,
      stage4ChoiceId: optionId,
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: 4,
          title: `Leadership Challenge: ${lead.title}`,
          text: opt.text,
          feedback: opt.feedback,
          scoreDiff: opt.scores
        }
      ]
    }));
    setShowFeedback(true);
  };

  // --- STAGE 5 RECOVERY PLANS ---
  const handleToggleRecoveryAction = (actionId: string) => {
    setGameState(prev => {
      const isSelected = prev.selectedRecoveryActionIds.includes(actionId);
      const nextSelection = isSelected
        ? prev.selectedRecoveryActionIds.filter(id => id !== actionId)
        : [...prev.selectedRecoveryActionIds, actionId];
      
      return {
        ...prev,
        selectedRecoveryActionIds: nextSelection
      };
    });
  };

  const handleClearRecoveryPlan = () => {
    setGameState(prev => ({
      ...prev,
      selectedRecoveryActionIds: []
    }));
  };

  const handleDeployRecoveryPlan = () => {
    // Collect stats
    let totalSat = 0;
    let totalMor = 0;
    const aggregatedScores: Partial<Competencies> = {};

    gameState.selectedRecoveryActionIds.forEach((id) => {
      const act = recoveryActions.find(a => a.id === id);
      if (act) {
        totalSat += act.satisfactionImpact;
        totalMor += act.moraleImpact;
        Object.keys(act.scores).forEach((k) => {
          const key = k as keyof Competencies;
          aggregatedScores[key] = (aggregatedScores[key] || 0) + (act.scores[key] || 0);
        });
      }
    });

    applyScoreUpdate(aggregatedScores, totalSat, totalMor);

    setGameState(prev => ({
      ...prev,
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: 5,
          title: 'Deployed Service Recovery Plan',
          text: `Custom actions compiled: ${prev.selectedRecoveryActionIds.map(id => recoveryActions.find(a => a.id === id)?.name).join(', ')}`,
          feedback: `Deployed plan with resource expenditure of ${prev.selectedRecoveryActionIds.length * 15} operational units. Customer focus verified.`,
          scoreDiff: aggregatedScores
        }
      ]
    }));

    setActiveFeedbackText(`Recovery Strategy Deployed!\n\nOverall satisfaction gains mapped to premium portfolio ledger. Ready to view final resolutions.`);
    setActiveFeedbackScoreDiff(aggregatedScores);
    setShowFeedback(true);
  };

  // --- DYNAMIC EVENT TRIGGER LOGIC ---
  const triggerCrisisEvent = (stageThreshold: number) => {
    // Filter out already triggered events
    const availableEvents = dynamicEvents.filter(
      ev => ev.triggerStage === stageThreshold && !gameState.triggeredEventIds.includes(ev.id)
    );

    if (availableEvents.length === 0) return false;

    // Pick 1 randomly
    const activeEv = availableEvents[Math.floor(Math.random() * availableEvents.length)];

    setGameState(prev => ({
      ...prev,
      activeEvent: activeEv,
      triggeredEventIds: [...prev.triggeredEventIds, activeEv.id],
      step: 'event'
    }));
    return true;
  };

  const handleEventChoice = (choiceId: string) => {
    const ev = gameState.activeEvent;
    if (!ev) return;

    const opt = ev.options.find(o => o.id === choiceId);
    if (!opt) return;

    applyScoreUpdate(opt.scores, opt.satisfactionImpact || 0, opt.moraleImpact || 0);

    setGameState(prev => ({
      ...prev,
      activeEvent: null,
      step: 'playing',
      eventChoiceHistory: [...prev.eventChoiceHistory, { eventId: ev.id, choiceId }],
      feedbackLog: [
        ...prev.feedbackLog,
        {
          stage: prev.currentStage,
          title: `Crisis Event resolved: ${ev.title}`,
          text: opt.text,
          feedback: opt.feedback,
          scoreDiff: opt.scores
        }
      ]
    }));

    // Trigger immediate alert feedback
    alert(`CRISIS RESOLVED: ${opt.feedback}`);

    // If we were finishing a stage that triggered this event, progress stage
    progressToNextStage();
  };

  // --- MOVE TO NEXT STAGE ---
  const handleFeedbackContinue = () => {
    setShowFeedback(false);
    setTempChoiceId(null);

    // Calculate if we trigger a dynamic event before proceeding
    const currentSimStage = gameState.currentStage;
    let didTrigger = false;

    if (currentSimStage === 1) {
      didTrigger = triggerCrisisEvent(1);
    } else if (currentSimStage === 3 && gameState.escalationIndex === 1) {
      didTrigger = triggerCrisisEvent(3);
    } else if (currentSimStage === 5) {
      didTrigger = triggerCrisisEvent(5);
    }

    if (!didTrigger) {
      progressToNextStage();
    }
  };

  const progressToNextStage = () => {
    setGameState(prev => {
      // Stage 3 has multiple escalations (index 0 and 1)
      if (prev.currentStage === 3 && prev.escalationIndex === 0) {
        return {
          ...prev,
          escalationIndex: 1
        };
      }

      const nextStage = prev.currentStage + 1;
      
      // If Stage reaches 7, we enter evaluation/summary step
      if (nextStage > 6) {
        return {
          ...prev,
          currentStage: 6,
          step: 'summary'
        };
      }

      return {
        ...prev,
        currentStage: nextStage
      };
    });
  };

  // Determine emotional expressions for render
  const getHassanEmotion = (): any => {
    if (gameState.currentStage === 1) {
      if (gameState.stage1ChoiceId) {
        return gameState.stage1ChoiceId.includes('empathetic') ? 'neutral' : 'angry';
      }
      return 'frustrated';
    }
    if (gameState.currentStage <= 3) {
      if (gameState.satisfaction > 75) return 'neutral';
      if (gameState.satisfaction < 45) return 'angry';
      return 'frustrated';
    }
    if (gameState.currentStage === 6) {
      if (gameState.satisfaction >= 85) return 'happy';
      if (gameState.satisfaction >= 70) return 'relieved';
      return 'sad';
    }
    return 'neutral';
  };

  const getFatimaEmotion = (): any => {
    if (gameState.morale < 40) return 'sad';
    if (gameState.morale > 75) return 'happy';
    if (gameState.currentStage <= 4) return 'frustrated'; // displays nervous state
    return 'neutral';
  };

  const getSceneText = (): string => {
    switch (gameState.currentStage) {
      case 1: return 'TENSION RISING IN THE LOUNGE';
      case 2: return 'DIAGNOSTIC SYSTEM CODE SCAN';
      case 3: return 'INTENSE CLIENT COGNITIVE NEGOTIATION';
      case 4: return 'FRONT DESK PERSONNEL STRATEGIC BRIEFING';
      case 5: return 'BLUEPRINTING EXTRAORDINARY RECOVERY SYSTEM';
      case 6: return 'EXECUTIVE DISPENSATION COMPLETED';
      default: return 'TERMINAL SESSION ACTIVE';
    }
  };

  const selectedOptText1 = gameState.selectedArrivalScenario?.options.find(o => o.id === gameState.stage1ChoiceId)?.text;
  const activeEsc = gameState.selectedEscalations[gameState.escalationIndex];
  const selectedOptText3 = activeEsc?.options.find(o => o.id === gameState.stage3ChoiceIds[activeEsc?.id])?.text;
  const selectedOptText4 = gameState.selectedLeadership?.options.find(o => o.id === gameState.stage4ChoiceId)?.text;

  const currentLevelEQ = Math.min(100, Math.max(30, gameState.scores.EmotionalIntelligence * 4 + 55));
  const currentLevelComm = Math.min(100, Math.max(30, gameState.scores.Communication * 4 + 50));
  const currentLevelFocus = Math.min(100, Math.max(30, gameState.scores.CustomerFocus * 4 + 65));

  const totalPoints = Math.round((gameState.scores.CustomerFocus + gameState.scores.Communication + gameState.scores.EmotionalIntelligence + gameState.scores.Leadership + gameState.scores.ProblemSolving + gameState.scores.ServiceRecovery) * 125) + 350;

  let moraleStatusText = 'Steady';
  let moraleColorClass = 'text-blue-600 underline decoration-blue-200 decoration-4';
  if (gameState.morale >= 75) {
    moraleStatusText = 'Inspired';
    moraleColorClass = 'text-green-600 underline decoration-green-200 decoration-4';
  } else if (gameState.morale < 40) {
    moraleStatusText = 'Stressed';
    moraleColorClass = 'text-rose-600 underline decoration-rose-200 decoration-4';
  }

  let reputationText = 'Excellent';
  let reputationColorClass = 'text-green-600 font-bold';
  if (gameState.satisfaction >= 85) {
    reputationText = 'Outstanding';
    reputationColorClass = 'text-emerald-600 font-bold';
  } else if (gameState.satisfaction < 40) {
    reputationText = 'Under Review';
    reputationColorClass = 'text-rose-650 font-bold';
  } else if (gameState.satisfaction < 65) {
    reputationText = 'Vulnerable';
    reputationColorClass = 'text-yellow-600 font-bold';
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans select-none" id="applet-root">
      {/* Prime Corporate Header */}
      <header className="bg-[#1e3a8a] text-white px-6 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg border-b-4 border-blue-900" id="main-header">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-md">
            <div className="w-6 h-6 border-4 border-[#1e3a8a] transform rotate-45"></div>
          </div>
          <div>
            <h1 className="font-black text-lg leading-tight uppercase tracking-wider">Service Recovery Simulation</h1>
            <p className="text-xs text-blue-200 font-mono">Branch Manager Console • Specialist ID: #{gameState.playerName ? gameState.playerName.replace(/\s+/g, '').toUpperCase().slice(0, 8) + '-9842' : 'DIR-9842'}</p>
          </div>
        </div>

        {gameState.step === 'playing' && (
          <div className="flex items-center gap-6 flex-wrap justify-end">
            {/* Hassan Status */}
            <div className="flex items-center gap-2 bg-blue-950/45 p-2 rounded-xl border border-blue-800">
              <span className="text-[10px] uppercase font-bold text-blue-200 block leading-tight">Hassan Raza</span>
              <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg font-bold text-xs text-slate-900">
                <Smile className="w-3.5 h-3.5 text-blue-600" />
                <span>{gameState.satisfaction}%</span>
              </div>
            </div>

            {/* Fatima Status */}
            <div className="flex items-center gap-2 bg-blue-950/45 p-2 rounded-xl border border-blue-800">
              <span className="text-[10px] uppercase font-bold text-blue-200 block leading-tight">Fatima Noor</span>
              <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg font-bold text-xs text-slate-900">
                <Heart className="w-3.5 h-3.5 text-rose-500" />
                <span>{gameState.morale}%</span>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-1 shrink-0 bg-blue-900/40 px-3 py-1.5 rounded-lg border border-blue-800/60">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5, 6].map((stg) => (
                  <div
                    key={stg}
                    className={`w-4 h-1.5 rounded-full transition-all duration-300 ${
                      stg <= gameState.currentStage ? 'bg-blue-400' : 'bg-blue-950'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-blue-100">Stage {gameState.currentStage} of 6</span>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => initializeGame(gameState.playerName)}
              className="p-2 text-blue-200 hover:text-white rounded-lg hover:bg-blue-800/80 border border-blue-700 transition-colors"
              title="Reset Scenario Parameters"
              id="header-btn-reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* Content wrapper */}
      <main className="flex-1 w-full max-w-[1800px] ml-0 mr-auto px-4 md:px-8 py-6 flex flex-col justify-center">
        
        {/* Step: Intro Greeting */}
        {gameState.step === 'intro' && (
          <div className="max-w-xl mx-auto bg-white p-8 md:p-10 rounded-2xl border-4 border-blue-900 shadow-2xl space-y-6 text-center animate-scaleIn" id="intro-screen">
            <div className="w-16 h-16 bg-[#1e3a8a] text-white border-2 border-blue-900 rounded-2xl mx-auto flex items-center justify-center font-extrabold text-2xl shadow-lg transform rotate-6">
              $
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Executive Management Briefing</h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans max-w-sm mx-auto">
                Assume the role of the **Branch Director** to handle critical, real-time customer escalations, staff coaching, and service recovery plans.
              </p>
            </div>

            {/* Objective Checklist Card */}
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-left space-y-3.5">
              <span className="text-[10px] font-bold text-[#1e3a8a] uppercase font-mono tracking-wider">Your Primary Directives:</span>
              <div className="grid grid-cols-2 gap-3.5 text-xs text-slate-700">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Resolve VIP Complaints</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Maintain Team Morale</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Mitigate Sudden Crises</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> Unlock Excellence Badges</div>
              </div>
            </div>

            {/* Input Name field */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-slate-700 block">Enter Manager Official Credentials:</label>
              <input
                type="text"
                maxLength={40}
                placeholder="Manager Name (e.g. Fatima Noor)"
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a8a] hover:border-slate-300 bg-slate-50 font-medium"
                id="manager-name-input"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement;
                    initializeGame(target.value);
                  }
                }}
              />
              <span className="text-[10px] text-slate-400 block">*Press Enter to sign credentials ledger and initiate simulation. No external data is tracked.</span>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('manager-name-input') as HTMLInputElement;
                initializeGame(el?.value || 'Branch Director');
              }}
              className="w-full bg-[#1e3a8a] hover:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg border-b-4 border-blue-900 transition-colors uppercase tracking-wider"
              id="btn-start-sum"
            >
              Sign Credentials & Play
            </button>
          </div>
        )}

        {/* Step: Gameplay Stage Loops */}
        {gameState.step === 'playing' && (
          <div className="space-y-6 animate-fadeIn" id="playing-screen-root">
            
            {/* Split Screen Panel Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
              
              {/* Left Pane (3 Cols): Dialogue Flow, Location & Visual Graphic Box */}
              <div className="lg:col-span-2 lg:order-2 h-full bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col justify-between min-h-[580px] relative">
                
                {/* Dot Matrix Radial background overlay */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#1e3a8a 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                
                {/* Top header strip */}
                <div className="bg-slate-50 p-4 border-b border-slate-200/80 flex justify-between items-center z-10">
                  <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-lg shadow-sm border border-slate-200 w-fit">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[9px] font-black text-slate-550 uppercase tracking-wider">Location: Premium Banking Lounge</span>
                  </div>

                  <span className="text-[10px] font-mono tracking-wider text-[#1e3a8a] font-bold">
                    #{getSceneText().replace(/\s+/g, '_')}
                  </span>
                </div>

                {/* Main dialogue bubble stack area */}
                <div className="p-6 md:p-8 flex-1 flex flex-col space-y-6 justify-end z-10 min-h-[300px]">
                  
                  {/* Hassan's dialog (HNW Customer) */}
                  {(gameState.currentStage <= 3 || gameState.currentStage === 6) && (
                    <div className="flex flex-col items-start max-w-[85%] self-start animate-fadeIn">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-black bg-slate-800 text-white px-2 py-0.5 rounded">HASSAN RAZA</span>
                        <span className="text-[9px] text-slate-400 font-mono">14:02 PM</span>
                      </div>
                      <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-md border border-slate-200 text-slate-700 leading-relaxed text-sm">
                        <p className="font-semibold italic">
                          "{
                            gameState.currentStage === 1 ? gameState.selectedArrivalScenario?.initialDialogue :
                            gameState.currentStage === 3 ? gameState.selectedEscalations[gameState.escalationIndex]?.hassanDialogue :
                            gameState.currentStage === 6 ? (
                              gameState.satisfaction >= 85 ? "I appreciate your prompt handling, Branch Manager. You saved my deal." : "This administrative delay remains unacceptable."
                            ) : ''
                          }"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Player Manager's dynamic answer bubble after option click */}
                  {showFeedback && (
                    <div className="flex flex-col items-end max-w-[85%] self-end animate-fadeIn text-right">
                      <div className="flex items-center gap-2 mb-1.5 justify-end">
                        <span className="text-[9px] text-slate-400 font-mono">14:03 PM</span>
                        <span className="text-[10px] font-black bg-blue-100 text-blue-800 px-2 py-0.5 rounded">FATIMA & MANAGER</span>
                      </div>
                      <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-md text-white leading-relaxed text-sm text-left">
                        <p className="italic font-medium">
                          "{
                            gameState.currentStage === 1 ? selectedOptText1 :
                            gameState.currentStage === 3 ? selectedOptText3 :
                            gameState.currentStage === 4 ? selectedOptText4 : 'Processing override directives.'
                          }"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Fatima's unique dialog block */}
                  {gameState.currentStage === 4 && !showFeedback && (
                    <div className="flex flex-col items-start max-w-[85%] self-start animate-fadeIn">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-black bg-rose-800 text-white px-2 py-0.5 rounded uppercase">Fatima Noor</span>
                        <span className="text-[9px] text-slate-400 font-mono">Lounge Desk</span>
                      </div>
                      <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-md border border-slate-200 text-slate-700 leading-relaxed text-sm">
                        <p className="font-semibold italic">
                          "{gameState.selectedLeadership?.fatimaDialogue}"
                        </p>
                      </div>
                    </div>
                  )}

                </div>

                {/* Interactive Scene Illustrator (As in Design html draft) */}
                <div className="p-6 pt-0 z-10">
                  <div className="h-28 bg-slate-200 rounded-xl relative overflow-hidden shadow-inner border border-slate-300">
                    <div className="absolute bottom-0 left-10 w-28 h-24 bg-slate-400 rounded-t-full opacity-40"></div>
                    <div className="absolute bottom-0 right-10 w-32 h-26 bg-blue-400 rounded-t-full opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-xs font-bold tracking-widest font-mono uppercase">
                      SCENE // {getSceneText()}
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Pane (2 Cols): Active Options Card, Live KPI indicators & Telemetry info */}
              <div className="lg:col-span-3 lg:order-1 flex flex-col gap-6">
                
                {/* Manager Decision Board Section */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col">
                  
                  <div className="p-5 border-b border-slate-150 bg-slate-50">
                    <h2 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest">Managerial Action Required</h2>
                    <p className="text-[10px] text-slate-500 font-medium font-sans">Select the optimal response style for maximum retention.</p>
                  </div>

                  {/* Dialogue Options and UI interfaces */}
                  <div className="p-5 space-y-3">
                    {!showFeedback && (
                      <div className="space-y-3">
                        {/* Stage 1 Option buttons mapping */}
                        {gameState.currentStage === 1 && gameState.selectedArrivalScenario?.options.map((opt, idx) => (
                          <button
                            key={opt.id}
                            onClick={() => handleStage1Select(opt.id)}
                            className="w-full text-left bg-white border border-slate-200 p-3 rounded-lg hover:border-[#1e3a8a] hover:shadow-md transition-all flex items-center gap-3.5 group shadow-sm text-xs"
                            id={`stage1-opt-${opt.id}`}
                          >
                            <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-50 group-hover:text-[#1e3a8a] transition-colors shrink-0">
                              {['A', 'B', 'C', 'D'][idx] || '→'}
                            </div>
                            <p className="text-slate-700 font-semibold leading-snug">{opt.text}</p>
                          </button>
                        ))}

                        {/* Stage 2 Question panel and file review */}
                        {gameState.currentStage === 2 && gameState.selectedRootCause && (
                          <div className="space-y-4">
                            <InvestigationPanel
                              rootCause={gameState.selectedRootCause}
                              customerName="Hassan Raza"
                              selectedAnswers={gameState.stage2AnswerIds}
                              onAnswerSelected={handleStage2Select}
                            />
                            <button
                              onClick={handleStage2Submit}
                              disabled={Object.keys(gameState.stage2AnswerIds).length < 2}
                              className={`w-full font-black py-3 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs uppercase border ${
                                Object.keys(gameState.stage2AnswerIds).length >= 2
                                  ? 'bg-[#1e3a8a] border-blue-900 text-white hover:bg-blue-800'
                                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                              id="btn-submit-investigation"
                            >
                              <FileText className="w-4 h-4" />
                              <span>File Incident Diagnosis Report</span>
                            </button>
                          </div>
                        )}

                        {/* Stage 3 Multi-escalation option buttons mapping */}
                        {gameState.currentStage === 3 && gameState.selectedEscalations[gameState.escalationIndex]?.options.map((opt, idx) => (
                          <button
                            key={opt.id}
                            onClick={() => handleStage3Select(opt.id)}
                            className="w-full text-left bg-white border border-slate-200 p-3 rounded-lg hover:border-[#1e3a8a] hover:shadow-md transition-all flex items-center gap-3.5 group shadow-sm text-xs"
                            id={`stage3-opt-${opt.id}`}
                          >
                            <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-50 group-hover:text-[#1e3a8a] transition-colors shrink-0">
                              {['A', 'B', 'C', 'D'][idx] || '→'}
                            </div>
                            <p className="text-slate-700 font-semibold leading-snug">{opt.text}</p>
                          </button>
                        ))}

                        {/* Stage 4 option buttons mapping */}
                        {gameState.currentStage === 4 && gameState.selectedLeadership?.options.map((opt, idx) => (
                          <button
                            key={opt.id}
                            onClick={() => handleStage4Select(opt.id)}
                            className="w-full text-left bg-white border border-slate-200 p-4 rounded-xl hover:border-[#1e3a8a] hover:shadow-md transition-all flex items-center gap-3.5 group shadow-sm text-xs"
                            id={`stage4-opt-${opt.id}`}
                          >
                            <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-50 group-hover:text-[#1e3a8a] transition-colors shrink-0">
                              {['A', 'B', 'C', 'D'][idx] || '→'}
                            </div>
                            <p className="text-slate-700 font-semibold leading-snug">{opt.text}</p>
                          </button>
                        ))}

                        {/* Stage 5 Action selection builder */}
                        {gameState.currentStage === 5 && (
                          <div className="space-y-4">
                            <RecoveryPlanBuilder
                              availableActions={recoveryActions}
                              selectedActionIds={gameState.selectedRecoveryActionIds}
                              onToggleAction={handleToggleRecoveryAction}
                              onClearPlan={handleClearRecoveryPlan}
                              currentMorale={gameState.morale}
                              currentSatisfaction={gameState.satisfaction}
                            />
                            <button
                              onClick={handleDeployRecoveryPlan}
                              className={`w-full font-black py-3 px-6 rounded-xl shadow-lg border text-xs uppercase text-white transition-all ${
                                gameState.selectedRecoveryActionIds.length > 0
                                  ? 'bg-[#1e3a8a] hover:bg-blue-800 border-blue-900 cursor-pointer shadow-md'
                                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                              id="btn-deploy-plan"
                              disabled={gameState.selectedRecoveryActionIds.length === 0}
                            >
                              Deploy Service Recovery Plan
                            </button>
                          </div>
                        )}

                        {/* Stage 6 resolution final hand-over screen */}
                        {gameState.currentStage === 6 && (
                          <div className="space-y-4">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                              <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wide">Client Response Summary</span>
                              <p className="text-xs font-sans font-semibold text-slate-700 leading-relaxed">
                                {gameState.satisfaction >= 85 ? (
                                  `"I am deeply impressed, branch manager! This level of service recovery is exactly why my corporate balances are safe here. Our business relationship remains secure."`
                                ) : gameState.satisfaction >= 70 ? (
                                  `"Well, you have resolved my immediate deadline crisis, and these pricing waivers help ease the pain. I will keep my accounts here for now, but I expect perfect performance next time."`
                                ) : (
                                  `"I am extremely disappointed. While you eventually cleared the wire, your delay and constant administrative friction have caused me too Stress. I am moving my corporate accounts next week."`
                                )}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setGameState(prev => ({ ...prev, step: 'summary' }));
                              }}
                              className="w-full bg-[#1e3a8a] hover:bg-blue-800 border border-blue-900 text-white font-bold py-3 text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                              id="btn-goto-summary"
                            >
                              <span>Review Core Performance Audit</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Integrated custom modal feedback to replace system alerts */}
                    {showFeedback && (
                      <div className="p-5 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-4 animate-fadeIn" id="stage-feedback-panel">
                        <span className="text-[9px] font-mono tracking-wider text-yellow-500 uppercase block font-black">Evaluation Audit Feedback</span>
                        <p className="text-xs text-slate-300 font-sans leading-relaxed whitespace-pre-line">
                          {activeFeedbackText}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                          {Object.keys(activeFeedbackScoreDiff).map((scoreKey) => {
                            const k = scoreKey as keyof Competencies;
                            const val = activeFeedbackScoreDiff[k];
                            if (!val) return null;
                            return (
                              <span key={k} className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                                val > 0 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
                              }`}>
                                {k.replace(/([A-Z])/g, ' $1').trim()}: {val > 0 ? `+${val}` : val}
                              </span>
                            );
                          })}
                        </div>

                        <button
                          onClick={handleFeedbackContinue}
                          className="w-full bg-slate-850 hover:bg-slate-800 text-white font-bold py-2.5 text-[11px] uppercase tracking-wider rounded-lg transition-colors border border-slate-700"
                          id="btn-feedback-continue"
                        >
                          Commit Decision & Proceed
                        </button>
                      </div>
                    )}
                  </div>

                </div>

                {/* Live Competency assessment bars & active data (As in Design html draft) */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 space-y-6">
                  <div>
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Live Competency Assessment</h3>
                    <div className="space-y-3.5">
                      {/* EI bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-slate-600">EMOTIONAL INTELLIGENCE</span>
                          <span className="text-[#1e3a8a]">{currentLevelEQ}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${currentLevelEQ}%` }}></div>
                        </div>
                      </div>

                      {/* COMM bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-slate-600">COMMUNICATION</span>
                          <span className="text-[#1e3a8a]">{currentLevelComm}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-400 transition-all duration-300" style={{ width: `${currentLevelComm}%` }}></div>
                        </div>
                      </div>

                      {/* CF bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-slate-600">CUSTOMER FOCUS</span>
                          <span className="text-[#1e3a8a]">{currentLevelFocus}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${currentLevelFocus}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Active Scenario Data</h3>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs space-y-2 font-medium">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Incident Type</span>
                        <span className="text-slate-900 font-bold">{gameState.selectedArrivalScenario?.title || 'Correspondent Wire Delay'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">System Status</span>
                        <span className="text-red-500 font-bold uppercase tracking-wide flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                          {gameState.selectedRootCause?.title || 'SWIFT Delay'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 text-[9px] font-black uppercase tracking-tight text-slate-400 justify-center">
                    <div className="bg-slate-50 px-2.5 py-1.5 rounded border border-slate-200">Locked: Service Champion</div>
                    <div className="bg-slate-50 px-2.5 py-1.5 rounded border border-slate-200">Locked: Retention Star</div>
                  </div>

                </div>

              </div>

            </div>

            {/* Bottom Section: Decision Timeline History Logs */}
            <div className="hidden bg-white p-6 rounded-2xl border border-slate-200 shadow-sm" id="sidebar-audit-log">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-150">
                <FileText className="w-5 h-5 text-[#1e3a8a]" />
                <div>
                  <h4 className="font-extrabold text-[#1e3a8a] text-sm uppercase tracking-wider">Lounge Decision Audit Log</h4>
                  <p className="text-[10px] text-slate-400 font-mono text-left">Compiled checklist history of simulated branch responses</p>
                </div>
              </div>

              {gameState.feedbackLog.length === 0 ? (
                <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-xs font-semibold leading-relaxed font-sans">
                  Audit trail stands clear. Decisions committed during simulation will compile here dynamically for evaluation.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 text-xs font-sans">
                  {gameState.feedbackLog.map((log, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 hover:shadow-md transition-all">
                      <div className="flex justify-between items-center text-[9px] font-mono uppercase">
                        <span className="text-[#1e3a8a] font-bold">Stage {log.stage} Entry</span>
                        <span className="text-slate-400 text-[8px]">{new Date().toLocaleTimeString()}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 leading-tight">{log.title}</h5>
                      <p className="text-slate-650 text-[11px] leading-snug italic line-clamp-1">
                        "{log.text}"
                      </p>
                      <p className="text-[10px] text-slate-500 leading-normal border-t border-slate-200/50 pt-1.5 line-clamp-2">
                        {log.feedback}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {Object.keys(log.scoreDiff).map((sk) => {
                          const k = sk as keyof Competencies;
                          const v = log.scoreDiff[k];
                          if (!v) return null;
                          return (
                            <span key={k} className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded-md ${
                              v > 0 ? 'text-emerald-700 bg-emerald-50 border border-emerald-100' : 'text-rose-600 bg-rose-50 border border-rose-100'
                            }`}>
                              {k.slice(0, 5)}: {v > 0 ? `+${v}` : v}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* Step: Final Summary & Competency Audit Reporting */}
        {gameState.step === 'summary' && (
          <AssessmentDashboard
            scores={gameState.scores}
            satisfaction={gameState.satisfaction}
            morale={gameState.morale}
            onReplay={() => {
              setGameState(prev => ({
                ...prev,
                step: 'intro'
              }));
            }}
          />
        )}
      </main>

      {/* Interactive Crisis Event Modal Overlay */}
      {gameState.step === 'event' && gameState.activeEvent && (
        <EventOverlay
          event={gameState.activeEvent}
          onChoiceSelected={handleEventChoice}
        />
      )}

      {/* Corporate Simulated Status Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 mt-auto">
        <div className="flex flex-wrap gap-6 text-center sm:text-left">
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Overall Score Rating</span>
            <span className="text-xl font-black text-[#1e3a8a] tracking-tight">{totalPoints.toLocaleString()} XP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Employee Morale Status</span>
            <span className={`text-xl font-black ${moraleColorClass}`}>
              {moraleStatusText}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Branch Reputation Tier</span>
            <span className={`text-xl font-black ${reputationColorClass}`}>
              {reputationText}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400">
          <span className="uppercase tracking-widest font-mono">Terminal Pool Active</span>
          <div className="h-4 w-[1px] bg-slate-350"></div>
          <span className="flex items-center gap-1.5 text-blue-800">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> 
            Manager Live Node
          </span>
        </div>
      </footer>

    </div>
  );
}
