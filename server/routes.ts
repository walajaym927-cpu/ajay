import { Router, Request, Response } from 'express';
import { generateDeepThinkingStrategy } from './geminiApi.js';

export const apiRouter = Router();

// 1. Generate Custom 30-Day Masterplan
apiRouter.post('/generate-plan', async (req: Request, res: Response): Promise<void> => {
  try {
    const { skills, hoursPerDay, currentStatus, capital, targetNiche, language, experienceLevel, toolsKnown } = req.body;

    const prompt = `
Task: Create an ultra-detailed, battle-tested 30-Day Daily Action Plan to reach ₹1,00,000 (1 Lakh INR)/month.

User Profile:
- Current Status: ${currentStatus || 'Beginner / Aspiring'}
- Core Skills / Focus Area: ${skills || 'Digital Services / Freelance'}
- Daily Available Hours: ${hoursPerDay || 6} hours/day
- Initial Capital / Investment: ₹${capital || 0}
- Target Client Niche: ${targetNiche || 'Local Businesses & SMBs'}
- Experience Level: ${experienceLevel || 'Beginner with basic skills'}
- Tools/Tech they know: ${toolsKnown || 'Smartphone, PC/Laptop basic'}
- Preferred Response Language: ${language || 'Hinglish (Conversational Hindi + English)'}

Please think deeply and provide:
1. **The Math Reality Check**: How exactly ₹1,00,000 is divided (e.g. 4 clients @ ₹25k, 5 clients @ ₹20k, or 10 @ ₹10k). Why this model fits their skill.
2. **Week 1 (Days 1-7): The Unbeatable Foundation & Portfolio Assets**:
   - Exact 3 demo projects / "Proof of Work" to create without needing real clients first.
   - Day-by-day task checklist.
3. **Week 2 (Days 8-14): The Pipeline Explosion & Free Pilot Strategy**:
   - Where to find 200 high-intent leads (Google Maps, Instagram, LinkedIn, Indiamart, Apollo, Facebook Groups).
   - Daily target: e.g., 30 outreaches/day.
   - The "Free Pilot / Low-Risk" hook to get first 5 responses.
4. **Week 3 (Days 15-21): Closing Calls & Price Anchoring**:
   - How to conduct a 15-minute discovery call (Questions to ask).
   - How to quote ₹20,000-₹25,000 with confidence.
   - Closing first 2-3 paid clients.
5. **Week 4 (Days 22-30): Delivery, Retainers & Hitting the 1 Lakh Mark**:
   - Client onboarding & overdelivering.
   - Getting immediate referrals and turning monthly retainers.
6. **Top 3 Fatal Mistakes that waste 30 days** (and how to avoid them).
7. **Action Summary table** for easy reference.

Write in a highly motivating, realistic, professional ${language || 'Hinglish'} tone with clear headings, bullet points, and actionable steps.
`;

    const systemInstruction = `You are India's premier high-ticket business strategist, freelancing agency mentor, and income accelerator. You provide rigorous, zero-fluff, highly realistic advice. Use thinking mode to analyze the user's constraints and calculate precise conversion ratios and timelines.`;

    const result = await generateDeepThinkingStrategy({
      systemInstruction,
      prompt,
    });

    res.json({ success: true, plan: result });
  } catch (error: any) {
    console.error('Error generating plan:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate strategy plan.',
    });
  }
});

// 2. Generate High-Converting Pitch / Cold Script
apiRouter.post('/generate-pitch', async (req: Request, res: Response): Promise<void> => {
  try {
    const { skillType, clientType, platform, angle, language, clientPainPoint } = req.body;

    const prompt = `
Task: Generate 4 high-converting cold outreach scripts for Indian & international clients to close high-ticket deals (target ₹15,000 to ₹35,000 per client).

Details:
- Service/Skill: ${skillType}
- Target Client: ${clientType} (e.g. Gym owner, Real Estate Builder, D2C Brand, Doctor/Clinic, Creator, Tech Founder)
- Outreach Platform: ${platform} (WhatsApp, Instagram DM, LinkedIn, Cold Email, Phone Call)
- Angle/Offer Type: ${angle || 'Value-First Free Sample Audit'}
- Client Pain Point: ${clientPainPoint || 'Not enough qualified leads / Poor engagement / Outdated presence'}
- Language: ${language || 'Hinglish'}

Please generate:
1. **Option 1: The "No-Brainer Free Sample" Hook** (Lowest friction, gets high reply rate).
2. **Option 2: The "Direct Competitor Gap / Audit" Script** (Shows you did homework on their business).
3. **Option 3: The "Revenue / Lead Guarantee" Script** (For high-ticket closing).
4. **Option 4: Short 30-Second Phone Pitch Script (Hindi/Hinglish)** for calling local business owners.
5. **Follow-Up Message (Send after 48 hrs if no reply)**.

Include placeholders like [Client Name], [Business Name], [Competitor Name] so it's ready to customize in 10 seconds.
`;

    const result = await generateDeepThinkingStrategy({
      prompt,
    });

    res.json({ success: true, scripts: result });
  } catch (error: any) {
    console.error('Error generating pitch:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate outreach pitch.',
    });
  }
});

