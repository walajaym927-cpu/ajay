import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Sparkles, 
  RefreshCw, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  TrendingUp, 
  Copy, 
  Check,
  Zap,
  HelpCircle
} from 'lucide-react';
import { LanguageMode, ObjectionScenario } from '../types';
import { OBJECTION_SCENARIOS } from '../data/defaultData';

interface ObjectionCoachViewProps {
  language: LanguageMode;
}

export const ObjectionCoachView: React.FC<ObjectionCoachViewProps> = ({ language }) => {
  const [selectedScenario, setSelectedScenario] = useState<ObjectionScenario>(OBJECTION_SCENARIOS[0]);
  const [customObjection, setCustomObjection] = useState('');
  const [userAttempt, setUserAttempt] = useState('');
  const [serviceOffered, setServiceOffered] = useState('Monthly Reels & Video Editing Retainer');
  const [quotedPrice, setQuotedPrice] = useState('25,000');
  
  const [loading, setLoading] = useState(false);
  const [aiCoachFeedback, setAiCoachFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeObjectionText = customObjection.trim() || (language === 'hindi' ? selectedScenario.clientDialogueHi : selectedScenario.clientDialogue);

  const handleAskCoach = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/objection-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objection: activeObjectionText,
          userResponse: userAttempt,
          serviceOffered,
          quotedPrice: `₹${quotedPrice}/month`,
          language: language === 'hindi' ? 'Pure Hindi' : language === 'english' ? 'English' : 'Hinglish (Conversational Hindi + English)',
        }),
      });

      const data = await response.json();
      if (data.success && data.advice) {
        setAiCoachFeedback(data.advice);
      } else {
        throw new Error(data.error || 'Failed to get coaching advice.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyFeedback = () => {
    if (!aiCoachFeedback) return;
    navigator.clipboard.writeText(aiCoachFeedback);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>High-Ticket Closing & Negotiation Simulator</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? 'AI ऑब्जेक्शन हैंडलर और नेगोशिएशन कोच' : 'Client Objection Handling & Negotiation Coach'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'जब क्लाइंट बोले "बहुत महंगा है" या "एडवांस नहीं देंगे", तो क्या बोलना चाहिए? AI से सीखें और अपनी पिच टेस्ट करें।' 
                : 'Roleplay real client pushback and get instant deep feedback and word-for-word counter scripts.'}
            </p>
          </div>
        </div>
      </div>

      {/* Preset Objection Chips */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          {language === 'hindi' ? 'सामान्य क्लाइंट आपत्तियां (Common Objections):' : 'Select a Common Client Objection:'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {OBJECTION_SCENARIOS.map((sc) => {
            const isSelected = selectedScenario.id === sc.id && !customObjection;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSelectedScenario(sc);
                  setCustomObjection('');
                  setAiCoachFeedback(null);
                }}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  isSelected
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 shadow-sm'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <div className="font-bold mb-1">
                  {language === 'hindi' ? sc.titleHi : sc.title}
                </div>
                <div className="text-[11px] text-zinc-400 line-clamp-2">
                  "{language === 'hindi' ? sc.clientDialogueHi : sc.clientDialogue}"
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulator Practice Arena */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        
        {/* Client Speech Bubble */}
        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 font-semibold flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-red-400" />
              Client Objection on Discovery Call:
            </span>
            <span className="text-[11px] text-zinc-500 font-mono">Quoted: ₹{quotedPrice}/mo</span>
          </div>

          <div className="text-sm font-semibold text-zinc-100 italic">
            "{activeObjectionText}"
          </div>

          <div className="text-[11px] text-zinc-400 pt-1 border-t border-zinc-900">
            <strong>Hidden Psychology:</strong> {language === 'hindi' ? selectedScenario.realIntentHi : selectedScenario.realIntent}
          </div>
        </div>

        {/* Custom Objection Input (Optional) */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">
            Or Test a Custom Client Objection You Faced Today (Optional):
          </label>
          <input
            type="text"
            value={customObjection}
            onChange={(e) => setCustomObjection(e.target.value)}
            placeholder="e.g. Client said: 'Pehle 10 video bana do, agar viral gaya toh hi contract sign karenge'"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* User Response Textarea */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <label className="font-medium text-zinc-300">
              {language === 'hindi' ? 'आप इसका क्या जवाब देंगे? (अपनी पिच टाइप करें)' : 'Your Response to the Client (Practice Roleplay):'}
            </label>
            <span className="text-zinc-500 text-[11px]">Type your honest answer</span>
          </div>
          <textarea
            rows={3}
            value={userAttempt}
            onChange={(e) => setUserAttempt(e.target.value)}
            placeholder="e.g. Sir hum quality me compromise nahi karte, but agar budget kam hai toh 14-day trial kar lete hai..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500 leading-relaxed"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleAskCoach}
            disabled={loading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-zinc-950 font-bold text-sm shadow-md transition-all active:scale-[0.98]"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" />
                <span>Thinking Deeply & Analyzing Negotiation Psychology...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-zinc-950" />
                <span>Score My Response & Give Winning Script</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}
      </div>

      {/* AI Coach Detailed Feedback */}
      {aiCoachFeedback ? (
        <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              AI Negotiation Coach Analysis & Exact Script
            </h3>
            <button
              onClick={handleCopyFeedback}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Script'}</span>
            </button>
          </div>

          <div className="prose prose-invert max-w-none text-xs sm:text-sm text-zinc-300 space-y-4 whitespace-pre-wrap font-sans bg-zinc-950/70 p-5 rounded-xl border border-zinc-800/80 leading-relaxed">
            {aiCoachFeedback}
          </div>
        </div>
      ) : (
        /* Default Quick Cheat Sheet */
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <div className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Instant Winning Script for: "{selectedScenario.title}"</span>
          </div>
          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
            {language === 'hindi' ? selectedScenario.recommendedScriptHi : selectedScenario.recommendedScript}
          </div>
          <div className="text-[11px] text-zinc-400">
            💡 <strong>Smart Downsell:</strong> {selectedScenario.downsellOption}
          </div>
        </div>
      )}

    </div>
  );
};
