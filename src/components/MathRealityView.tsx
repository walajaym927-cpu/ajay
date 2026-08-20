import React, { useState } from 'react';
import { 
  Calculator, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Target, 
  DollarSign, 
  ShieldAlert, 
  Clock, 
  Briefcase, 
  Layers, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  Users
} from 'lucide-react';
import { LanguageMode, PlaybookModel } from '../types';
import { PLAYBOOKS, SCAM_WARNINGS } from '../data/defaultData';

interface MathRealityViewProps {
  language: LanguageMode;
  onSelectPlaybook: (playbook: PlaybookModel) => void;
  onStartCustomPlan: () => void;
}

export const MathRealityView: React.FC<MathRealityViewProps> = ({
  language,
  onSelectPlaybook,
  onStartCustomPlan
}) => {
  // Calculator interactive state
  const [clientPrice, setClientPrice] = useState<number>(25000);
  const [replyRatePercent, setReplyRatePercent] = useState<number>(10);
  const [closingRatePercent, setClosingRatePercent] = useState<number>(25);

  const targetMonthly = 100000;
  const clientsNeeded = Math.ceil(targetMonthly / clientPrice);
  const callsNeeded = Math.ceil(clientsNeeded / (closingRatePercent / 100));
  const repliesNeeded = callsNeeded;
  const totalOutreachNeeded = Math.ceil(repliesNeeded / (replyRatePercent / 100));
  const dailyOutreach = Math.ceil(totalOutreachNeeded / 20); // 20 working outreach days

  return (
    <div className="space-y-10 pb-16">
      
      {/* Hero Reality Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 md:p-10">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            {language === 'hindi' ? '1 महीने में 1 लाख का सीधा गणित' : language === 'english' ? 'The Real Math of ₹1,00,000 / Month' : '1 Mahine Me 1 Lakh: Reality Check & Math'}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight leading-tight">
            {language === 'hindi' ? (
              <>क्या 1 महीने में ₹1,00,000 कमाना संभव है? <span className="text-emerald-400">हाँ, अगर गणित और स्किल सही हो।</span></>
            ) : language === 'english' ? (
              <>Can you earn ₹1,00,000 in 30 days? <span className="text-emerald-400">Yes, with the right math & high-income skill.</span></>
            ) : (
              <>Kya 1 mahine me ₹1,00,000 kamana possible hai? <span className="text-emerald-400">Haan, agar Math aur Outreach sahi ho.</span></>
            )}
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            {language === 'hindi' ? (
              'बिना किसी जादुई स्कीम के, 1 लाख कमाने का सिर्फ एक ही फॉर्मूला है: किसी बिजनेस को वैल्यू देना। आपको सिर्फ 4 क्लाइंट चाहिए जो आपको ₹25,000 दें, या 10 क्लाइंट जो ₹10,000 दें। यहाँ कोई लॉटरी नहीं है, सिर्फ 30 दिनों का पक्का एक्शन प्लान है।'
            ) : language === 'english' ? (
              'Without gambling or fake schemes, there is only one formula: Sell high-value digital services to paying businesses. You only need 4 clients @ ₹25,000/mo or 10 clients @ ₹10,000/mo. Here is your zero-fluff 30-day roadmap.'
            ) : (
              'Bina kisi scam ya MLM ke, 1 Lakh kamane ka simple formula hai: Businesses ki problem solve karna. Aapko sirf 4 clients chahiye jo ₹25,000/mo de, ya 10 clients jo ₹10,000/mo de. Daily target sirf ₹3,333 hai.'
            )}
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800">
              <div className="text-xs text-zinc-400">Daily Target</div>
              <div className="text-xl font-bold text-emerald-400 mt-0.5">₹3,333 / day</div>
              <div className="text-[11px] text-zinc-500">30 days run rate</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800">
              <div className="text-xs text-zinc-400">Clients Needed</div>
              <div className="text-xl font-bold text-zinc-100 mt-0.5">4 to 5 Clients</div>
              <div className="text-[11px] text-zinc-500">@ ₹20k - ₹25k each</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800">
              <div className="text-xs text-zinc-400">Required Daily Focus</div>
              <div className="text-xl font-bold text-zinc-100 mt-0.5">4 to 6 Hours</div>
              <div className="text-[11px] text-zinc-500">Skill + Outreach</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800">
              <div className="text-xs text-zinc-400">Initial Capital Needed</div>
              <div className="text-xl font-bold text-emerald-400 mt-0.5">₹0 Investment</div>
              <div className="text-[11px] text-zinc-500">Zero upfront cost</div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onStartCustomPlan}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-bold text-sm shadow-md transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              {language === 'hindi' ? 'अपना कस्टम 30-दिन AI प्लान बनाएं' : language === 'english' ? 'Generate Your Custom AI Masterplan' : 'Apna Custom 30-Day AI Plan Banayein'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive 1 Lakh Math Simulator */}
      <section className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
              {language === 'hindi' ? '1 लाख इनकम कैलकुलेटर & आउटरीच सिम्युलेटर' : language === 'english' ? '₹1 Lakh Math & Outreach Simulator' : '1 Lakh Income & Outreach Simulator'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' ? 'देखें कि कितने क्लाइंट और कितने मैसेज से 1 लाख का लक्ष्य पूरा होगा।' : 'Adjust price per client to see exact daily outreach and discovery calls needed.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Column */}
          <div className="space-y-5 lg:col-span-2">
            
            {/* Price Per Client Slider */}
            <div className="space-y-2 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-zinc-300 font-medium">Price Per Client / Retainer:</span>
                <span className="text-emerald-400 font-bold text-base">₹{clientPrice.toLocaleString('en-IN')}/mo</span>
              </div>
              <input
                type="range"
                min={5000}
                max={50000}
                step={2500}
                value={clientPrice}
                onChange={(e) => setClientPrice(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] text-zinc-500">
                <span>₹5,000 (Starter)</span>
                <span>₹25,000 (Standard Retainer)</span>
                <span>₹50,000 (High-Ticket)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Response Rate */}
              <div className="space-y-2 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-300">Outreach Reply Rate:</span>
                  <span className="text-zinc-100 font-bold">{replyRatePercent}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={replyRatePercent}
                  onChange={(e) => setReplyRatePercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <span className="text-[10px] text-zinc-500">With free sample hook: 10% - 20%</span>
              </div>

              {/* Call to Close Rate */}
              <div className="space-y-2 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-300">Call Closing Rate:</span>
                  <span className="text-zinc-100 font-bold">{closingRatePercent}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={closingRatePercent}
                  onChange={(e) => setClosingRatePercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <span className="text-[10px] text-zinc-500">1 out of 4 calls closed = 25%</span>
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="bg-zinc-950 p-5 rounded-xl border border-emerald-500/30 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs uppercase font-semibold text-emerald-400 tracking-wider mb-3 flex items-center gap-1.5">
                <Target className="w-4 h-4" />
                Target Formula
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">Total Clients Needed:</span>
                  <span className="text-zinc-100 font-bold text-sm">{clientsNeeded} Clients</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">Discovery Calls to Conduct:</span>
                  <span className="text-zinc-100 font-bold text-sm">{callsNeeded} Calls</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-zinc-800">
                  <span className="text-zinc-400">Total Outreaches (Month):</span>
                  <span className="text-zinc-100 font-bold text-sm">{totalOutreachNeeded} Messages</span>
                </div>
                <div className="flex justify-between py-1.5 bg-emerald-500/10 px-2 rounded-lg text-emerald-300 font-semibold">
                  <span>Daily Outreach Target:</span>
                  <span className="text-emerald-400 font-bold text-sm">{dailyOutreach} messages/day</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-zinc-400 italic">
              💡 {language === 'hindi' ? 'सिर्फ 20-30 मैसेज रोज भेजें, 1 महीने में 1 लाख का लक्ष्य पक्का हासिल होगा।' : 'Just 20-30 outreaches a day mathematically guarantees hitting your ₹1 Lakh milestone.'}
            </div>
          </div>
        </div>
      </section>

      {/* 5 Proven High-Income Playbooks */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? '5 सबसे प्रैक्टिकल तरीके (Top 5 Playbooks)' : language === 'english' ? '5 Battle-Tested ₹1 Lakh Playbooks' : 'Top 5 Practical Playbooks (Zero Investment)'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' ? 'इनमें से कोई भी 1 रास्ता चुनें। 5 अलग-अलग चीजें करने की जरूरत नहीं है।' : 'Choose ONE model that fits your strengths. Focus 100% on it.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PLAYBOOKS.map((pb) => (
            <div 
              key={pb.id}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {pb.difficulty}
                  </span>
                  <span className="text-xs text-emerald-400 font-mono font-medium">
                    ⏱️ {pb.timelineDays} Days Roadmap
                  </span>
                </div>

                <h3 className="text-lg font-bold text-zinc-100">
                  {language === 'hindi' ? pb.nameHi : pb.name}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {language === 'hindi' ? pb.taglineHi : pb.tagline}
                </p>

                {/* Math breakdown badge */}
                <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs font-medium">
                  💰 {language === 'hindi' ? pb.mathBreakdownHi : pb.mathBreakdown}
                </div>

                {/* Deliverables */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wide">
                    {language === 'hindi' ? 'क्लाइंट को क्या डिलीवर करना है:' : 'What You Deliver:'}
                  </div>
                  {pb.deliverables.map((d, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                {/* Tools */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pb.toolsNeeded.map((tool, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-800/80">
                <button
                  onClick={() => onSelectPlaybook(pb)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold text-xs transition-colors"
                >
                  <span>{language === 'hindi' ? 'यह मॉडल चुनें और प्लान शुरू करें' : 'Select this Playbook & Start'}</span>
                  <ChevronRight className="w-4 h-4 text-emerald-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Crucial Scam Warning & Truth Radar */}
      <section className="rounded-2xl bg-red-950/20 border border-red-900/40 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-red-200">
              {language === 'hindi' ? '⚠️ सावधान: इन 3 फ्रॉड से बचें (जहाँ लोग 1 लाख के चक्कर में पैसे गवांते हैं)' : '⚠️ Anti-Scam Warning: Schemes that steal your money & time'}
            </h2>
            <p className="text-xs text-red-300/80">
              {language === 'hindi' ? '1 महीने में अमीर बनने के नाम पर कोई भी पैसा मांगे तो कभी न दें।' : 'Never pay any deposit or join gambling apps promising quick riches.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {SCAM_WARNINGS.map((warn, i) => (
            <div key={i} className="p-4 rounded-xl bg-zinc-950/80 border border-red-900/30 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-red-300">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                {language === 'hindi' ? warn.titleHi : warn.title}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {language === 'hindi' ? warn.realityHi : warn.reality}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
