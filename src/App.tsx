/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MathRealityView } from './components/MathRealityView';
import { AiPlannerView } from './components/AiPlannerView';
import { DailyChecklistView } from './components/DailyChecklistView';
import { PitchGeneratorView } from './components/PitchGeneratorView';
import { ClientCrmView } from './components/ClientCrmView';
import { ObjectionCoachView } from './components/ObjectionCoachView';
import { AskAdvisorView } from './components/AskAdvisorView';
import { TabType, LanguageMode, UserProfile, DayTask, ClientLead, PlaybookModel } from './types';
import { INITIAL_30_DAY_TASKS } from './data/defaultData';

const INITIAL_LEADS: ClientLead[] = [
  {
    id: 'lead-1',
    businessName: 'Dr. Mehta Dental Care',
    contactPerson: 'Dr. Rajesh Mehta',
    niche: 'Dental Clinic',
    channel: 'WhatsApp',
    phoneOrHandle: '9823011223',
    status: 'Closed & Paid',
    offeredService: 'GMB Optimization + 20 Reels Retainer',
    dealValue: 25000,
    paidAmount: 25000,
    notes: 'Signed 1-month trial! First 5 reels delivered.',
    lastContactDate: new Date().toISOString().split('T')[0],
  },
  {
    id: 'lead-2',
    businessName: 'IronFit Gym & CrossFit',
    contactPerson: 'Vikram Singh (Owner)',
    niche: 'Fitness Gym',
    channel: 'In-Person',
    phoneOrHandle: '9876543210',
    status: 'Discovery Call',
    offeredService: 'WhatsApp CRM + 15 Fitness Reels',
    dealValue: 20000,
    paidAmount: 0,
    notes: 'Loved the free sample reel. Call on Friday 4 PM to finalize contract.',
    lastContactDate: new Date().toISOString().split('T')[0],
  },
  {
    id: 'lead-3',
    businessName: 'Urban Nest Interiors',
    contactPerson: 'Pooja Sharma',
    niche: 'Interior Design',
    channel: 'Instagram',
    phoneOrHandle: '@urbannest.design',
    status: 'Replied / Free Sample',
    offeredService: 'Framer Landing Page + Lead Funnel',
    dealValue: 35000,
    paidAmount: 0,
    notes: 'Sent wireframe demo. Waiting for feedback.',
    lastContactDate: new Date().toISOString().split('T')[0],
  }
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('overview');
  
  // Language State
  const [language, setLanguage] = useState<LanguageMode>(() => {
    return (localStorage.getItem('lakshya_lang') as LanguageMode) || 'hinglish';
  });

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('lakshya_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      name: 'Pioneer',
      currentStatus: 'Student / Job Seeker',
      selectedSkill: 'Video Editing & Instagram Reels',
      hoursPerDay: 6,
      capital: 0,
      hasLaptop: true,
      cityType: 'tier2',
      language: 'hinglish',
      targetMonthlyGoal: 100000,
    };
  });

  // 30-Day Tasks State
  const [tasks, setTasks] = useState<DayTask[]>(() => {
    const saved = localStorage.getItem('lakshya_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_30_DAY_TASKS;
  });

  // CRM Leads State
  const [leads, setLeads] = useState<ClientLead[]>(() => {
    const saved = localStorage.getItem('lakshya_leads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_LEADS;
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('lakshya_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('lakshya_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('lakshya_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('lakshya_leads', JSON.stringify(leads));
  }, [leads]);

  // Compute Total Earnings from closed leads
  const totalEarnings = leads.reduce((sum, lead) => sum + (lead.paidAmount || 0), 0);

  // Handlers
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : undefined,
            }
          : t
      )
    );
  };

  const handleUpdateTaskNotes = (taskId: string, notes: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, notes } : t))
    );
  };

  const handleResetTasks = () => {
    setTasks(INITIAL_30_DAY_TASKS.map((t) => ({ ...t, completed: false, notes: undefined })));
  };

  const handleAddLead = (leadData: Omit<ClientLead, 'id'>) => {
    const newLead: ClientLead = {
      ...leadData,
      id: `lead-${Date.now()}`,
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleUpdateLead = (id: string, updates: Partial<ClientLead>) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, ...updates } : lead))
    );
  };

  const handleDeleteLead = (id: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  const handleSelectPlaybook = (playbook: PlaybookModel) => {
    setUserProfile((prev) => ({
      ...prev,
      selectedSkill: playbook.name,
    }));
    setCurrentTab('ai-planner');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* Top Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        language={language}
        onToggleLanguage={setLanguage}
        totalEarnings={totalEarnings}
        targetGoal={userProfile.targetMonthlyGoal || 100000}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        
        {currentTab === 'overview' && (
          <MathRealityView
            language={language}
            onSelectPlaybook={handleSelectPlaybook}
            onStartCustomPlan={() => setCurrentTab('ai-planner')}
          />
        )}

        {currentTab === 'ai-planner' && (
          <AiPlannerView
            language={language}
            userProfile={userProfile}
            onUpdateProfile={(p) => setUserProfile((prev) => ({ ...prev, ...p }))}
          />
        )}

        {currentTab === 'checklist' && (
          <DailyChecklistView
            language={language}
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onUpdateTaskNotes={handleUpdateTaskNotes}
            onResetTasks={handleResetTasks}
          />
        )}

        {currentTab === 'pitches' && (
          <PitchGeneratorView language={language} />
        )}

        {currentTab === 'crm' && (
          <ClientCrmView
            language={language}
            leads={leads}
            onAddLead={handleAddLead}
            onUpdateLead={handleUpdateLead}
            onDeleteLead={handleDeleteLead}
            totalEarnings={totalEarnings}
            targetGoal={userProfile.targetMonthlyGoal || 100000}
          />
        )}

        {currentTab === 'objections' && (
          <ObjectionCoachView language={language} />
        )}

        {currentTab === 'advisor' && (
          <AskAdvisorView
            language={language}
            userProfile={userProfile}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            Lakshya 1 Lakh • Zero Fluff, Pure Execution & Outreach
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>Powered by Gemini 3.1 Pro High Thinking</span>
            <span>•</span>
            <span>Target: ₹1,00,000 / Month</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
