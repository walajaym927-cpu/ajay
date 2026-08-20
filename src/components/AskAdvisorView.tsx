import React, { useState } from 'react';
import { 
  HelpCircle, 
  Sparkles, 
  RefreshCw, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Copy, 
  Check,
  Zap,
  Lightbulb
} from 'lucide-react';
import { LanguageMode, UserProfile } from '../types';

interface AskAdvisorViewProps {
  language: LanguageMode;
  userProfile: UserProfile;
}

const COMMON_QUESTIONS = [
  'Mere paas laptop nahi hai, sirf phone hai. Phone se 1 lakh kaise kamaye?',
  'Client ne message "Seen" karke chhod diya, ab follow up kaise karu?',
  'Local shops me jab direct visit karta hu toh owner milta hi nahi, kya karu?',
  'First 3 clients kahan se dhundhe bina paid ads ke?',
  'Advance payment lene ke liye direct QR code bheju ya Invoice?',
  'Kya Fiverr/Upwork se 1 mahine me 1 lakh possible hai ya Direct Outreach better hai?'
];

export const AskAdvisorView: React.FC<AskAdvisorViewProps> = ({
  language,
  userProfile,
}) => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAsk = async (queryText?: string) => {
    const activeQuery = queryText || question;
    if (!activeQuery.trim()) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ask-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuery,
          userContext: `Target: ₹1,00,000/mo. Skill: ${userProfile.selectedSkill}. Hours: ${userProfile.hoursPerDay}h/day. Device: ${userProfile.hasLaptop ? 'Laptop' : 'Phone Only'}. Status: ${userProfile.currentStatus}. City: ${userProfile.cityType}.`,
          language: language === 'hindi' ? 'Pure Hindi' : language === 'english' ? 'English' : 'Hinglish (Conversational Hindi + English)',
        }),
      });

      const data = await response.json();
      if (data.success && data.answer) {
        setAnswer(data.answer);
      } else {
        throw new Error(data.error || 'Failed to get answer from advisor.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!answer) return;
    navigator.clipboard.writeText(answer);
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
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Deep Reasoning 1-on-1 Mentor (Gemini 3.7)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? 'AI मेंटोर से कोई भी सवाल पूछें' : 'Ask the Deep Thinking Income Advisor'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'कोई भी शंका हो—लैपटॉप न होना, क्लाइंट का रिप्लाई न आना, या प्राइसिंग—यहाँ सीधा और व्यावहारिक समाधान पाएं।' 
                : 'Ask any bottleneck question about earning ₹1 Lakh/month in India with practical step-by-step guidance.'}
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Common Questions Chips */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
          <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
          {language === 'hindi' ? 'अक्सर पूछे जाने वाले सवाल (Click to Ask):' : 'Frequently Asked Questions:'}
        </div>
        <div className="flex flex-wrap gap-2">
          {COMMON_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => {
                setQuestion(q);
                handleAsk(q);
              }}
              className="text-xs text-left px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 text-zinc-300 transition-all"
            >
              💡 {q}
            </button>
          ))}
        </div>
      </div>

      {/* Question Box */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">
            {language === 'hindi' ? 'अपना सवाल यहाँ टाइप करें:' : 'Type Your Custom Question or Situation:'}
          </label>
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Mere pass laptop nahi hai, sirf Vivo phone hai. Main 30 days me video editing se 1 lakh kaise touch kar sakta hu?"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500 leading-relaxed"
          />
        </div>

        <button
          onClick={() => handleAsk()}
          disabled={loading || !question.trim()}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-zinc-950 font-bold text-sm shadow-md transition-all active:scale-[0.98]"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" />
              <span>Analyzing deeply with High Thinking Mode...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-zinc-950" />
              <span>Ask Advisor & Get Actionable Strategy</span>
            </>
          )}
        </button>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Answer Box */}
      {answer && (
        <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Advisor Response (Deep Strategy Breakdown)
            </h3>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Answer'}</span>
            </button>
          </div>

          <div className="prose prose-invert max-w-none text-xs sm:text-sm text-zinc-300 space-y-4 whitespace-pre-wrap font-sans bg-zinc-950/70 p-5 rounded-xl border border-zinc-800/80 leading-relaxed">
            {answer}
          </div>
        </div>
      )}

    </div>
  );
};
