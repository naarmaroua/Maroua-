export type AppSection = 'today' | 'lessons' | 'labs' | 'journal' | 'resources';

export type EncouragementCategory =
  | 'عند الإرهاق'
  | 'عند التردد'
  | 'استعادة التوازن'
  | 'بناء العادة';

export interface ResilienceEncouragement {
  id: string;
  category: EncouragementCategory;
  message: string;
  reflectionPrompt: string;
  scientificNote: string;
}

export type DailyMoodKey = 'متزن' | 'مُثقل' | 'مشتّت' | 'أستعيد قوتي';

export interface DailyMoodGuidance {
  key: DailyMoodKey;
  encouragement: string;
  suggestedActionLabel: string;
  targetSection: AppSection;
}

export interface LessonStep {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface LessonQuiz {
  question: string;
  options: {
    id: string;
    text: string;
    explanation: string;
    isRecommended: boolean;
  }[];
}

export interface Lesson {
  id: string;
  orderNumber: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  steps: LessonStep[];
  interactiveType: 'stress_window' | 'cognitive_reframe' | 'routine_anchor';
  completionEncouragement: string;
  quiz: LessonQuiz;
}

export interface ScenarioCard {
  id: string;
  context: string;
  situation: string;
  automaticReaction: string;
  groundedResponse: string;
  conceptUsed: string;
}

export interface ReframePreset {
  id: string;
  label: string;
  automaticThought: string;
  factualCheck: string;
  balancedReframe: string;
}

export type ReflectionTone = 'هدوء' | 'تشتّت' | 'إرهاق' | 'أمل' | 'تساؤل';

export interface JournalEntry {
  id: string;
  promptQuestion: string;
  content: string;
  tone: ReflectionTone;
  createdAt: string;
}

export interface RoutinePlan {
  sleepAnchor: string;
  movementAnchor: string;
  connectionAnchor: string;
}

export interface DailyRoutineChecks {
  dateKey: string;
  sleepDone: boolean;
  movementDone: boolean;
  connectionDone: boolean;
}

export interface ConceptSummary {
  id: string;
  term: string;
  subtitle: string;
  explanation: string;
  everydayExample: string;
}

export interface SupportLine {
  country: string;
  serviceName: string;
  contact: string;
  hours: string;
  notes: string;
}
