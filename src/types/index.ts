export type LanguageMode = 'hinglish' | 'hindi' | 'english';

export type TabType = 
  | 'overview' 
  | 'ai-planner' 
  | 'checklist' 
  | 'pitches' 
  | 'crm' 
  | 'objections' 
  | 'advisor';

export interface UserProfile {
  name: string;
  currentStatus: string;
  selectedSkill: string;
  hoursPerDay: number;
  capital: number;
  hasLaptop: boolean;
  cityType: 'tier1' | 'tier2' | 'tier3' | 'rural';
  language: LanguageMode;
  targetMonthlyGoal: number; // default 100000
}

export interface DayTask {
  id: string;
  dayNumber: number;
  week: number;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  category: 'skill' | 'portfolio' | 'outreach' | 'closing' | 'delivery';
  estimatedHours: number;
  completed: boolean;
  completedAt?: string;
  notes?: string;
}

export interface ClientLead {
  id: string;
  businessName: string;
  contactPerson: string;
  niche: string;
  channel: 'WhatsApp' | 'Instagram' | 'LinkedIn' | 'Cold Email' | 'Cold Call' | 'In-Person' | 'Referral';
  phoneOrHandle: string;
  status: 'Identified' | 'Outreach Sent' | 'Replied / Free Sample' | 'Discovery Call' | 'Proposal Sent' | 'Closed & Paid' | 'Lost';
  offeredService: string;
  dealValue: number; // in INR
  paidAmount: number;
  notes: string;
  lastContactDate: string;
}

export interface PitchTemplate {
  id: string;
  title: string;
  niche: string;
  channel: string;
  hook: string;
  bodyHinglish: string;
  bodyHindi: string;
  bodyEnglish: string;
  tips: string;
}

export interface PlaybookModel {
  id: string;
  name: string;
  nameHi: string;
  tagline: string;
  taglineHi: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Fast Track';
  mathBreakdown: string;
  mathBreakdownHi: string;
  pricingExample: string;
  deliverables: string[];
  toolsNeeded: string[];
  timelineDays: number;
  recommendedFor: string;
}

export interface ObjectionScenario {
  id: string;
  title: string;
  titleHi: string;
  clientDialogue: string;
  clientDialogueHi: string;
  realIntent: string;
  realIntentHi: string;
  recommendedScript: string;
  recommendedScriptHi: string;
  downsellOption: string;
}
