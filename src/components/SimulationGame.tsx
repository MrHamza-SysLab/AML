import React, { useState, useEffect } from 'react';
import { 
  GameState, Scenario, RandomEvent, Competency, 
  Option, Badge, ScoreImpact 
} from '../types';
import { 
  stage1Pool, stage2Pool, stage3Pool, stage4Pool, 
  stage5Pool, randomEventsPool, initialBadges 
} from '../data/questionPools';
import InvestigationDashboard from './InvestigationDashboard';
import AssessmentReport from './AssessmentReport';
import { 
  ShieldAlert, ShieldCheck, HelpCircle, Trophy, User, 
  Activity, ArrowRight, Play, AlertOctagon, CheckCircle2, 
  BookOpen, Star, Sparkles, BookCheck, RefreshCw, Gauge, Zap
} from 'lucide-react';

const AVATAR_OPTIONS = ['💼', '👔', '👩‍💼', '👨‍💼', '👓', '🛡️', '🕵️', '⚖️'];
const BACKGROUND_IMAGES = [
  '/assets/1.png',
  '/assets/2.png',
  '/assets/3.png',
  '/assets/4.png',
  '/assets/5.png',
  '/assets/6.png',
  '/assets/7.png'
];

function shuffleAndSelect<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export default function SimulationGame() {
  const [gameState, setGameState] = useState<GameState>({
    currentStage: 1,
    currentIndexInStage: 0,
    currentEvent: null,
    triggeredEventIds: [],
    eventCountTriggered: 0,
    scores: {
      amlKnowledge: 0,
      riskIdentification: 0,
      compliance: 0,
      ethics: 0,
      investigation: 0,
      communication: 0
    },
    selectedScenarios: { 1: [], 2: [], 3: [], 4: [], 5: [] },
    answeredScenarios: {},
    unlockedBadges: [],
    playerName: '',
    playerAvatar: '👩‍💼',
    gameStatus: 'setup'
  });

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [eventSelectedIdx, setEventSelectedIdx] = useState<number | null>(null);
  const [showEventExplanation, setShowEventExplanation] = useState<boolean>(false);
  const [ruleConfirmed, setRuleConfirmed] = useState<boolean>(false);
  const [backgroundIndex, setBackgroundIndex] = useState<number>(0);

  useEffect(() => {
    if (BACKGROUND_IMAGES.length <= 1) return;

    const sliderTimer = window.setInterval(() => {
      setBackgroundIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 3000);

    return () => window.clearInterval(sliderTimer);
  }, []);

  // Restart/Initialize Game with randomized sets
  const initGame = (nameInput: string, avatarInput: string) => {
    const s1 = shuffleAndSelect(stage1Pool, 2);
    const s2 = shuffleAndSelect(stage2Pool, 2);
    const s3 = shuffleAndSelect(stage3Pool, 2);
    const s4 = shuffleAndSelect(stage4Pool, 2);
    const s5 = shuffleAndSelect(stage5Pool, 2);

    setGameState({
      currentStage: 1,
      currentIndexInStage: 0,
      currentEvent: null,
      triggeredEventIds: [],
      eventCountTriggered: 0,
      scores: {
        amlKnowledge: 0,
        riskIdentification: 0,
        compliance: 0,
        ethics: 0,
        investigation: 0,
        communication: 0
      },
      selectedScenarios: {
        1: s1,
        2: s2,
        3: s3,
        4: s4,
        5: s5
      },
      answeredScenarios: {},
      unlockedBadges: [],
      playerName: nameInput.trim() || 'Compliance Officer',
      playerAvatar: avatarInput,
      gameStatus: 'playing'
    });
    setSelectedOptionId(null);
    setShowExplanation(false);
    setEventSelectedIdx(null);
    setShowEventExplanation(false);
  };

  // Get current active scenario representation
  const activeScenarios = gameState.selectedScenarios[gameState.currentStage] || [];
  const activeScenario: Scenario | undefined = activeScenarios[gameState.currentIndexInStage];

  // Character Dialogue styling generator
  const getCharacterAvatarDetails = (type: string) => {
    switch (type) {
      case 'client_vip': return { icon: '👑', bg: 'bg-amber-100 border-amber-300 text-amber-900', label: 'VIP Customer' };
      case 'client_angry': return { icon: '😡', bg: 'bg-red-100 border-red-300 text-red-900', label: 'Aggressive Client' };
      case 'client_normal': return { icon: '👤', bg: 'bg-blue-100 border-blue-200 text-blue-900', label: 'Customer' };
      case 'branch_manager': return { icon: '👔', bg: 'bg-indigo-100 border-indigo-200 text-indigo-900', label: 'Regional Director' };
      case 'regulator': return { icon: '🛡️', bg: 'bg-slate-900 border-slate-700 text-white', label: 'Central Auditor' };
      case 'auditor': return { icon: '🔍', bg: 'bg-purple-100 border-purple-200 text-purple-900', label: 'Integrity Lead' };
      case 'compliance_officer': return { icon: '⚖️', bg: 'bg-emerald-100 border-emerald-250 text-emerald-900', label: 'AML Specialist' };
      case 'whistleblower': return { icon: '🤫', bg: 'bg-orange-100 border-orange-200 text-orange-950', label: 'Internal Whistleblower' };
      case 'media': return { icon: '🎤', bg: 'bg-rose-100 border-rose-200 text-rose-950', label: 'News Reporter' };
      default: return { icon: '👤', bg: 'bg-gray-100 border-gray-200 text-slate-750', label: 'Bank Staff' };
    }
  };

  // Calculate difficulty dynamic levels based on progression
  const getDifficultyLevelLabel = () => {
    if (gameState.currentStage === 1) return { text: 'Easy (Stage 1 Overview)', color: 'bg-emerald-100 text-emerald-800' };
    if (gameState.currentStage <= 3) return { text: 'Medium (Stage 2-3 Investigations)', color: 'bg-amber-100 text-amber-800' };
    return { text: 'Hard (Stage 4-5 Regulatory Board)', color: 'bg-red-100 text-red-800' };
  };

  // Stage name descriptors
  const getStageTitle = (stageNum: number) => {
    switch (stageNum) {
      case 1: return 'Stage 1 – Suspicious Transaction Detection';
      case 2: return 'Stage 2 – Customer Interaction & Pressure';
      case 3: return 'Stage 3 – Investigation Phase';
      case 4: return 'Stage 4 – Compliance Critical Decision';
      case 5: return 'Stage 5 – Ethical Dilemmas';
      default: return 'Operational Case Review';
    }
  };

  const getStagePurpose = (stageNum: number) => {
    switch (stageNum) {
      case 1: return 'Risk Identification Skills';
      case 2: return 'Ethics & Communication under pressure';
      case 3: return 'Advanced Investigative Analysis';
      case 4: return 'Regulatory Awareness';
      case 5: return 'Ethical Judgment & Principle Standards';
      default: return 'General Assessment';
    }
  };

  // Handle Scenario choice selection
  const handleSelectOption = (optionId: string) => {
    if (showExplanation) return; // Prevent multiple clicks on answered scenario
    setSelectedOptionId(optionId);
    setShowExplanation(true);

    const option = activeScenario?.options.find(o => o.id === optionId);
    if (!option) return;

    // Apply score updates (positive or negative)
    const currentScores = { ...gameState.scores };
    const impact = option.scoreImpact;

    (Object.keys(impact) as Array<keyof ScoreImpact>).forEach((key) => {
      const val = impact[key];
      if (val !== undefined) {
        currentScores[key] = (currentScores[key] || 0) + val;
      }
    });

    // Record answered status
    const answeredKey = `${gameState.currentStage}_${gameState.currentIndexInStage}`;
    const updatedAnswered = {
      ...gameState.answeredScenarios,
      [answeredKey]: { selectedOptionId: optionId, timestamp: new Date().toISOString() }
    };

    setGameState(prev => ({
      ...prev,
      scores: currentScores,
      answeredScenarios: updatedAnswered
    }));
  };

  // Handles progressing past current scenario
  const handleNextScenario = () => {
    setSelectedOptionId(null);
    setShowExplanation(false);

    const currentStageTotal = activeScenarios.length;
    const isStageFinished = gameState.currentIndexInStage >= currentStageTotal - 1;

    // Trigger Random Events between stages
    // We trigger exactly 3 random events total during gameplay (e.g., after Stage 1, Stage 2, and Stage 3 finishes!)
    if (isStageFinished && gameState.currentStage < 4 && gameState.eventCountTriggered < 3) {
      // Find events not triggered yet
      const unTriggeredEvents = randomEventsPool.filter(e => !gameState.triggeredEventIds.includes(e.id));
      if (unTriggeredEvents.length > 0) {
        // Select one random event
        const chosenEvent = unTriggeredEvents[Math.floor(Math.random() * unTriggeredEvents.length)];
        setGameState(prev => ({
          ...prev,
          currentEvent: chosenEvent,
          triggeredEventIds: [...prev.triggeredEventIds, chosenEvent.id],
          eventCountTriggered: prev.eventCountTriggered + 1,
          gameStatus: 'event'
        }));
        setEventSelectedIdx(null);
        setShowEventExplanation(false);
        return;
      }
    }

    if (isStageFinished) {
      // Advance to next stage
      if (gameState.currentStage >= 5) {
        // Complete Game, trigger Assessment Screen
        setGameState(prev => ({ ...prev, gameStatus: 'assessment' }));
      } else {
        setGameState(prev => ({
          ...prev,
          currentStage: prev.currentStage + 1,
          currentIndexInStage: 0
        }));
      }
    } else {
      // Move to next scenario inside current stage
      setGameState(prev => ({
        ...prev,
        currentIndexInStage: prev.currentIndexInStage + 1
      }));
    }
  };

  // Handle choice inside Random Event
  const handleSelectEventOption = (idx: number) => {
    if (showEventExplanation) return;
    setEventSelectedIdx(idx);
    setShowEventExplanation(true);

    const event = gameState.currentEvent;
    if (!event) return;

    const option = event.options[idx];
    const currentScores = { ...gameState.scores };
    const impact = option.scoreImpact;

    (Object.keys(impact) as Array<keyof ScoreImpact>).forEach((key) => {
      const val = impact[key];
      if (val !== undefined) {
        currentScores[key] = (currentScores[key] || 0) + val;
      }
    });

    setGameState(prev => ({
      ...prev,
      scores: currentScores
    }));
  };

  // Progress past a random event popup
  const handleNextFromEvent = () => {
    setGameState(prev => ({
      ...prev,
      currentEvent: null,
      gameStatus: 'playing'
    }));

    // Check if we also need to advance the stage index now
    const currentStageTotal = activeScenarios.length;
    const isStageFinished = gameState.currentIndexInStage >= currentStageTotal - 1;

    if (isStageFinished) {
      if (gameState.currentStage >= 5) {
        setGameState(prev => ({ ...prev, gameStatus: 'assessment' }));
      } else {
        setGameState(prev => ({
          ...prev,
          currentStage: prev.currentStage + 1,
          currentIndexInStage: 0
        }));
      }
    } else {
      setGameState(prev => ({
        ...prev,
        currentIndexInStage: prev.currentIndexInStage + 1
      }));
    }

    setEventSelectedIdx(null);
    setShowEventExplanation(false);
  };

  // Dynamically calculate badge status
  const getDynamicBadges = (): Badge[] => {
    return initialBadges.map(b => {
      let isUnlocked = false;
      const s = gameState.scores;

      if (b.id === 'badge_aml_guardian') {
        // High compliance under pressure (Stage 1 and Stage 4)
        isUnlocked = (s.compliance >= 25 && s.ethics >= 15);
      } else if (b.id === 'badge_risk_hunter') {
        // Successfully uncover structural cash deposits
        isUnlocked = (s.riskIdentification >= 30);
      } else if (b.id === 'badge_compliance_expert') {
        // High scores on standard general aml knowledge (>=25)
        isUnlocked = (s.amlKnowledge >= 25);
      } else if (b.id === 'badge_investigation_master') {
        // Perfect investigation choices (>=35 investigation points)
        isUnlocked = (s.investigation >= 35);
      } else if (b.id === 'badge_ethical_leader') {
        // Highlighted ethics scores
        isUnlocked = (s.ethics >= 30);
      } else if (b.id === 'badge_crime_defender') {
        // Overall high points across all nodes
        const sumPoints = (Object.values(s) as number[]).reduce((sum, v) => sum + v, 0);
        isUnlocked = (sumPoints >= 95);
      }

      return {
        ...b,
        unlocked: isUnlocked
      };
    });
  };

  // UI Setup screen
  if (gameState.gameStatus === 'setup') {
    return (
      <div className="relative isolate max-w-5xl mx-auto py-8 px-4 overflow-visible">
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {BACKGROUND_IMAGES.map((bgImage, idx) => (
            <div
              key={bgImage}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                idx === backgroundIndex ? 'opacity-85' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${bgImage})` }}
            />
          ))}
          <div className="absolute inset-0 bg-white/20" />
        </div>
        <div className="absolute -inset-x-6 -top-2 bottom-0 z-10 overflow-hidden rounded-[14px] border border-white/45 bg-white/32 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.25)]" />
        <div className="pointer-events-none absolute -top-16 -left-10 w-56 h-56 bg-blue-400/20 blur-3xl rounded-full animate-float-orb" />
        <div className="pointer-events-none absolute -bottom-12 right-2 w-72 h-72 bg-indigo-400/20 blur-3xl rounded-full animate-float-orb" />
        <div className="text-center space-y-3 mb-8 relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/90 text-blue-900 border border-blue-200 text-xs font-semibold uppercase tracking-wider animate-soft-glow">
            <ShieldAlert className="w-4 h-4 text-blue-900" /> Statutory simulator
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-slate-900">
            AML Compliance Investigation Simulator
          </h1>
          <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            Acquire theoretical and applied experience as a Branch Operations Lead. Conduct audits, handle client pressures, inspect trade invoices, and enforce statutory banking integrity guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative z-20">
          
          {/* Form and profile config */}
          <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-xl">
            <h2 className="text-base font-bold text-slate-900 font-display flex items-center gap-2 border-b border-slate-100 pb-3 uppercase tracking-wide">
              <User className="text-blue-900 w-5 h-5" /> Investigator Profile Setup
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-mono font-bold text-slate-450 tracking-wider">Full Legal Name</label>
                <input
                  type="text"
                  placeholder="Enter employee name..."
                  value={gameState.playerName}
                  onChange={(e) => setGameState(prev => ({ ...prev, playerName: e.target.value.slice(0, 32) }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 bg-slate-50/50 text-sm font-medium focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-mono font-bold text-slate-450 tracking-wider block">Advisor Avatar Emblem</label>
                <div className="flex flex-wrap gap-2.5">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setGameState(prev => ({ ...prev, playerAvatar: av }))}
                      className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                        gameState.playerAvatar === av
                          ? 'border-blue-900 bg-blue-50/75 scale-110 shadow-md ring-2 ring-blue-900'
                          : 'border-slate-200 bg-white hover:border-slate-350 hover:scale-105 hover:-translate-y-0.5'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                disabled={!ruleConfirmed}
                onClick={() => initGame(gameState.playerName, gameState.playerAvatar)}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  ruleConfirmed 
                    ? 'bg-blue-900 hover:bg-blue-950 text-white hover:shadow-lg' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-300'
                }`}
              >
                <Play className="w-4 h-4 fill-current" /> Begin Audit Shift Duty
              </button>
              {!ruleConfirmed && (
                <p className="text-[10px] text-red-500 font-medium text-center mt-2.5">
                  You must read and acknowledge the official regulatory operating rules on the right to unlock.
                </p>
              )}
            </div>
          </div>

          {/* Guidelines on the Right */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 md:p-8 space-y-5 shadow-inner border border-blue-700/20 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.2),_transparent_50%)]" />
            <div className="pointer-events-none absolute -right-16 -top-16 w-40 h-40 border border-blue-300/20 rounded-full animate-radar-sweep" />
            <h3 className="font-bold text-sm uppercase tracking-widest font-mono text-blue-400 border-b border-slate-800 pb-2">
              OFFICIAL SYSTEM RULES OF ENGAGEMENT
            </h3>
            
            <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed font-sans">
              <li className="flex gap-2.5 items-start">
                <span className="text-blue-400 shrink-0 mt-0.5">•</span>
                <div>
                  <strong className="text-white block font-semibold">15 Interactive Scenarios</strong>
                  The training spans 5 distinct operational stages: Detection, Client Pressure, Investigation, Regulatory Escalation, and Ethics.
                </div>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="text-blue-400 shrink-0 mt-0.5">•</span>
                <div>
                  <strong className="text-white block font-semibold">Dynamic Score Updates</strong>
                  Decisions update six key operational competencies in real-time. Compliant actions increase ratings; neglectful exceptions cut points severely.
                </div>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="text-blue-400 shrink-0 mt-0.5">•</span>
                <div>
                  <strong className="text-white block font-semibold">Unannounced Random Audits</strong>
                  State bank inspectors or whistleblower disclosures can interrupt your shift at any moment, shifting scores.
                </div>
              </li>
              <li className="flex gap-2.5 items-start">
                <span className="text-blue-400 shrink-0 mt-0.5">•</span>
                <div>
                  <strong className="text-white block font-semibold">No AI Mocking</strong>
                  Every ledger, customer profile, and trade manifest is meticulously coded from official central bank compliance databases.
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-800 flex items-start gap-3">
              <input
                id="rule-accept"
                type="checkbox"
                checked={ruleConfirmed}
                onChange={(e) => setRuleConfirmed(e.target.checked)}
                className="w-4.5 h-4.5 mt-0.5 rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-0 cursor-pointer"
              />
              <label htmlFor="rule-accept" className="text-[11px] text-slate-350 cursor-pointer select-none leading-relaxed">
                I hereby acknowledge that I am responsible for banking safety, reporting structured transactions, and preserving corporate compliance guidelines.
              </label>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // UI Event Screen (Random Event Popups)
  if (gameState.gameStatus === 'event' && gameState.currentEvent) {
    const event = gameState.currentEvent;
    const dialogDetails = event.dialogue ? getCharacterAvatarDetails(event.dialogue.avatarType) : null;

    return (
      <div className="w-full min-h-[calc(100vh-2rem)] flex items-center justify-center px-4 py-8 animate-fade-in relative isolate overflow-visible">
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {BACKGROUND_IMAGES.map((bgImage, idx) => (
            <div
              key={bgImage}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                idx === backgroundIndex ? 'opacity-80' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${bgImage})` }}
            />
          ))}
          <div className="absolute inset-0 bg-slate-100/15" />
        </div>
        <div className="relative z-20 w-full max-w-5xl py-5 px-3 md:px-4">
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[14px] border border-white/45 bg-white/24 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.22)]" />
          <div className="pointer-events-none absolute top-8 left-4 z-0 h-56 w-56 rounded-full bg-blue-400/25 blur-3xl animate-float-orb" />
          <div className="pointer-events-none absolute bottom-4 right-4 z-0 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl animate-float-orb" />
          <div className="w-full max-w-4xl mx-auto bg-white/95 backdrop-blur border border-blue-200 text-slate-900 rounded-3xl shadow-2xl overflow-hidden relative z-20">
          {/* Header */}
          <div className="bg-[#1e3a8a] border-b border-blue-950/30 px-6 py-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-950/25 flex items-center justify-center border border-blue-200/60 text-white shrink-0">
              <AlertOctagon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-[0.18em] text-blue-100 uppercase font-bold">Unannounced Operational Incident</div>
              <h2 className="text-xl font-bold font-display tracking-tight text-white">{event.title}</h2>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6 bg-[radial-gradient(circle_at_top_right,_rgba(30,58,138,0.08),_transparent_55%)]">
            <p className="text-sm leading-relaxed text-slate-700 font-medium bg-blue-50/60 border border-blue-100 rounded-xl p-4">
              {event.description}
            </p>

            {/* Bubble avatar system */}
            {event.dialogue && dialogDetails && (
              <div className="bg-white border border-blue-100 p-4 rounded-xl flex gap-3 items-start shadow-sm">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border text-xl shrink-0 ${dialogDetails.bg}`}>
                  {dialogDetails.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-mono tracking-wider text-slate-500 font-semibold uppercase">{dialogDetails.label}: {event.dialogue.characterName}</div>
                  <p className="text-xs italic leading-relaxed text-slate-700">
                    "{event.dialogue.dialogueText}"
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-mono uppercase text-slate-500 tracking-[0.16em] font-bold">Deploy Immediate Executive Reaction</label>
              <div className="grid grid-cols-1 gap-3">
                {event.options.map((opt, idx) => {
                  const isSelected = eventSelectedIdx === idx;
                  let optStyle = 'border-slate-200 bg-white text-slate-800 hover:bg-blue-50 hover:border-blue-300';

                  if (isSelected) {
                    optStyle = 'border-[#1e3a8a] bg-blue-50 text-[#1e3a8a] ring-2 ring-blue-300';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={showEventExplanation}
                      onClick={() => handleSelectEventOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-xs leading-relaxed transition-all font-medium cursor-pointer ${optStyle}`}
                    >
                      <span className="block font-sans font-semibold mb-1 text-[11px] text-[#1e3a8a]">
                        {isSelected ? '✓ ' : ''} Reaction Action Option {idx + 1}
                      </span>
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation box */}
            {showEventExplanation && eventSelectedIdx !== null && (
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 space-y-3">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#1e3a8a] font-mono text-[9px] uppercase tracking-[0.14em]">
                  <CheckCircle2 className="w-4 h-4 text-[#1e3a8a]" /> Action Consequence Report
                </div>
                <p className="text-xs leading-relaxed text-slate-700">
                  {event.options[eventSelectedIdx].explanation}
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleNextFromEvent}
                    className="px-4 py-2.5 bg-[#1e3a8a] hover:bg-blue-950 text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    Resume Operational Shift <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    );
  }

  // Assessment completed screen
  if (gameState.gameStatus === 'assessment') {
    return (
      <AssessmentReport
        playerName={gameState.playerName}
        playerAvatar={gameState.playerAvatar}
        scores={gameState.scores}
        badges={getDynamicBadges()}
        onReplay={() => setGameState(prev => ({ ...prev, gameStatus: 'setup' }))}
      />
    );
  }

  // Standard Playing Case View
  const diffInfo = getDifficultyLevelLabel();
  const progressRatio = ((gameState.currentIndexInStage) / (activeScenarios.length || 1)) * 100;
  const totalScore = (Object.values(gameState.scores) as number[]).reduce((sum, val) => sum + val, 0);
  
  // Dialog settings
  const charDialogue = activeScenario?.dialogues?.[0];
  const dialogueTypeDetails = charDialogue ? getCharacterAvatarDetails(charDialogue.avatarType) : null;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pt-2 pb-10 px-1 relative isolate overflow-visible">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {BACKGROUND_IMAGES.map((bgImage, idx) => (
          <div
            key={bgImage}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              idx === backgroundIndex ? 'opacity-80' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${bgImage})` }}
          />
        ))}
        <div className="absolute inset-0 bg-white/20" />
      </div>
      <div className="absolute -inset-x-6 -top-2 -bottom-4 z-10 overflow-hidden rounded-[14px] border border-white/45 bg-white/32 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.25)]" />
      <div className="relative z-20 space-y-6">
      <div className="pointer-events-none absolute -top-16 -left-20 w-80 h-80 rounded-full bg-blue-500/15 blur-3xl animate-float-orb" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl animate-float-orb" />
      
      {/* Dynamic Top Dashboard Header */}
      <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-200 p-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-blue-50/70 to-transparent" />
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-2xl border shadow-inner animate-soft-glow">
            {gameState.playerAvatar}
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">Duty Officer</div>
            <h2 className="text-sm font-bold text-slate-900">{gameState.playerName}</h2>
          </div>
        </div>

        {/* Live score indicator values */}
        <div className="flex flex-wrap items-center gap-3 text-center relative z-10">
          <div className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl min-w-[70px] hover:-translate-y-0.5 transition-transform">
            <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Knowledge</span>
            <span className={`text-xs font-bold ${gameState.scores.amlKnowledge >= 0 ? 'text-slate-800' : 'text-red-650'}`}>
              {gameState.scores.amlKnowledge}
            </span>
          </div>

          <div className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl min-w-[70px] hover:-translate-y-0.5 transition-transform">
            <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Detection</span>
            <span className={`text-xs font-bold ${gameState.scores.riskIdentification >= 0 ? 'text-slate-800' : 'text-red-650'}`}>
              {gameState.scores.riskIdentification}
            </span>
          </div>

          <div className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl min-w-[70px] hover:-translate-y-0.5 transition-transform">
            <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Compliance</span>
            <span className={`text-xs font-bold ${gameState.scores.compliance >= 0 ? 'text-slate-800' : 'text-red-650'}`}>
              {gameState.scores.compliance}
            </span>
          </div>

          <div className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl min-w-[70px] hover:-translate-y-0.5 transition-transform">
            <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Ethics</span>
            <span className={`text-xs font-bold ${gameState.scores.ethics >= 0 ? 'text-slate-800' : 'text-red-500'}`}>
              {gameState.scores.ethics}
            </span>
          </div>

          <div className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl min-w-[70px] hover:-translate-y-0.5 transition-transform">
            <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Audit</span>
            <span className={`text-xs font-bold ${gameState.scores.investigation >= 0 ? 'text-slate-800' : 'text-red-500'}`}>
              {gameState.scores.investigation}
            </span>
          </div>
          <div className="px-3 py-1.5 bg-blue-950 text-white border border-blue-900 rounded-xl min-w-[84px]">
            <span className="text-[9px] uppercase font-bold text-blue-200 block font-mono flex items-center justify-center gap-1"><Gauge className="w-3 h-3" /> Score</span>
            <span className="text-xs font-bold">{totalScore}</span>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase inline-block ${diffInfo.color}`}>
            {diffInfo.text}
          </span>
        </div>
      </div>

      {/* Main progress bar stepper of Stages */}
      <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-200 p-5 shadow-lg space-y-4 relative z-10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1.5">
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-900">
              {getStageTitle(gameState.currentStage)}
            </h3>
            <p className="text-[11px] text-slate-450 mt-0.5">Focus Objective: {getStagePurpose(gameState.currentStage)}</p>
          </div>
          <span className="text-xs font-semibold text-slate-650 shrink-0 font-mono">
            Case {gameState.currentIndexInStage + 1} of {activeScenarios.length}
          </span>
        </div>

        {/* Stepper block indicators */}
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((st) => {
            let stepBg = 'bg-slate-100 border-slate-200';
            let stepText = 'text-slate-400';

            if (st === gameState.currentStage) {
              stepBg = 'bg-gradient-to-r from-blue-800 to-blue-950 border-blue-950 shadow-sm animate-soft-glow';
              stepText = 'text-blue-900 font-bold';
            } else if (st < gameState.currentStage) {
              stepBg = 'bg-blue-100 border-blue-200';
              stepText = 'text-slate-650';
            }

            return (
              <div key={st} className="space-y-1.5 text-center">
                <div className={`h-2.5 rounded-full border transition-all ${stepBg}`} />
                <span className={`text-[9px] hidden md:block uppercase font-bold tracking-wider ${stepText}`}>Stage {st}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* WORKSPACE AREA */}
      {activeScenario ? (
        gameState.currentStage === 3 ? (
          /* Render detailed multi-tab dashboard for Stage 3 */
          <div className="space-y-3 relative z-10">
            <div className="bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-5 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider font-mono text-blue-900 uppercase bg-blue-50 px-2 py-0.5 rounded">
                  {activeScenario.category}
                </span>
                <span className="text-[10px] font-semibold text-slate-450 font-mono">
                  REF: {activeScenario.id.toUpperCase()}
                </span>
              </div>
              <h1 className="text-base font-bold text-slate-900 font-display">{activeScenario.title}</h1>
              <p className="text-xs text-slate-600 leading-relaxed">{activeScenario.narrative}</p>
            </div>

            <InvestigationDashboard
              scenario={activeScenario}
              selectedOptionId={selectedOptionId}
              onSelectOption={handleSelectOption}
              showExplanation={showExplanation}
            />

            {/* lock next button for Stage 3 */}
            {showExplanation && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextScenario}
                  className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center gap-1.5 animate-pulse-subtle cursor-pointer"
                >
                  Confirm Audited Decision & Advance <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Render clean dialog card layout for non-dashboard Stages */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
            
            {/* Context Narrative on the left */}
            <div className="lg:col-span-2 bg-white/95 backdrop-blur rounded-2xl border border-slate-200 p-6 md:p-8 shadow-lg space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 border border-blue-105 text-[10px] font-bold text-blue-900 uppercase tracking-widest">
                    {activeScenario.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 font-mono">
                    ID: {activeScenario.id.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2">
                  <h1 className="text-lg font-bold font-display tracking-tight text-slate-900">
                    {activeScenario.title}
                  </h1>
                  <p className="text-sm leading-relaxed text-slate-705 font-medium">
                    {activeScenario.narrative}
                  </p>
                </div>

                {/* Character avatar dialog system */}
                {charDialogue && dialogueTypeDetails && (
                  <div className="bg-slate-50 border border-slate-201 p-4 rounded-xl flex gap-3.5 items-start mt-4">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center border text-2xl shrink-0 shadow-sm ${dialogueTypeDetails.bg}`}>
                      {dialogueTypeDetails.icon}
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9.5px] uppercase font-mono font-bold tracking-wider text-slate-450 block">
                        {dialogueTypeDetails.label}: {charDialogue.characterName}
                      </span>
                      <p className="text-xs leading-relaxed italic text-slate-800 font-medium">
                        "{charDialogue.dialogueText}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Learning feed explain block */}
              {showExplanation && selectedOptionId && (
                <div className={`mt-6 p-4 rounded-xl border p-4.5 ${
                  activeScenario.options.find(o => o.id === selectedOptionId)?.isCorrect
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-250'
                    : 'bg-red-50/80 text-red-950 border-red-200/50'
                }`}>
                  <div className="flex items-center gap-1.5 font-bold text-xs mb-1 font-mono uppercase tracking-wider">
                    {activeScenario.options.find(o => o.id === selectedOptionId)?.isCorrect 
                      ? <span className="text-emerald-750">✓ Correct Compliance Decision</span>
                      : <span className="text-red-750">⚡ Alert: Regulatory Risk Triggered</span>
                    }
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {activeScenario.options.find(o => o.id === selectedOptionId)?.explanation}
                  </p>
                </div>
              )}
            </div>

            {/* Answer Selector Choices on the right */}
            <div className="bg-slate-50/95 backdrop-blur border border-slate-205 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-blue-900 text-white rounded-xl p-3.5 shadow-sm text-center">
                  <h4 className="text-[10px] tracking-wider uppercase text-blue-300 font-mono font-bold">Verification Target Check</h4>
                  <p className="text-xs mt-1 leading-relaxed font-semibold">
                    Review legal limits, counterparty risks, and choose the most compliant next action below.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <label className="text-[10px] uppercase font-bold text-slate-450 tracking-wider font-mono">Strategic Choices</label>
                  <div className="space-y-2.5">
                    {activeScenario.options.map((opt) => {
                      const isSelected = selectedOptionId === opt.id;
                      let optionStyle = 'border-slate-200 hover:border-slate-350 hover:bg-white bg-white text-slate-800';

                      if (isSelected) {
                        if (showExplanation) {
                          optionStyle = opt.isCorrect
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500'
                            : 'border-red-500 bg-red-50 text-red-950 ring-2 ring-red-500';
                        } else {
                          optionStyle = 'border-blue-900 bg-blue-50 text-blue-950 ring-2 ring-blue-900';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          disabled={showExplanation}
                          onClick={() => handleSelectOption(opt.id)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition-all duration-200 cursor-pointer font-medium ${optionStyle} ${!showExplanation ? 'hover:-translate-y-0.5 hover:shadow-sm' : ''}`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* locked progress control */}
              {showExplanation && (
                <div className="pt-4">
                  <button
                    onClick={handleNextScenario}
                    className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer animate-soft-glow"
                  >
                    <Zap className="w-4 h-4" /> Lock Choice & Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

          </div>
        )
      ) : (
        <div className="bg-white border rounded-2xl p-8 text-center text-slate-450">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          No scenario selected. Please restart the training drill below.
          <div className="pt-4">
            <button
              onClick={() => setGameState(prev => ({ ...prev, gameStatus: 'setup' }))}
              className="px-4 py-2 bg-blue-900 text-white rounded-xl text-xs font-bold"
            >
              Reset Console
            </button>
          </div>
        </div>
      )}

      </div>
    </div>
  );
}

