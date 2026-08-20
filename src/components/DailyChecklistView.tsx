import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckSquare, 
  Square, 
  Flame, 
  Calendar, 
  Clock, 
  Filter, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Trophy,
  RotateCcw
} from 'lucide-react';
import { DayTask, LanguageMode } from '../types';

interface DailyChecklistViewProps {
  language: LanguageMode;
  tasks: DayTask[];
  onToggleTask: (taskId: string) => void;
  onUpdateTaskNotes: (taskId: string, notes: string) => void;
  onResetTasks: () => void;
}

export const DailyChecklistView: React.FC<DailyChecklistViewProps> = ({
  language,
  tasks,
  onToggleTask,
  onUpdateTaskNotes,
  onResetTasks,
}) => {
  const [selectedWeek, setSelectedWeek] = useState<number>(0); // 0 = All Weeks
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const handleToggle = (taskId: string, wasCompleted: boolean) => {
    onToggleTask(taskId);
    if (!wasCompleted) {
      // Fire confetti celebration on completing a task!
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.8 },
      });
    }
  };

  const toggleNoteAccordion = (id: string) => {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredTasks = tasks.filter((task) => {
    const matchWeek = selectedWeek === 0 || task.week === selectedWeek;
    const matchCat = selectedCategory === 'all' || task.category === selectedCategory;
    return matchWeek && matchCat;
  });

  const getWeekTitle = (weekNum: number) => {
    switch (weekNum) {
      case 1:
        return language === 'hindi' ? 'हफ्ता 1: फाउंडेशन और 3 डेमो प्रोजेक्ट्स (Days 1–7)' : 'Week 1: Foundation & Proof of Work (Days 1–7)';
      case 2:
        return language === 'hindi' ? 'हफ्ता 2: 250 आउटरीच और फ्री पायलट (Days 8–14)' : 'Week 2: 250 Outreach Blitz & Free Pilots (Days 8–14)';
      case 3:
        return language === 'hindi' ? 'हफ्ता 3: क्लोजिंग कॉल्स और पहले ₹50,000 (Days 15–21)' : 'Week 3: Closing Discovery Calls & First ₹50k (Days 15–21)';
      case 4:
        return language === 'hindi' ? 'हफ्ता 4: ₹1,00,000 का लक्ष्य और रिटेनर्स (Days 22–30)' : 'Week 4: Hitting ₹1 Lakh & Monthly Retainers (Days 22–30)';
      default:
        return 'All 30 Days';
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header & Progress Stats */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>30-Day Step-by-Step Action Tracker</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? '30-दिन का दैनिक एक्शन कैलेंडर' : 'Daily 30-Day Action Calendar & Checklist'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'रोजाना सिर्फ आज का काम पूरा करें। 30 दिनों में 1 लाख का लक्ष्य अपने आप पूरा होगा।' 
                : 'Focus only on today’s exact task. Complete all 30 days to hit ₹1,00,000 with mathematical certainty.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to reset all task checkboxes?')) {
                  onResetTasks();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs transition-colors"
              title="Reset progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-zinc-300 font-medium flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-emerald-400" />
              {completedCount} of 30 Days Completed ({progressPercent}%)
            </span>
            <span className="text-emerald-400 font-bold font-mono">
              {30 - completedCount} Days Left
            </span>
          </div>

          <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Week & Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        
        {/* Week Selector */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {[0, 1, 2, 3, 4].map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeek(w)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedWeek === w
                  ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              {w === 0 ? 'All 30 Days' : `Week ${w}`}
            </button>
          ))}
        </div>

        {/* Category Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-500 hidden sm:inline">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-zinc-200 text-xs focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Categories</option>
            <option value="skill">Skill Learning</option>
            <option value="portfolio">Proof of Work / Demo</option>
            <option value="outreach">Outreach & Leads</option>
            <option value="closing">Closing & Sales Calls</option>
            <option value="delivery">Delivery & Retainer</option>
          </select>
        </div>

      </div>

      {/* Task Cards List */}
      <div className="space-y-3.5">
        {filteredTasks.map((task) => {
          const isNoteOpen = !!expandedNotes[task.id];

          return (
            <div
              key={task.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                task.completed
                  ? 'bg-zinc-950/60 border-zinc-800/60 opacity-80'
                  : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3.5">
                
                {/* Checkbox */}
                <button
                  type="button"
                  onClick={() => handleToggle(task.id, task.completed)}
                  className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                    task.completed
                      ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                      : 'border-2 border-zinc-600 hover:border-emerald-400 text-transparent'
                  }`}
                  aria-label={`Mark Day ${task.dayNumber} complete`}
                >
                  <CheckSquare className="w-4 h-4" />
                </button>

                {/* Task Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-800 text-emerald-400 border border-zinc-700">
                      DAY {task.dayNumber}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-800 uppercase tracking-wider">
                      {task.category}
                    </span>
                    <span className="text-[11px] text-zinc-500 flex items-center gap-1 ml-auto">
                      <Clock className="w-3 h-3" />
                      ~{task.estimatedHours} hrs
                    </span>
                  </div>

                  <h3 className={`text-sm sm:text-base font-bold ${
                    task.completed ? 'text-zinc-400 line-through' : 'text-zinc-100'
                  }`}>
                    {language === 'hindi' ? task.titleHi : task.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {language === 'hindi' ? task.descriptionHi : task.description}
                  </p>

                  {/* Notes / Reflection Section */}
                  <div className="pt-2">
                    <button
                      onClick={() => toggleNoteAccordion(task.id)}
                      className="text-[11px] text-zinc-400 hover:text-emerald-400 flex items-center gap-1 font-medium transition-colors"
                    >
                      <FileText className="w-3 h-3" />
                      <span>{task.notes ? 'View / Edit Day Notes' : '+ Add Notes / Lead Count'}</span>
                      {isNoteOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {isNoteOpen && (
                      <div className="mt-2.5 pt-2 border-t border-zinc-800">
                        <textarea
                          rows={2}
                          value={task.notes || ''}
                          onChange={(e) => onUpdateTaskNotes(task.id, e.target.value)}
                          placeholder="e.g. Sent 32 DMs today, got 3 replies from fitness coaches, made 1 sample reel..."
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500 placeholder:text-zinc-600"
                        />
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
