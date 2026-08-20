import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  Clock, 
  Laptop, 
  MapPin, 
  IndianRupee, 
  Target, 
  CheckCircle2, 
  Copy, 
  Check, 
  Download, 
  RefreshCw,
  Zap,
  Flame
} from 'lucide-react';
import { LanguageMode, UserProfile } from '../types';

interface AiPlannerViewProps {
  language: LanguageMode;
  userProfile: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onApplyPlanToChecklist?: (planText: string) => void;
}

export const AiPlannerView: React.FC<AiPlannerViewProps> = ({
  language,
  userProfile,
  onUpdateProfile,
}) => {
  const [loading, setLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(() => {
    return localStorage.getItem('lakshya_saved_plan') || null;
  });
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [status, setStatus] = useState(userProfile.currentStatus || 'Student / Beginner');
  const [skill, setSkill] = useState(userProfile.selectedSkill || 'Video Editing & Instagram Reels');
  const [hours, setHours] = useState(userProfile.hoursPerDay || 6);
  const [capital, setCapital] = useState(userProfile.capital || 0);
  const [hasLaptop, setHasLaptop] = useState(userProfile.hasLaptop !== false);
  const [cityTier, setCityTier] = useState(userProfile.cityType || 'tier2');
  const [targetNiche, setTargetNiche] = useState('Local Businesses & Creators');
  const [customNotes, setCustomNotes] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setErrorMsg(null);

    // Save profile
    onUpdateProfile({
      currentStatus: status,
      selectedSkill: skill,
      hoursPerDay: hours,
      capital,
      hasLaptop,
      cityType: cityTier,
    });

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skills: skill,
          hoursPerDay: hours,
          currentStatus: status,
          capital,
          targetNiche,
          language: language === 'hindi' ? 'Pure Hindi' : language === 'english' ? 'English' : 'Hinglish (Hindi + English)',
          experienceLevel: 'Beginner to Intermediate',
          toolsKnown: `${hasLaptop ? 'Laptop Available' : 'Smartphone Only (No Laptop)'}, City Tier: ${cityTier}. Notes: ${customNotes}`,
        }),
      });

      const data = await response.json();
      if (data.success && data.plan) {
        setGeneratedPlan(data.plan);
        localStorage.setItem('lakshya_saved_plan', data.plan);
      } else {
        throw new Error(data.error || 'Failed to generate plan.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedPlan) return;
    navigator.clipboard.writeText(generatedPlan);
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
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>Gemini 3.7 • Deep Reasoning Engine</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? 'आपका व्यक्तिगत 30-दिन AI मास्टरप्लान' : language === 'english' ? 'Your Tailored 30-Day ₹1 Lakh Masterplan' : 'Apna Custom 30-Day ₹1 Lakh AI Roadmap'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'अपनी स्थिति, समय और टूल्स बताएं। AI गहराई से सोचकर आपके लिए दिन-ब-दिन का सटीक रोडमैप तैयार करेगा।' 
                : 'Input your exact hours, skills, and device. Deep thinking AI calculates exact outreach targets and milestones.'}
            </p>
          </div>
        </div>
      </div>

      {/* Input Parameters Form */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-base font-bold text-zinc-200 flex items-center gap-2">
          <Target className="w-4 h-4 text-emerald-400" />
          {language === 'hindi' ? '1. अपनी स्थिति और प्राथमिकताएं सेट करें' : '1. Configure Your Setup & Resources'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Current Status */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'आपकी वर्तमान स्थिति (Current Role)' : 'Current Occupation'}
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="College Student (Undergrad/Postgrad)">College Student / Fresher</option>
              <option value="Unemployed / Job Seeker">Job Seeker (Dedicated Full-time)</option>
              <option value="Working Professional (Part-time hours)">Working Professional (Part-time)</option>
              <option value="Beginner Freelancer">Beginner Freelancer (Want to scale)</option>
              <option value="Local Shop Owner / Business">Local Business Owner</option>
            </select>
          </div>

          {/* Skill Focus */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'कौन सी स्किल में काम करना है?' : 'Core Income Skill to Monetize'}
            </label>
            <select
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="Video Editing & Instagram Reels / Shorts">Video Editing & Reels (CapCut / Premiere)</option>
              <option value="Local GMB Google Maps SEO & WhatsApp Marketing">Local Google Maps SEO & WhatsApp Growth</option>
              <option value="B2B Remote Lead Generation & Sales Closer">Remote Sales Closer & B2B Lead Gen (High Commission)</option>
              <option value="Landing Page & Shopify Store Building">Landing Page Design (Framer / Webflow / Shopify)</option>
              <option value="Ghostwriting & LinkedIn Content Writing">LinkedIn Ghostwriting & Personal Branding</option>
              <option value="Social Media Management & Organic Growth">Social Media Management (Content + Posting)</option>
            </select>
          </div>

          {/* Daily Hours Available */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'रोज कितने घंटे दे सकते हैं?' : 'Daily Dedicated Hours'}
            </label>
            <select
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
            >
              <option value={2}>2-3 Hours / day (Part-Time)</option>
              <option value={4}>4-5 Hours / day (Serious Focus)</option>
              <option value={6}>6-8 Hours / day (Full Speed Sprint)</option>
              <option value={10}>10+ Hours / day (Extreme Beast Mode)</option>
            </select>
          </div>

          {/* Device Hardware */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'आपके पास क्या डिवाइस है?' : 'Device / Hardware Available'}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setHasLaptop(true)}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-medium transition-all ${
                  hasLaptop 
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-semibold' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                💻 Laptop / PC
              </button>
              <button
                type="button"
                onClick={() => setHasLaptop(false)}
                className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-medium transition-all ${
                  !hasLaptop 
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-semibold' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                📱 Mobile Phone Only
              </button>
            </div>
          </div>

          {/* City Tier */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'आप किस शहर/इलाके में रहते हैं?' : 'Your Location / City Type'}
            </label>
            <select
              value={cityTier}
              onChange={(e) => setCityTier(e.target.value as any)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="tier1">Tier 1 Metro (Delhi, Mumbai, Bengaluru, Pune, Hyderabad)</option>
              <option value="tier2">Tier 2 City (Jaipur, Indore, Lucknow, Chandigarh, Surat)</option>
              <option value="tier3">Tier 3 City / Small District</option>
              <option value="rural">Town / Village</option>
            </select>
          </div>

          {/* Target Niche */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-300">
              {language === 'hindi' ? 'किस प्रकार के क्लाइंट्स को टारगेट करना है?' : 'Target Client Category'}
            </label>
            <input
              type="text"
              value={targetNiche}
              onChange={(e) => setTargetNiche(e.target.value)}
              placeholder="e.g. Dentists, Real Estate, Gyms, D2C Brands, Creators"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-950 transition-all active:scale-[0.98]"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" />
                <span>Deep Thinking in Progress (Reasoning 30-Day Plan)...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-zinc-950" />
                <span>
                  {language === 'hindi' ? '30-दिन का डीप थिंकिंग मास्टरप्लान जनरेट करें' : 'Generate 30-Day Masterplan with High Thinking'}
                </span>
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

      {/* Generated Strategy Plan Display */}
      {generatedPlan && (
        <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-100">
                  {language === 'hindi' ? 'आपका 30-दिन का ब्लूप्रिंट तैयार है' : 'Your Customized 30-Day ₹1 Lakh Action Blueprint'}
                </h3>
                <span className="text-xs text-zinc-400">Powered by Gemini 3.7 Deep Reasoning</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Plan'}</span>
              </button>
            </div>
          </div>

          {/* Formatted Markdown Content */}
          <div className="prose prose-invert max-w-none text-xs sm:text-sm text-zinc-300 space-y-4 leading-relaxed whitespace-pre-wrap font-sans bg-zinc-950/60 p-5 rounded-xl border border-zinc-800/80">
            {generatedPlan}
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/40 flex items-start gap-3 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
            <div>
              <span className="font-semibold">Next Step:</span> Use the <span className="font-bold underline cursor-pointer">"30-Day Calendar"</span> and <span className="font-bold underline cursor-pointer">"Pitch Generator"</span> tabs to start sending outreaches and tracking your daily pipeline progress!
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
