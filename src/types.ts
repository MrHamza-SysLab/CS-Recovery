export interface Competencies {
  CustomerFocus: number;
  Communication: number;
  EmotionalIntelligence: number;
  Leadership: number;
  ProblemSolving: number;
  ServiceRecovery: number;
}

export type CompetencyKey = keyof Competencies;

export type Emotion = 'neutral' | 'happy' | 'frustrated' | 'angry' | 'sad' | 'relieved';

export interface DialogueOption {
  id: string;
  text: string;
  feedback: string;
  scores: Partial<Competencies>;
}

// Stage 1 Scenario
export interface ArrivalScenario {
  id: string;
  title: string;
  description: string;
  initialDialogue: string;
  options: DialogueOption[];
}

// Stage 2 Root Cause
export interface RootCause {
  id: string;
  title: string;
  description: string;
  internalNotes: string;
  questions: {
    id: string;
    text: string;
    options: {
      id: string;
      text: string;
      isCorrect: boolean;
      feedback: string;
      scores: Partial<Competencies>;
    }[];
  }[];
}

// Stage 3 Escalation Event
export interface EscalationEvent {
  id: string;
  title: string;
  description: string;
  hassanDialogue: string;
  options: DialogueOption[];
}

// Stage 4 Leadership Situation
export interface LeadershipSituation {
  id: string;
  title: string;
  description: string;
  fatimaDialogue: string;
  options: DialogueOption[];
}

// Stage 5 Recovery Action
export interface RecoveryAction {
  id: string;
  name: string;
  description: string;
  cost: number; // impact on resources
  moraleImpact: number;
  satisfactionImpact: number;
  scores: Partial<Competencies>;
}

// Dynamic Random Event
export interface DynamicEvent {
  id: string;
  title: string;
  description: string;
  triggerStage: number; // stage at which it triggers (1, 3, or 5)
  options: {
    id: string;
    text: string;
    feedback: string;
    scores: Partial<Competencies>;
    moraleImpact?: number;
    satisfactionImpact?: number;
  }[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requiredCompetency: CompetencyKey;
  threshold: number;
}

export interface GameState {
  playerName: string;
  currentStage: number;
  scores: Competencies;
  morale: number; // 0 to 100
  satisfaction: number; // 0 to 100
  step: 'intro' | 'playing' | 'event' | 'summary';
  
  // Selected randomized elements
  selectedArrivalScenario: ArrivalScenario | null;
  selectedRootCause: RootCause | null;
  selectedEscalations: EscalationEvent[];
  selectedLeadership: LeadershipSituation | null;
  
  // Player choices
  stage1ChoiceId: string | null;
  stage2AnswerIds: Record<string, string>; // questionId -> optionId
  stage3ChoiceIds: Record<string, string>; // escalationId -> optionId
  stage4ChoiceId: string | null;
  selectedRecoveryActionIds: string[];
  
  // Current active sub-steps
  escalationIndex: number; // 0 or 1 for Stage 3
  
  // Dynamic event states
  activeEvent: DynamicEvent | null;
  triggeredEventIds: string[];
  eventChoiceHistory: { eventId: string; choiceId: string }[];
  
  // Feedback log across stages
  feedbackLog: {
    stage: number;
    title: string;
    text: string;
    feedback: string;
    scoreDiff: Partial<Competencies>;
  }[];
}
