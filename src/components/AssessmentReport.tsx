import React from 'react';
import { Competency, Badge } from '../types';
import { 
  RefreshCw, CheckCircle, AlertTriangle, User
} from 'lucide-react';

interface AssessmentReportProps {
  playerName: string;
  playerAvatar: string;
  scores: Record<Competency, number>;
  badges: Badge[];
  onReplay: () => void;
}

export default function AssessmentReport({
  playerName,
  playerAvatar,
  scores,
  badges,
  onReplay
}: AssessmentReportProps) {
  // Convert competencies to human labels
  const competencyLabels: Record<Competency, string> = {
    amlKnowledge: 'AML Policy & Knowledge',
    riskIdentification: 'Suspicious Risk Identification',
    compliance: 'Regulatory & Action Compliance',
    ethics: 'Ethical Decision Making',
    investigation: 'Audit & File Investigation',
    communication: 'Client Communication & Ethics'
  };

  const competencyDescriptions: Record<Competency, string> = {
    amlKnowledge: 'Knowledge of local currency limits, structuring, smurfing, and FATF guidelines.',
    riskIdentification: 'Proactive detection of abnormal patterns, dormant takings, and transfer velocity.',
    compliance: 'Standard escalation, filing STR alerts on time, and adhering to OFAC blockade lists.',
    ethics: 'Maintaining branch integrity over corporate sales limits and executive interference.',
    investigation: 'Analyzing shell networks, comparing bills of lading, and tracing beneficiary linkages.',
    communication: 'De-escalating client hostility without disclosing protected research flags.'
  };

  // Convert raw points to a neat percentage on 100
  // Each stage contains questions where correct triggers yield +15 or +20, wrong ones reduce by -10 or -15.
  // Let us calculate a normalized score of 0 to 100.
  // The absolute maximum points reachable across the 15-question journey + 3 events is roughly 300 sum score across categories.
  // Let's compute a neat balanced formula: average score of the six competencies, clamped between 5 && 100.
  const calculateNormalizedScore = (): number => {
    const values = Object.values(scores);
    const averageRaw = values.reduce((sum, val) => sum + val, 0) / values.length;
    
    // Scale standard 0-100 score: starting from 50 (neutral), correct answers push it to 90/100, failures pull it lower.
    // Let's do: (averageRaw + 10) * 2.8. Let's clamp it to make sure it respects the 0-100 constraint.
    const finalVal = Math.round(Math.min(Math.max((averageRaw + 5) * 3, 35), 100));
    return finalVal;
  };

  const finalScore = calculateNormalizedScore();

  // Pick Rating Status based on score
  const getPerformanceRating = (score: number) => {
    if (score >= 90) {
      return {
        title: 'AML Champion',
        color: 'bg-emerald-900 text-white',
        banner: 'border-emerald-600 bg-emerald-50 text-emerald-950',
        desc: 'Exceptional. You have demonstrated flawless compliance judgment, stood firm against senior pressure, and isolated complex shell networks with absolute precision. Your behavior serves as the bank benchmark.'
      };
    } else if (score >= 80) {
      return {
        title: 'Compliance Professional',
        color: 'bg-blue-900 text-white',
        border: 'border-blue-500 bg-blue-50 text-blue-950',
        banner: 'border-blue-400 bg-blue-50/70 text-blue-950',
        desc: 'Highly Capable. You followed critical AML protocols, completed rigorous transaction research, and demonstrated reliable customer handling. Minor optimization in fast-paced multi-branch networks is suggested.'
      };
    } else if (score >= 70) {
      return {
        title: 'Risk Aware Officer',
        color: 'bg-amber-600 text-white',
        border: 'border-amber-300 bg-amber-50 text-amber-950',
        banner: 'border-amber-200 bg-amber-50 text-slate-900',
        desc: 'Competent. You identify basic transaction structuring and handle clients with decency. However, complex Trade-Based (TBML) networks and offshore escrow cancellations require tighter screening focus.'
      };
    } else if (score >= 60) {
      return {
        title: 'Developing Investigator',
        color: 'bg-orange-500 text-white',
        border: 'border-orange-200 bg-orange-50 text-slate-900',
        banner: 'border-orange-200 bg-orange-50 text-slate-900',
        desc: 'Initiate Status. You contain standard lobby disruption, but let high-value corporate deposits or offshore transfers bypass KYC verification. Tighter attention to CDD paperwork is needed.'
      };
    } else {
      return {
        title: 'Mandatory AML Training Required',
        color: 'bg-red-700 text-white',
        border: 'border-red-200 bg-red-50 text-slate-900',
        banner: 'border-red-200 bg-red-50 text-slate-900',
        desc: 'Non-Compliant Score. You have repeatedly compromised statutory AML policies to satisfy commercial interests, bypassed mandatory PEP controls, or failed to file required STR/CTR reports. Re-enrolling in mandatory compliance training is immediate.'
      };
    }
  };

  const rating = getPerformanceRating(finalScore);

  // Evaluate Strengths and Weaknesses
  const sortedCompetencies = (Object.keys(scores) as Competency[]).map(key => ({
    key,
    label: competencyLabels[key],
    score: scores[key],
    desc: competencyDescriptions[key]
  })).sort((a, b) => b.score - a.score);

  const strengths = sortedCompetencies.slice(0, 2);
  const areasForImprovement = sortedCompetencies.slice(-2);

  const unlockedBadges = badges.filter(b => b.unlocked).length;
  const totalRaw = (Object.values(scores) as number[]).reduce((sum, v) => sum + v, 0);
  const strongest = sortedCompetencies[0];

  return (
    <div className="min-h-[calc(100vh-2rem)] flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.08),_transparent_55%)] pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[300px_1fr]">
          <div className="bg-gradient-to-b from-slate-950 to-slate-900 text-white p-8 flex flex-col gap-8">
            <div>
              <div className="w-20 h-20 rounded-full border-4 border-slate-800 flex items-center justify-center overflow-hidden mb-4 text-4xl text-slate-800 font-bold bg-white">
                {playerAvatar ? playerAvatar : <User className="w-12 h-12 text-slate-650" />}
              </div>
              <h2 className="text-xl font-bold font-display tracking-tight">{playerName}</h2>
              <div className="text-xs text-slate-400 font-mono mt-1">OP-BRANCH-MGR #3948</div>
            </div>

            <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4">
              <div className="text-[10px] uppercase tracking-[0.18em] text-blue-200 font-semibold">Final Outcome</div>
              <div className="mt-2 text-5xl leading-none font-black text-blue-300 font-display">{finalScore}%</div>
              <div className="mt-2 text-[11px] text-slate-300 font-medium">Compliance Integrity Score</div>
            </div>
          </div>

          <div className="p-8 lg:p-10 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">Performance Designation</div>
              <span className={`w-fit px-4 py-1.5 rounded-full text-xs font-bold ${rating.color}`}>
                ★ {rating.title}
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-lg font-bold text-slate-900 font-display mb-2">Compliance Integrity Assessment</h3>
              <p className="text-sm leading-relaxed text-slate-650 font-medium">
                {rating.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Total Raw Points</div>
                <div className="mt-1 text-2xl font-extrabold text-slate-900">{totalRaw}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Strongest Skill</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{strongest.label}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Badges Earned</div>
                <div className="mt-1 text-2xl font-extrabold text-slate-900">{unlockedBadges}/{badges.length}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="text-[10px] font-mono uppercase text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Core Strengths
                </div>
                <div className="mt-3 space-y-2">
                  {strengths.map(s => (
                    <div key={s.key} className="text-xs text-emerald-950 rounded-lg border border-emerald-200/60 bg-white/70 p-2.5">
                      <strong className="block font-semibold">{s.label}</strong>
                      Excellent compliance responses observed here.
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                <div className="text-[10px] font-mono uppercase text-amber-800 font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Areas for Improvement
                </div>
                <div className="mt-3 space-y-2">
                  {areasForImprovement.map(w => (
                    <div key={w.key} className="text-xs text-amber-950 rounded-lg border border-amber-200/70 bg-white/70 p-2.5">
                      <strong className="block font-semibold">{w.label}</strong>
                      Needs tighter inspection and stricter process discipline.
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={onReplay}
                className="px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Start New Simulation Run
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
