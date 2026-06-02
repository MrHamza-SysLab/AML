import React, { useState } from 'react';
import { Scenario } from '../types';
import { 
  User, Calendar, DollarSign, ShieldAlert, ListFilter, 
  TrendingUp, Send, Globe, FileText, CheckCircle, 
  AlertTriangle, CreditCard, Landmark, ArrowUpRight, ArrowDownLeft 
} from 'lucide-react';

interface InvestigationDashboardProps {
  scenario: Scenario;
  selectedOptionId: string | null;
  onSelectOption: (optionId: string) => void;
  showExplanation: boolean;
}

export default function InvestigationDashboard({
  scenario,
  selectedOptionId,
  onSelectOption,
  showExplanation
}: InvestigationDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'transactions' | 'beneficiaries' | 'funds' | 'flags'>('profile');
  
  const data = scenario.investigationData;
  if (!data) return null;

  const currentOption = scenario.options.find(o => o.id === selectedOptionId);

  // Status Badge styling helper
  const getRiskColor = (rating: string) => {
    switch (rating) {
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'High': return 'bg-orange-100 text-orange-850 border-orange-250';
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-850';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full mt-2">
      {/* Investigation Details Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-[460px]">
        {/* Terminal Header */}
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
            <span className="text-xs font-mono ml-2 text-slate-350">CASE FILE: SECURE_CORE_{scenario.id.toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-1 bg-red-950/80 border border-red-800 text-red-400 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider font-semibold">
            <AlertTriangle className="w-3 h-3" /> SYSTEM TRIGGER ALERT
          </div>
        </div>

        {/* Dashboard Menu Tabs */}
        <div className="bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1 p-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'profile'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-650 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Customer Profile
          </button>
          
          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'transactions'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-650 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" /> Transaction History
          </button>
          
          <button
            onClick={() => setActiveTab('beneficiaries')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'beneficiaries'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-650 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Send className="w-3.5 h-3.5" /> Beneficiaries
          </button>
          
          <button
            onClick={() => setActiveTab('funds')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'funds'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-650 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Source of Funds
          </button>
          
          <button
            onClick={() => setActiveTab('flags')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'flags'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-650 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Risk Flags ({data.riskFlags.length})
          </button>
        </div>

        {/* Tab Content Panels */}
        <div className="p-5 flex-1 overflow-auto bg-white">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-semibold text-slate-805 text-sm">Entity Registry Information</h4>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getRiskColor(data.customerProfile.riskRating)}`}>
                  {data.customerProfile.riskRating} Risk Category
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Full Legal Name</span>
                  <div className="flex items-center gap-2 text-slate-800 text-sm font-medium">
                    <User className="w-4 h-4 text-blue-900" />
                    {data.customerProfile.name}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Primary Occupation</span>
                  <div className="flex items-center gap-2 text-slate-800 text-sm font-medium">
                    <TrendingUp className="w-4 h-4 text-theme-medium" />
                    {data.customerProfile.occupation}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Account Tenure (Established)</span>
                  <div className="flex items-center gap-2 text-slate-800 text-sm font-medium">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    {data.customerProfile.joinedDate}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Declared Monthly Income/Revenue</span>
                  <div className="flex items-center gap-2 text-slate-800 text-sm font-semibold">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    {data.customerProfile.monthlyIncomeDeclared}
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-xs leading-relaxed text-blue-900 mt-4">
                <strong>Investigator Note:</strong> Please cross-reference this registered income against the extreme transactional flow observed on the matching ledger tabs. High discrepancies represent critical AML red-flags.
              </div>
            </div>
          )}

          {/* TRANSACTIONS TAB */}
          {activeTab === 'transactions' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-800 text-sm border-b border-slate-100 pb-2">Recent Ledger Statements</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700 border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-2.5 px-3 font-semibold text-slate-550">Date</th>
                      <th className="py-2.5 px-3 font-semibold text-slate-550">Reference Description</th>
                      <th className="py-2.5 px-3 font-semibold text-slate-550">Type</th>
                      <th className="py-2.5 px-3 font-semibold text-slate-550">Amount</th>
                      <th className="py-2.5 px-3 font-semibold text-slate-550">Channel / Port</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.transactionHistory.map((tx, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="py-2 px-3 font-mono text-slate-500 text-[11px]">{tx.date}</td>
                        <td className="py-2 px-3 text-slate-800 font-medium">{tx.description}</td>
                        <td className="py-2 px-3">
                          <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            tx.type === 'Credit' 
                              ? 'bg-green-50 text-green-700 border border-green-200/50' 
                              : 'bg-red-50 text-red-700 border border-red-100'
                          }`}>
                            {tx.type === 'Credit' ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                            {tx.type}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-slate-900 font-semibold font-mono">{tx.amount}</td>
                        <td className="py-2 px-3 text-slate-600 font-medium text-[11px]">{tx.locationOrChannel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BENEFICIARIES TAB */}
          {activeTab === 'beneficiaries' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800 text-sm border-b border-slate-100 pb-2">Target Beneficiary Linkages</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.beneficiaryAccounts.map((ben, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-blue-300 transition-all">
                    <div className="flex items-start justify-between">
                      <div className="p-2 bg-blue-100 text-blue-900 rounded-lg">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-blue-200 text-blue-950 font-bold tracking-wider uppercase">
                        {ben.relationshipStatus}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div className="font-semibold text-slate-850 text-sm">{ben.name}</div>
                      <div className="text-xs text-slate-500 font-mono">Acc: {ben.accountNumber}</div>
                      <div className="text-xs text-slate-700 font-medium">{ben.bankName}</div>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-red-700 mt-2">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        Routing Jurisdiction: <span className="underline">{ben.country}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SOURCE OF FUNDS TAB */}
          {activeTab === 'funds' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800 text-sm border-b border-slate-100 pb-2">Wealth Verification Compliance</h4>
              
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <div className="text-[10px] uppercase font-semibold text-slate-450 tracking-wider">Officially Declared Source of Funds</div>
                  <p className="text-xs text-slate-800 mt-0.5 font-semibold">{data.sourceOfFunds.declaredSource}</p>
                </div>

                <div className="bg-orange-50/70 border border-orange-100 rounded-lg p-3">
                  <div className="text-[10px] uppercase font-semibold text-orange-800/80 tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-650" /> Observed Transactional reality
                  </div>
                  <p className="text-xs text-slate-800 mt-0.5 font-medium">{data.sourceOfFunds.actualObserved}</p>
                </div>

                <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-3">
                  <div className="text-[10px] uppercase font-semibold text-blue-800/80 tracking-wider">Supporting Documentation Checklist</div>
                  <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-amber-700">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Current Status: {data.sourceOfFunds.documentsProvided}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RISK FLAGS TAB */}
          {activeTab === 'flags' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-800 text-sm border-b border-slate-100 pb-2">System Risk-Engine Triggers</h4>
              <div className="space-y-2">
                {data.riskFlags.map((flag, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start p-2.5 rounded-lg bg-red-50 border border-red-100 text-red-950 text-xs">
                    <AlertTriangle className="w-4 h-4 text-red-650 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-semibold">Flag #{idx + 1}</strong>
                      <span className="text-slate-700 leading-relaxed">{flag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Decision Board Side Panel */}
      <div className="w-full lg:w-96 flex flex-col justify-between bg-slate-50 border border-slate-205 rounded-xl p-5 shadow-sm">
        <div className="space-y-4">
          <div className="bg-blue-900 text-white rounded-lg p-3">
            <h4 className="text-xs font-mono text-blue-300 uppercase tracking-wider">Current Objective</h4>
            <p className="text-sm font-semibold mt-1 leading-relaxed">
              Analyze the multiple tabs of the file folder, isolate structural discrepancies, and deploy your decision action.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] uppercase font-semibold text-slate-450 tracking-wider">Investigative Actions Available</label>
            <div className="space-y-2">
              {scenario.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                let btnStyle = 'border-slate-200 hover:border-slate-350 hover:bg-white bg-white text-slate-800';
                
                if (isSelected) {
                  if (showExplanation) {
                    btnStyle = option.isCorrect 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500' 
                      : 'border-red-500 bg-red-50 text-red-900 ring-2 ring-red-500';
                  } else {
                    btnStyle = 'border-blue-900 bg-blue-50/70 text-blue-950 ring-2 ring-blue-900';
                  }
                }

                return (
                  <button
                    key={option.id}
                    disabled={showExplanation}
                    onClick={() => onSelectOption(option.id)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition-all cursor-pointer select-none font-medium ${btnStyle}`}
                  >
                    <span className="block font-semibold mb-1">
                      {isSelected ? '✓ ' : ''} Choice Action
                    </span>
                    {option.text}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected explanation panel */}
        {showExplanation && currentOption && (
          <div className={`mt-4 p-4 rounded-xl border ${
            currentOption.isCorrect 
              ? 'bg-emerald-50 text-emerald-950 border-emerald-250' 
              : 'bg-red-50 text-red-950 border-red-200'
          }`}>
            <div className="flex items-center gap-1.5 font-bold text-xs mb-1">
              <CheckCircle className={`w-4 h-4 ${currentOption.isCorrect ? 'text-emerald-650' : 'text-red-500'}`} />
              {currentOption.isCorrect ? 'CORRECT DECISION' : 'INCORRECT ACTION VALUE'}
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{currentOption.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
