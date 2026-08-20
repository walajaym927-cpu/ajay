import React, { useState } from 'react';
import { 
  Send, 
  Sparkles, 
  Copy, 
  Check, 
  MessageSquare, 
  Phone, 
  Mail, 
  Instagram, 
  Linkedin, 
  Zap, 
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { LanguageMode, PitchTemplate } from '../types';
import { PITCH_TEMPLATES } from '../data/defaultData';

interface PitchGeneratorViewProps {
  language: LanguageMode;
}

export const PitchGeneratorView: React.FC<PitchGeneratorViewProps> = ({ language }) => {
  const [activeSubTab, setActiveSubTab] = useState<'ai' | 'vault'>('ai');

  // AI Generator state
  const [skillType, setSkillType] = useState('Video Editing & High-Retention Reels');
  const [clientType, setClientType] = useState('Instagram Creators & Fitness Coaches');
  const [platform, setPlatform] = useState('WhatsApp & Instagram DM');
  const [angle, setAngle] = useState('Free Sample Pilot Audit Hook');
  const [clientPainPoint, setClientPainPoint] = useState('Low engagement, boring subtitles, and lack of time');
  const [loading, setLoading] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Direct WhatsApp test state
  const [testPhoneNumber, setTestPhoneNumber] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/generate-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillType,
          clientType,
          platform,
          angle,
          clientPainPoint,
          language: language === 'hindi' ? 'Pure Hindi' : language === 'english' ? 'English' : 'Hinglish (Hindi + English)',
        }),
      });

      const data = await response.json();
      if (data.success && data.scripts) {
        setGeneratedResult(data.scripts);
      } else {
        throw new Error(data.error || 'Failed to generate scripts.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getTemplateBody = (tpl: PitchTemplate) => {
    if (language === 'hindi') return tpl.bodyHindi;
    if (language === 'english') return tpl.bodyEnglish;
    return tpl.bodyHinglish;
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Send className="w-3.5 h-3.5" />
              <span>High-Conversion Outbound System</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? 'क्लाइंट पिच और कोल्ड DM जनरेटर' : 'Cold Pitch & WhatsApp Script Generator'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'क्लाइंट्स को ऐसा मैसेज भेजें जिसका रिप्लाई 40% से ज्यादा आए। AI से कस्टम पिच बनाएं या रेडीमेड टेम्पलेट्स कॉपी करें।' 
                : 'Generate tailored high-converting pitches that get replies. Never send generic spam messages.'}
            </p>
          </div>

          <div className="flex items-center bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
            <button
              onClick={() => setActiveSubTab('ai')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeSubTab === 'ai'
                  ? 'bg-zinc-800 text-emerald-400 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              AI Custom Generator
            </button>
            <button
              onClick={() => setActiveSubTab('vault')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeSubTab === 'vault'
                  ? 'bg-zinc-800 text-emerald-400 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Template Vault (Proven)
            </button>
          </div>
        </div>
      </div>

      {activeSubTab === 'ai' ? (
        /* AI Generator Form & Results */
        <div className="space-y-6">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-base font-bold text-zinc-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              {language === 'hindi' ? 'पिच कस्टमाइजर (Gemini 3.7 AI)' : 'Customize Your Pitch Parameters (Gemini 3.7)'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* Skill */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-300">Your Service / Skill</label>
                <select
                  value={skillType}
                  onChange={(e) => setSkillType(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Video Editing & High-Retention Reels">Video Editing & Reels (CapCut/Premiere)</option>
                  <option value="Local GMB Google Maps SEO & Review Booster">Local Google Maps SEO & Review Setup</option>
                  <option value="WhatsApp Business CRM & Follow-up Automation">WhatsApp Marketing & Automation</option>
                  <option value="High-Converting Landing Pages / Shopify Stores">Landing Page / Shopify Design</option>
                  <option value="B2B Remote Lead Gen & Cold Calling">Remote B2B Lead Gen & Sales Closing</option>
                  <option value="LinkedIn Founder Ghostwriting">LinkedIn Founder Ghostwriting</option>
                </select>
              </div>

              {/* Target Client */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-300">Target Client Type</label>
                <input
                  type="text"
                  value={clientType}
                  onChange={(e) => setClientType(e.target.value)}
                  placeholder="e.g. Dentists in Delhi, Gym Owners, D2C Skincare Brand, YouTube Coach"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Channel */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-300">Outreach Platform</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
                >
                  <option value="WhatsApp & Instagram DM">WhatsApp & Instagram DM (Most popular in India)</option>
                  <option value="LinkedIn Direct Message">LinkedIn InMail / DM</option>
                  <option value="Cold Email">Cold Email (B2B / Founders)</option>
                  <option value="Phone Call Pitch Script">Phone Call / Telecalling Script</option>
                  <option value="In-Person Shop Visit Script">In-Person Shop Visit Script</option>
                </select>
              </div>

              {/* Angle */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-300">Offer Angle / Hook</label>
                <select
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Free Sample Pilot Audit Hook">100% Free Sample / Pilot Asset (Highest response)</option>
                  <option value="Competitor Gap Analysis">Competitor Gap Analysis ("Competitor is beating you")</option>
                  <option value="Pay-On-Results / Revenue Guarantee">Pay on Results / Zero Upfront Risk</option>
                  <option value="Speed & Time-Saving Offer">Done-For-You ("You only record, we handle everything")</option>
                </select>
              </div>

              {/* Pain Point */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-medium text-zinc-300">Client’s Current Weakness / Pain Point</label>
                <input
                  type="text"
                  value={clientPainPoint}
                  onChange={(e) => setClientPainPoint(e.target.value)}
                  placeholder="e.g. Low Google reviews, boring video hooks, old website not loading on mobile"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-zinc-950 font-bold text-sm shadow-md transition-all active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating High-Converting Scripts (Thinking Mode)...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate 4 High-Converting Pitch Scripts</span>
                </>
              )}
            </button>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}
          </div>

          {/* Generated Result */}
          {generatedResult && (
            <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  Generated Outbound Scripts
                </h3>
                <button
                  onClick={() => handleCopy(generatedResult, 'ai-all')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
                >
                  {copiedKey === 'ai-all' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'ai-all' ? 'Copied!' : 'Copy All Scripts'}</span>
                </button>
              </div>

              <div className="prose prose-invert max-w-none text-xs sm:text-sm text-zinc-300 space-y-4 whitespace-pre-wrap font-sans bg-zinc-950/70 p-5 rounded-xl border border-zinc-800/80 leading-relaxed">
                {generatedResult}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Curated Template Vault */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PITCH_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-zinc-800 text-emerald-400 border border-zinc-700">
                    {tpl.channel}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    🎯 {tpl.niche}
                  </span>
                </div>

                <h3 className="text-base font-bold text-zinc-100">
                  {tpl.title}
                </h3>

                {/* Message preview box */}
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 text-xs text-zinc-300 font-sans whitespace-pre-wrap leading-relaxed">
                  {getTemplateBody(tpl)}
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/30 text-[11px] text-emerald-300/90 flex items-start gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Pro Tip:</strong> {tpl.tips}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleCopy(getTemplateBody(tpl), tpl.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold transition-colors"
                >
                  {copiedKey === tpl.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === tpl.id ? 'Copied to Clipboard!' : 'Copy Script'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
