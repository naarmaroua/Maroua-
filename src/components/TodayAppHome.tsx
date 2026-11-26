import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Circle,
  Heart,
  NotebookPen,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  DAILY_MOOD_GUIDANCE,
  HERO_IMAGE,
  LESSONS,
  RESILIENCE_ENCOURAGEMENTS,
} from '../data/content';
import {
  AppSection,
  DailyMoodKey,
  DailyRoutineChecks,
  EncouragementCategory,
  RoutinePlan,
} from '../types';
import { ResilienceImage } from './ResilienceImage';

interface TodayAppHomeProps {
  completedLessonIds: string[];
  journalCount: number;
  favoriteQuoteIds: string[];
  onToggleFavoriteQuote: (id: string) => void;
  selectedMood: DailyMoodKey | null;
  onSelectMood: (mood: DailyMoodKey) => void;
  routinePlan: RoutinePlan;
  dailyChecks: DailyRoutineChecks;
  onToggleDailyAnchorCheck: (field: 'sleepDone' | 'movementDone' | 'connectionDone') => void;
  onStartReflectionWithPrompt: (prompt: string) => void;
  onNavigateSection: (section: AppSection) => void;
}

const CATEGORIES: ('الكل' | EncouragementCategory)[] = [
  'الكل',
  'عند الإرهاق',
  'عند التردد',
  'استعادة التوازن',
  'بناء العادة',
];