// 3. Objection Handling & Negotiation Coach
apiRouter.post('/objection-coach', async (req: Request, res: Response): Promise<void> => {
  try {
    const { objection, userResponse, serviceOffered, quotedPrice, language } = req.body;

    const prompt = `
Task: Analyze a client objection and the user's attempt to answer it, then provide an elite negotiation response that protects price and closes the deal.

Scenario:
- Service Offered: ${serviceOffered || 'Social Media & Lead Generation'}
- Quoted Price: ₹${quotedPrice || '25,000/month'}
- Client's Objection: "${objection}"
- User's Attempted Answer: "${userResponse || 'N/A (Just looking for the best answer)'}"
- Language: ${language || 'Hinglish'}

Please think deeply and provide:
1. **Psychology Analysis**: What is the client really thinking/fearing? (Trust deficit, budget constraint, or negotiating power move?)
2. **Score & Feedback on User's Attempt** (if provided, score 1-10 with constructive critique).
3. **The 3-Step Winning Formula (Acknowledge -> Reframe -> Close)**.
4. **Exact Word-for-Word Winning Script** (in ${language || 'Hinglish'}) that turns this objection into a closed deal or paid trial.
5. **Backup Compromise/Downsell Option** (so you never lose the lead, e.g., milestone payments or reduced scope for ₹15k).
`;

    const result = await generateDeepThinkingStrategy({
      prompt,
    });

    res.json({ success: true, advice: result });
  } catch (error: any) {
    console.error('Error in objection coach:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get objection coaching.',
    });
  }
});

// 4. Offer Architect (Craft Irresistible Offer)
apiRouter.post('/generate-offer', async (req: Request, res: Response): Promise<void> => {
  try {
    const { skill, targetMarket, desiredMonthlyGoal, language } = req.body;

    const prompt = `
Task: Design an "Irresistible Grand Slam Offer" that makes it unreasonable for clients to say no, to hit ₹${desiredMonthlyGoal || 100000}/month.

Skill/Service: ${skill}
Target Market: ${targetMarket}
Target Monthly Revenue: ₹${desiredMonthlyGoal || 100000}
Language: ${language || 'Hinglish'}

Provide:
1. **The Hook & Dream Outcome** (e.g. "We generate 30 high-ticket walk-in leads for your clinic in 30 days").
2. **The Deliverables Breakdown** (What you actually do, e.g. 12 Reels + Ads setup + WhatsApp Auto-responder).
3. **The Pricing Ladder**:
   - Tier 1 (Starter / Pilot): ₹15,000
   - Tier 2 (Growth / 1 Lakh engine - 4 clients): ₹25,000
   - Tier 3 (VIP Done-For-You): ₹40,000
4. **Risk Reversal Guarantee** (e.g. "If you don't get X results in 30 days, we work for free until you do").
5. **Urgency / Scarcity Reason** ("Only taking 3 businesses per pincode/city this month").
6. **Closing Pitch Summary**.
`;

    const result = await generateDeepThinkingStrategy({
      prompt,
    });

    res.json({ success: true, offer: result });
  } catch (error: any) {
    console.error('Error generating offer:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate offer.',
    });
  }
});

// 5. Deep Advisor Q&A (Complex Queries with High Thinking)
apiRouter.post('/ask-advisor', async (req: Request, res: Response): Promise<void> => {
  try {
    const { question, userContext, language } = req.body;

    const prompt = `
User Context:
${userContext || 'Aspiring earner aiming for ₹1,00,000/month in India with freelancing, digital skills, or local business services.'}

User's Question/Doubt:
"${question}"

Language: ${language || 'Hinglish'}

Instructions:
Think through this thoroughly. Provide an empathetic, razor-sharp, realistic, and instantly actionable answer. Give concrete examples, real numbers, and step-by-step guidance. If it's about scams, lack of laptop, cold outreach, client ghosting, pricing, or portfolio building, give exact solutions and resources.
`;

    const systemInstruction = `You are an elite Indian career and business mentor with 15+ years of experience helping thousands of people go from ₹0 to ₹1,00,000+ per month through ethical, sustainable digital services and sales. You analyze problems with deep logic.`;

    const result = await generateDeepThinkingStrategy({
      systemInstruction,
      prompt,
    });

    res.json({ success: true, answer: result });
  } catch (error: any) {
    console.error('Error in ask-advisor:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get answer from advisor.',
    });
  }
});
