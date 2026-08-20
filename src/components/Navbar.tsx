import React from 'react';
import { 
  Compass, 
  BrainCircuit, 
  CheckSquare, 
  Send, 
  Users, 
  ShieldAlert, 
  HelpCircle, 
  Sparkles,
  IndianRupee
} from 'lucide-react';
import { TabType, LanguageMode } from '../types';

interface NavbarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  language: LanguageMode;
  onToggleLanguage: (lang: LanguageMode) => void;
  totalEarnings: number;
  targetGoal: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  language,
  onToggleLanguage,
  totalEarnings,
  targetGoal
}) => {
  const tabs: { id: TabType; labelHinglish: string; labelHindi: string; labelEnglish: string; icon: React.ReactNode }[] = [
    { id: 'overview', labelHinglish: '1 Lakh Playbooks', labelHindi: '1 लाख प्लेबुक्स', labelEnglish: '1 Lakh Blueprint', icon: <Compass className="w-4 h-4" /> },
    { id: 'ai-planner', labelHinglish: 'AI 30-Day Masterplan', labelHindi: 'AI 30-दिन मास्टरप्लान', labelEnglish: 'AI 30-Day Plan', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'checklist', labelHinglish: '30-Day Calendar', labelHindi: '30-दिन एक्शन कैलेंडर', labelEnglish: '30-Day Action Plan', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'pitches', labelHinglish: 'Pitch & DM Generator', labelHindi: 'पिच और DM जनरेटर', labelEnglish: 'Pitch Generator', icon: <Send className="w-4 h-4" /> },
    { id: 'crm', labelHinglish: 'Client CRM & Pipeline', labelHindi: 'क्लाइंट पाइपलाइन CRM', labelEnglish: 'Client Pipeline', icon: <Users className="w-4 h-4" /> },
    { id: 'objections', labelHinglish: 'Objection Coach', labelHindi: 'ऑब्जेक्शन कोच', labelEnglish: 'Objection Coach', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'advisor', labelHinglish: 'Ask Advisor (AI)', labelHindi: 'सारे सवाल पूछें (AI)', labelEnglish: 'Ask Advisor (AI)', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const getLabel = (tab: typeof tabs[0]) => {
    if (language === 'hindi') return tab.labelHindi;
    if (language === 'english') return tab.labelEnglish;
    return tab.labelHinglish;
  };

  const progressPercent = Math.min(100, Math.round((totalEarnings / targetGoal) * 100));

  return (
    <header className="sticky top-0 z-40 bg-zinc-950 border-b border-zinc-800/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
              ₹1L
            </div>
            <div>
              <div className="text-base font-bold text-zinc-100 flex items-center gap-1.5 tracking-tight">
                Lakshya 1 Lakh
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Pro Engine
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Zone */}
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1">
            {tabs.map((tab) => {
              const active = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  {tab.icon}
                  <span>{getLabel(tab)}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Zone */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Revenue Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs">
              <div className="flex items-center text-zinc-400">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-400 mr-0.5" />
                <span className="font-semibold text-zinc-100">{totalEarnings.toLocaleString('en-IN')}</span>
                <span className="text-zinc-500"> / {targetGoal.toLocaleString('en-IN')}</span>
              </div>
              <div className="w-16 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-500" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-emerald-400">{progressPercent}%</span>
            </div>

            {/* Language Selector */}
            <div className="flex items-center bg-zinc-900 p-0.5 rounded-lg border border-zinc-800 text-xs font-medium">
              <button
                onClick={() => onToggleLanguage('hinglish')}
                className={`px-2 py-1 rounded transition-colors ${
                  language === 'hinglish' ? 'bg-zinc-800 text-zinc-100 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Hinglish (Hindi + English)"
              >
                Hinglish
              </button>
              <button
                onClick={() => onToggleLanguage('hindi')}
                className={`px-2 py-1 rounded transition-colors ${
                  language === 'hindi' ? 'bg-zinc-800 text-zinc-100 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="शुद्ध हिंदी"
              >
                हिंदी
              </button>
              <button
                onClick={() => onToggleLanguage('english')}
                className={`px-2 py-1 rounded transition-colors ${
                  language === 'english' ? 'bg-zinc-800 text-zinc-100 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="lg:hidden flex items-center gap-1 overflow-x-auto pb-2 pt-1 border-t border-zinc-900 no-scrollbar">
          {tabs.map((tab) => {
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-zinc-800 text-emerald-400 border border-zinc-700'
                    : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900/60'
                }`}
              >
                {tab.icon}
                <span>{getLabel(tab)}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