export function TodayAppHome({
  completedLessonIds,
  journalCount,
  favoriteQuoteIds,
  onToggleFavoriteQuote,
  selectedMood,
  onSelectMood,
  routinePlan,
  dailyChecks,
  onToggleDailyAnchorCheck,
  onStartReflectionWithPrompt,
  onNavigateSection,
}: TodayAppHomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<'الكل' | EncouragementCategory>('الكل');
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);

  const filteredQuotes = RESILIENCE_ENCOURAGEMENTS.filter((item) => {
    if (showFavoritesOnly) {
      return favoriteQuoteIds.includes(item.id);
    }
    return selectedCategory === 'الكل' || item.category === selectedCategory;
  });

  const safeQuotes = filteredQuotes.length > 0 ? filteredQuotes : RESILIENCE_ENCOURAGEMENTS;
  const activeQuote = safeQuotes[quoteIndex % safeQuotes.length];
  const isFavorite = favoriteQuoteIds.includes(activeQuote.id);

  const activeMoodGuidance = DAILY_MOOD_GUIDANCE.find((m) => m.key === selectedMood);

  const anchorsSetCount = [
    routinePlan.sleepAnchor,
    routinePlan.movementAnchor,
    routinePlan.connectionAnchor,
  ].filter(Boolean).length;

  const anchorsCheckedCount = [
    dailyChecks.sleepDone,
    dailyChecks.movementDone,
    dailyChecks.connectionDone,
  ].filter(Boolean).length;

  // Overall gentle progress score across lessons & daily practices
  const totalMilestones = 4;
  const unlockedMilestones = [
    completedLessonIds.length >= 1,
    journalCount >= 1,
    anchorsSetCount >= 1,
    completedLessonIds.length === LESSONS.length,
  ].filter(Boolean).length;

  const progressRatio = unlockedMilestones / totalMilestones;
  const circleCircumference = 2 * Math.PI * 30;
  const strokeDashoffset = circleCircumference * (1 - progressRatio);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % safeQuotes.length);
  };

  const milestones = [
    {
      id: 'm-1',
      title: 'أول خطوة فهم',
      condition: 'إتمام درس واحد على الأقل',
      unlocked: completedLessonIds.length >= 1,
      encouragement: 'فهم ما يجري في داخلك يخفف نصف ثقل الحيرة.',
    },
    {
      id: 'm-2',
      title: 'مساحة صدق هادئة',
      condition: 'تدوين أول ملاحظة في الدفتر',
      unlocked: journalCount >= 1,
      encouragement: 'كتابة مشاعرك دون حكم تحوّل الضجيج إلى وضوح.',
    },
    {
      id: 'm-3',
      title: 'مراسِي الاتزان',
      condition: 'تحديد خطة روتين يومي',
      unlocked: anchorsSetCount >= 1,
      encouragement: 'العادات الصغيرة المتسقة تصنع أرضية أمان حقيقية.',
    },
    {
      id: 'm-4',
      title: 'إتمام مسار البناء',
      condition: 'إنجاز الدروس الثلاثة كاملة',
      unlocked: completedLessonIds.length === LESSONS.length,
      encouragement: 'من رماد المرحلة الصعبة، بنيت فهماً أعمق ومرونة أهدأ.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top App Greeting & Progress Ring Strip */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-8 bg-white border border-[#DDE4E1] rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs text-[#52605C]">مساحتك اليومية للاتزان والتعلّم</p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320] leading-snug">
              مرحباً بك في يومك الهادئ
            </h1>
            <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed max-w-xl">
              خطوة واحدة لطيفة في الفهم أو التنفّس أو التدوين تكفي لليوم.
            </p>
          </div>

          <div className="hidden sm:block w-24 h-24 rounded-xl overflow-hidden border border-[#DDE4E1] shrink-0">
            <ResilienceImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Circular Progress Summary Card */}
        <div className="md:col-span-4 bg-white border border-[#DDE4E1] rounded-2xl p-5 flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="#EEF2F1"
                strokeWidth="6"
              />
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="#1E5B4C"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circleCircumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-300"
              />
            </svg>
            <span className="absolute font-mono text-sm font-bold text-[#1A2320] tabular-nums">
              {unlockedMilestones}/{totalMilestones}
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#1A2320]">محطات المرونة</p>
            <p className="text-xs text-[#52605C] leading-relaxed tabular-nums">
              أتممت {completedLessonIds.length} دروس و{journalCount} تدوينات
            </p>
          </div>
        </div>
      </section>

      {/* Main App Workspace: Encouragement Engine + Mood Check-in */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Daily Grounded Encouragement Card */}
        <div className="lg:col-span-7 bg-white border border-[#DDE4E1] rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#1E5B4C]">
              <Sparkles className="w-4 h-4" />
              <h2 className="text-base font-bold text-[#1A2320]">تحفيز هادئ لرحلتك</h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowFavoritesOnly((prev) => !prev);
                setQuoteIndex(0);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                showFavoritesOnly
                  ? 'bg-[#1E5B4C]/10 text-[#1E5B4C] border-[#1E5B4C]'
                  : 'bg-[#F7F9F8] text-[#52605C] border-[#DDE4E1] hover:text-[#1A2320]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="tabular-nums">المفضلة ({favoriteQuoteIds.length})</span>
            </button>
          </div>

          {/* Moment Category Filter */}
          {!showFavoritesOnly && (
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setQuoteIndex(0);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1E5B4C] text-white'
                      : 'bg-[#F7F9F8] text-[#52605C] hover:text-[#1A2320]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Encouragement Quote Body */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#F7F9F8] border border-[#DDE4E1] space-y-4">
            <div className="flex items-center justify-between text-xs text-[#52605C]">
              <span>{activeQuote.category}</span>
              <span className="tabular-nums">
                {(quoteIndex % safeQuotes.length) + 1} / {safeQuotes.length}
              </span>
            </div>

            <blockquote className="font-editorial text-xl sm:text-2xl font-bold text-[#1A2320] leading-[1.6]">
              «{activeQuote.message}»
            </blockquote>

            <p className="text-xs text-[#52605C] leading-relaxed pt-2 border-t border-[#DDE4E1]">
              <strong className="text-[#1E5B4C]">الأساس العلمي:</strong> {activeQuote.scientificNote}
            </p>
          </div>

          {/* Interactive Actions for the Encouragement */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleNextQuote}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#1E5B4C] text-white hover:bg-[#16463A] transition-colors cursor-pointer min-h-[44px]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>رسالة تحفيز أخرى</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavoriteQuote(activeQuote.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-xl border transition-colors cursor-pointer min-h-[44px] ${
                  isFavorite
                    ? 'bg-[#B4690E]/10 border-[#B4690E]/40 text-[#B4690E]'
                    : 'bg-white border-[#DDE4E1] text-[#1A2320] hover:border-[#1E5B4C]'
                }`}
              >
                <Heart className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
                <span>{isFavorite ? 'محفوظة' : 'حفظ'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartReflectionWithPrompt(activeQuote.reflectionPrompt)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1E5B4C] hover:underline cursor-pointer min-h-[44px]"
            >
              <NotebookPen className="w-3.5 h-3.5" />
              <span>تأمّل بهذه الفكرة في دفترك</span>
            </button>
          </div>
        </div>

        {/* Gentle Daily Check-in & Custom Encouragement */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#1A2320]">
                كيف تصف إيقاعك الداخلي اليوم؟
              </h2>
              <p className="text-xs text-[#52605C]">
                اختيار لطيف يوجّهك إلى الرسالة والخطوة الأنسب لحالتك الآن
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {DAILY_MOOD_GUIDANCE.map((item) => {
                const isSelected = selectedMood === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSelectMood(item.key)}
                    className={`px-4 py-3 text-xs sm:text-sm font-semibold rounded-xl border transition-colors min-h-[44px] cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E5B4C] text-white border-[#1E5B4C]'
                        : 'bg-[#F7F9F8] text-[#1A2320] border-[#DDE4E1] hover:border-[#1E5B4C]'
                    }`}
                  >
                    {item.key}
                  </button>
                );
              })}
            </div>

            {activeMoodGuidance ? (
              <div className="p-4 rounded-xl bg-[#1E5B4C]/10 border border-[#1E5B4C]/25 space-y-3">
                <p className="text-xs font-semibold text-[#1E5B4C]">
                  تحفيز مخصص لحالتك ({activeMoodGuidance.key}):
                </p>
                <p className="text-sm text-[#1A2320] leading-relaxed">
                  {activeMoodGuidance.encouragement}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateSection(activeMoodGuidance.targetSection)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5B4C] hover:underline cursor-pointer"
                >
                  <span>{activeMoodGuidance.suggestedActionLabel}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-xs text-[#52605C] pt-1">
                اختر أحد الخيارات أعلاه لتظهر لك رسالة تشجيع وتوجيه عملي مناسب.
              </p>
            )}
          </div>

          {/* Daily Routine Anchors Quick Tracker */}
          <div className="bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#1A2320]">مراسِي يومك اليوم</h2>
                <p className="text-xs text-[#52605C]">
                  متابعة يومية لطيفة لعاداتك الثلاث
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#1E5B4C] tabular-nums">
                {anchorsCheckedCount}/3
              </span>
            </div>

            {anchorsSetCount === 0 ? (
              <div className="p-4 rounded-xl bg-[#F7F9F8] border border-[#DDE4E1] space-y-3">
                <p className="text-xs text-[#52605C] leading-relaxed">
                  لم تحدد بعد خطواتك اليومية المصغّرة للنوم والحركة والتواصل.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateSection('lessons')}
                  className="text-xs font-semibold text-[#1E5B4C] hover:underline cursor-pointer"
                >
                  صمّم خطتك من الدرس الثالث
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {[
                  {
                    field: 'sleepDone' as const,
                    label: 'مرساة النوم',
                    value: routinePlan.sleepAnchor || 'لم تُحدد بعد',
                    checked: dailyChecks.sleepDone,
                    disabled: !routinePlan.sleepAnchor,
                  },
                  {
                    field: 'movementDone' as const,
                    label: 'مرساة الحركة',
                    value: routinePlan.movementAnchor || 'لم تُحدد بعد',
                    checked: dailyChecks.movementDone,
                    disabled: !routinePlan.movementAnchor,
                  },
                  {
                    field: 'connectionDone' as const,
                    label: 'مرساة التواصل',
                    value: routinePlan.connectionAnchor || 'لم تُحدد بعد',
                    checked: dailyChecks.connectionDone,
                    disabled: !routinePlan.connectionAnchor,
                  },
                ].map((anchor) => (
                  <button
                    key={anchor.field}
                    type="button"
                    disabled={anchor.disabled}
                    onClick={() => onToggleDailyAnchorCheck(anchor.field)}
                    className={`w-full text-right p-3 rounded-xl border flex items-center gap-3 transition-colors min-h-[48px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      anchor.checked
                        ? 'bg-[#1E5B4C]/10 border-[#1E5B4C]'
                        : 'bg-[#F7F9F8] border-[#DDE4E1] hover:border-[#1E5B4C]/50'
                    }`}
                  >
                    {anchor.checked ? (
                      <CheckCircle2 className="w-5 h-5 text-[#1E5B4C] shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#52605C] shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold text-[#52605C]">{anchor.label}</p>
                      <p className="text-xs font-medium text-[#1A2320] truncate">
                        {anchor.value}
                      </p>
                    </div>
                  </button>
                ))}

                {anchorsCheckedCount > 0 && (
                  <p className="text-xs text-[#1E5B4C] font-medium pt-1">
                    {anchorsCheckedCount === 3
                      ? 'عمل رائع اليوم: أتممت مراسيك الثلاث بلطف واستقرار.'
                      : 'خطوة صادقة في رعاية توازنك اليوم؛ كل مرساة تصنع أثراً.'}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Encouragement Milestones Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#1A2320]">
            شواهد التقدّم والتحفيز
          </h2>
          <span className="text-xs text-[#52605C] tabular-nums">
            {unlockedMilestones} من {totalMilestones} محطات
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={`p-5 rounded-2xl border space-y-2 ${
                m.unlocked
                  ? 'bg-white border-[#1E5B4C]/40'
                  : 'bg-[#F7F9F8] border-[#DDE4E1] opacity-80'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className={m.unlocked ? 'font-bold text-[#1E5B4C]' : 'text-[#52605C]'}>
                  {m.unlocked ? 'محطة منجزة' : 'قيد التقدّم'}
                </span>
                {m.unlocked && <CheckCircle2 className="w-4 h-4 text-[#1E5B4C]" />}
              </div>
              <h3 className="text-sm font-bold text-[#1A2320]">{m.title}</h3>
              <p className="text-[11px] text-[#52605C]">{m.condition}</p>
              <p className="text-xs text-[#1A2320]/90 leading-relaxed pt-2 border-t border-[#DDE4E1]">
                {m.encouragement}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
