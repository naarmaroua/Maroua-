import { useEffect, useState } from 'react';
import { AppNavigation } from './components/AppNavigation';
import { ConceptLabsSection } from './components/ConceptLabsSection';
import { LessonsSection } from './components/LessonsSection';
import { ReflectionJournalSection } from './components/ReflectionJournalSection';
import { ResourcesSection } from './components/ResourcesSection';
import { TodayAppHome } from './components/TodayAppHome';
import { LESSONS } from './data/content';
import {
  AppSection,
  DailyMoodKey,
  DailyRoutineChecks,
  JournalEntry,
  ReflectionTone,
  RoutinePlan,
} from './types';

const STORAGE_KEYS = {
  completedLessons: 'ramad_completed_lessons_v1',
  journalEntries: 'ramad_journal_entries_v1',
  routinePlan: 'ramad_routine_plan_v1',
  favoriteQuotes: 'ramad_favorite_quotes_v1',
  dailyMood: 'ramad_daily_mood_v1',
  dailyChecks: 'ramad_daily_checks_v1',
};

function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('today');
  const [journalInitialPrompt, setJournalInitialPrompt] = useState<string | null>(null);

  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.completedLessons, [])
  );

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    loadFromStorage<JournalEntry[]>(STORAGE_KEYS.journalEntries, [])
  );

  const [routinePlan, setRoutinePlan] = useState<RoutinePlan>(() =>
    loadFromStorage<RoutinePlan>(STORAGE_KEYS.routinePlan, {
      sleepAnchor: '',
      movementAnchor: '',
      connectionAnchor: '',
    })
  );

  const [favoriteQuoteIds, setFavoriteQuoteIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.favoriteQuotes, [])
  );

  const [selectedMood, setSelectedMood] = useState<DailyMoodKey | null>(() => {
    const saved = loadFromStorage<{ dateKey: string; mood: DailyMoodKey } | null>(
      STORAGE_KEYS.dailyMood,
      null
    );
    if (saved && saved.dateKey === getTodayDateKey()) {
      return saved.mood;
    }
    return null;
  });

  const [dailyChecks, setDailyChecks] = useState<DailyRoutineChecks>(() => {
    const today = getTodayDateKey();
    const saved = loadFromStorage<DailyRoutineChecks | null>(STORAGE_KEYS.dailyChecks, null);
    if (saved && saved.dateKey === today) {
      return saved;
    }
    return {
      dateKey: today,
      sleepDone: false,
      movementDone: false,
      connectionDone: false,
    };
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.completedLessons,
        JSON.stringify(completedLessonIds)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [completedLessonIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.journalEntries,
        JSON.stringify(journalEntries)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [journalEntries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.routinePlan, JSON.stringify(routinePlan));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [routinePlan]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.favoriteQuotes,
        JSON.stringify(favoriteQuoteIds)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [favoriteQuoteIds]);

  useEffect(() => {
    try {
      if (selectedMood) {
        window.localStorage.setItem(
          STORAGE_KEYS.dailyMood,
          JSON.stringify({ dateKey: getTodayDateKey(), mood: selectedMood })
        );
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [selectedMood]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.dailyChecks, JSON.stringify(dailyChecks));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [dailyChecks]);

  const handleSelectSection = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompleteLesson = (lessonId: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleToggleFavoriteQuote = (quoteId: string) => {
    setFavoriteQuoteIds((prev) =>
      prev.includes(quoteId) ? prev.filter((id) => id !== quoteId) : [...prev, quoteId]
    );
  };

  const handleToggleDailyAnchorCheck = (
    field: 'sleepDone' | 'movementDone' | 'connectionDone'
  ) => {
    setDailyChecks((prev) => ({
      ...prev,
      dateKey: getTodayDateKey(),
      [field]: !prev[field],
    }));
  };

  const handleStartReflectionWithPrompt = (prompt: string) => {
    setJournalInitialPrompt(prompt);
    handleSelectSection('journal');
  };

  const handleAddJournalEntry = (
    promptQuestion: string,
    content: string,
    tone: ReflectionTone
  ) => {
    const newEntry: JournalEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      promptQuestion,
      content,
      tone,
      createdAt: new Date().toISOString(),
    };
    setJournalEntries((prev) => [newEntry, ...prev]);
  };

  const handleDeleteJournalEntry = (id: string) => {
    setJournalEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleClearAllJournalEntries = () => {
    setJournalEntries([]);
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col lg:flex-row bg-[#F7F9F8] text-[#1A2320]">
      <AppNavigation
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        completedLessonsCount={completedLessonIds.length}
        totalLessonsCount={LESSONS.length}
        journalCount={journalEntries.length}
        favoritesCount={favoriteQuoteIds.length}
      />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-20 lg:pb-10">
        <div className="max-w-5xl mx-auto">
          {activeSection === 'today' && (
            <TodayAppHome
              completedLessonIds={completedLessonIds}
              journalCount={journalEntries.length}
              favoriteQuoteIds={favoriteQuoteIds}
              onToggleFavoriteQuote={handleToggleFavoriteQuote}
              selectedMood={selectedMood}
              onSelectMood={setSelectedMood}
              routinePlan={routinePlan}
              dailyChecks={dailyChecks}
              onToggleDailyAnchorCheck={handleToggleDailyAnchorCheck}
              onStartReflectionWithPrompt={handleStartReflectionWithPrompt}
              onNavigateSection={handleSelectSection}
            />
          )}

          {activeSection === 'lessons' && (
            <LessonsSection
              completedLessonIds={completedLessonIds}
              onToggleCompleteLesson={handleToggleCompleteLesson}
              routinePlan={routinePlan}
              onUpdateRoutinePlan={setRoutinePlan}
            />
          )}

          {activeSection === 'labs' && (
            <ConceptLabsSection onSaveReframeToJournal={handleAddJournalEntry} />
          )}

          {activeSection === 'journal' && (
            <ReflectionJournalSection
              entries={journalEntries}
              initialPrompt={journalInitialPrompt}
              onAddEntry={handleAddJournalEntry}
              onDeleteEntry={handleDeleteJournalEntry}
              onClearAllEntries={handleClearAllJournalEntries}
            />
          )}

          {activeSection === 'resources' && <ResourcesSection />}
        </div>
      </main>
    </div>
  );
}
