export type Competency =
  | 'amlKnowledge'
  | 'riskIdentification'
  | 'compliance'
  | 'ethics'
  | 'investigation'
  | 'communication';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ScoreImpact {
  amlKnowledge?: number;
  riskIdentification?: number;
  compliance?: number;
  ethics?: number;
  investigation?: number;
  communication?: number;
}

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
  scoreImpact: ScoreImpact;
}

export interface CharacterDialogue {
  characterName: string;
  avatarType: 'client_vip' | 'client_angry' | 'client_normal' | 'branch_manager' | 'regulator' | 'auditor' | 'compliance_officer' | 'whistleblower' | 'media';
  dialogueText: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  primaryCompetency: Competency;
  narrative: string;
  dialogues?: CharacterDialogue[];
  contextHtml?: string;
  options: Option[];
  
  // Specific for Investigation Stage
  investigationData?: {
    customerProfile: {
      name: string;
      age: number;
      occupation: string;
      riskRating: 'Low' | 'Medium' | 'High' | 'Critical';
      joinedDate: string;
      monthlyIncomeDeclared: string;
    };
    transactionHistory: Array<{
      date: string;
      description: string;
      amount: string;
      type: 'Debit' | 'Credit';
      locationOrChannel: string;
    }>;
    beneficiaryAccounts: Array<{
      name: string;
      accountNumber: string;
      bankName: string;
      country: string;
      relationshipStatus: string;
    }>;
    sourceOfFunds: {
      declaredSource: string;
      actualObserved: string;
      documentsProvided: string;
    };
    riskFlags: string[];
  };
}

export interface RandomEvent {
  id: string;
  title: string;
  type: 'regulator' | 'audit' | 'whistleblower' | 'media' | 'error' | 'pep' | 'risk_country';
  description: string;
  dialogue?: CharacterDialogue;
  options: Array<{
    text: string;
    explanation: string;
    scoreImpact: ScoreImpact;
  }>;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  conditionDescription: string;
}

export interface GameState {
  currentStage: number; // 1 to 5
  currentIndexInStage: number; // 0 to max-1
  currentEvent: RandomEvent | null;
  triggeredEventIds: string[];
  eventCountTriggered: number;
  scores: Record<Competency, number>;
  selectedScenarios: Record<number, Scenario[]>; // stage num to scenarios
  answeredScenarios: Record<string, { selectedOptionId: string; timestamp: string }>;
  unlockedBadges: string[];
  playerName: string;
  playerAvatar: string;
  gameStatus: 'setup' | 'playing' | 'event' | 'assessment';
}
