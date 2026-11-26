import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { LESSONS, REFRAME_PRESETS } from '../data/content';
import { Lesson, RoutinePlan } from '../types';
import { ResilienceImage } from './ResilienceImage';

interface LessonsSectionProps {
  completedLessonIds: string[];
  onToggleCompleteLesson: (lessonId: string) => void;
  routinePlan: RoutinePlan;
  onUpdateRoutinePlan: (plan: RoutinePlan) => void;
}

const SLEEP_OPTIONS = [
  'توحيد وقت الاستيقاظ ±٣٠ دقيقة',
  'تخفيف الإضاءة والشاشات قبل النوم بـ ٣٠ دقيقة',
  'كوب دافئ وتدوين فكرة واحدة قبل النوم',
];

const MOVEMENT_OPTIONS = [
  'مشي هادئ لمدة ١٠ دقائق في ضوء النهار',
  'إطالة لطيفة للرقبة والكتفين بين المهام',
  'صعود الدرج أو حركة خفيفة بعد الجلوس الطويل',
];

const CONNECTION_OPTIONS = [
  'رسالة اطمئنان قصيرة لشخص موثوق',
  'حوار هادئ مدته ١٥ دقيقة دون مشتتات',
  'الاعتذار بلطف عند الحاجة لمساحة راحة',
];

export function LessonsSection({
  completedLessonIds,
  onToggleCompleteLesson,
  routinePlan,
  onUpdateRoutinePlan,
}: LessonsSectionProps) {
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [selectedQuizOptions, setSelectedQuizOptions] = useState<Record<string, string>>({});

  // Interactive Stage 1: Stress Window Simulator
  const [stressLevel, setStressLevel] = useState<number>(48);

  // Interactive Stage 2: Cognitive Reframe Switcher
  const [reframePresetIndex, setReframePresetIndex] = useState<number>(0);
  const [showBalancedView, setShowBalancedView] = useState<boolean>(false);

  const activeLesson: Lesson =
    LESSONS.find((lesson) => lesson.id === activeLessonId) ?? LESSONS[0];
  const currentStep = activeLesson.steps[activeStepIndex] ?? activeLesson.steps[0];
  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const selectedQuizOptionId = selectedQuizOptions[activeLesson.id];

  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveStepIndex(0);
    const stageEl = document.getElementById('lesson-stage');
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getStressZoneInfo = (level: number) => {
    if (level < 25) {
      return {
        label: 'نطاق الانسحاب والفتور (انخفاض اليقظة)',
        attention: 'تباطؤ في الاستجابة وصعوبة في المبادرة أو التركيز النشط.',
        decision: 'الميل إلى تأجيل الاختيارات أو الشعور بثقل الحركة الذهنية.',
        suggestion: 'حركة جسدية خفيفة، ضوء طبيعي، أو تواصل بسيط يعيد التنشيط بلطف.',
        markerX: 40 + (level / 100) * 320,
        markerY: 140 - (level / 25) * 30,
        toneClass: 'text-[#52605C] bg-[#EEF2F1] border-[#DDE4E1]',
      };
    }
    if (level <= 70) {
      return {
        label: 'داخل نافذة التحمّل (الاتزان والمرونة)',
        attention: 'انتباه متّسع يلتقط المعطيات المتنوعة ويربط بين الأفكار بهدوء.',
        decision: 'قدرة واضحة على وزن البدائل، وتأجيل ردود الفعل الاندفاعية.',
        suggestion: 'هذه المنطقة المثالية للتعلم، والحوار الهادئ، واتخاذ القرارات المدروسة.',
        markerX: 40 + (level / 100) * 320,
        markerY: 85,
        toneClass: 'text-[#1E5B4C] bg-[#1E5B4C]/10 border-[#1E5B4C]/25',
      };
    }
    return {
      label: 'نطاق الاستنفار (ارتفاع الضغط فوق التحمّل)',
      attention: 'ضيق شديد في مجال الانتباه نحو إشارات القلق والتهديد فقط.',
      decision: 'نزعة إلى الحسم المتسرّع أو التعميم القاسي لتخفيف التوتر اللحظي.',
      suggestion: 'أجّل القرار المهم إن أمكن، وابدأ بإبطاء الزفير والإرساء الحسي أولاً.',
      markerX: 40 + (level / 100) * 320,
      markerY: 32 + ((100 - level) / 30) * 20,
      toneClass: 'text-[#B4690E] bg-[#B4690E]/10 border-[#B4690E]/25',
    };
  };

  const stressInfo = getStressZoneInfo(stressLevel);
  const activePreset = REFRAME_PRESETS[reframePresetIndex];

  return (
    <div className="space-y-6">
      {/* Compact App View Header & Lesson Selector */}
      <section aria-labelledby="lessons-list-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs text-[#52605C]">مسار «من رمادها قامت» التفاعلي</p>
            <h1 id="lessons-list-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320] mt-0.5">
              الدروس التعليمية القصيرة
            </h1>
          </div>
          <span className="text-xs font-medium text-[#1E5B4C] tabular-nums">
            المكتمل: {completedLessonIds.length} من {LESSONS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LESSONS.map((lesson) => {
            const selected = lesson.id === activeLesson.id;
            const done = completedLessonIds.includes(lesson.id);

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson.id)}
                className={`text-right p-5 rounded-2xl border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5B4C] ${
                  selected
                    ? 'bg-white border-[#1E5B4C] ring-1 ring-[#1E5B4C]'
                    : 'bg-white border-[#DDE4E1] hover:border-[#1E5B4C]/50'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52605C]">
                    <span className="tabular-nums font-medium">
                      الدرس {lesson.orderNumber} · {lesson.durationMinutes} د
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-[#1E5B4C] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>مكتمل</span>
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-bold text-[#1A2320] leading-snug">
                    {lesson.title}
                  </h2>

                  <p className="text-xs text-[#52605C] leading-relaxed">
                    {lesson.subtitle}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#DDE4E1] flex items-center justify-between text-xs font-medium text-[#1E5B4C]">
                  <span>{lesson.categoryLabel}</span>
                  <span>{selected ? 'مفتوح الآن' : 'ابدأ الدرس'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Interactive Lesson Stage */}
      <section
        id="lesson-stage"
        aria-labelledby="active-lesson-title"
        className="bg-white border border-[#DDE4E1] rounded-2xl overflow-hidden"
      >
        {/* Lesson Top Header */}
        <div className="p-5 sm:p-6 border-b border-[#DDE4E1] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C]">
              <span className="tabular-nums">الدرس {activeLesson.orderNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLesson.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeLesson.durationMinutes} دقائق</span>
            </div>
            <h2 id="active-lesson-title" className="font-editorial text-xl sm:text-2xl font-bold text-[#1A2320]">
              {activeLesson.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleteLesson(activeLesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5B4C] ${
              isCompleted
                ? 'bg-[#1E5B4C]/10 text-[#1E5B4C] border-[#1E5B4C]/30'
                : 'bg-[#F7F9F8] text-[#1A2320] border-[#DDE4E1] hover:border-[#1E5B4C]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'تم إتمام هذا الدرس' : 'تحديد الدرس كمكتمل'}</span>
          </button>
        </div>

        {/* Encouragement Banner upon lesson completion */}
        {isCompleted && (
          <div className="px-5 sm:px-6 py-3 bg-[#1E5B4C]/10 border-b border-[#1E5B4C]/20 text-xs sm:text-sm text-[#1E5B4C] font-medium">
            {activeLesson.completionEncouragement}
          </div>
        )}

        {/* Two-Zone Split Layout: Reading & Step Progression + Interactive Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Right Zone (Start): Guided Lesson Content */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:border-l border-[#DDE4E1] flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Step Selector Tabs */}
              <div className="flex items-center gap-2 p-1 bg-[#F7F9F8] border border-[#DDE4E1] rounded-xl">
                {activeLesson.steps.map((step, idx) => {
                  const active = idx === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`flex-1 py-2 px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap truncate cursor-pointer ${
                        active
                          ? 'bg-white text-[#1E5B4C] font-semibold border border-[#DDE4E1]'
                          : 'text-[#52605C] hover:text-[#1A2320]'
                      }`}
                    >
                      الخطوة {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#1A2320]">
                  {currentStep.title}
                </h3>
                <p className="text-sm font-medium text-[#1E5B4C]">
                  {currentStep.summary}
                </p>
              </div>

              <div className="space-y-4 text-[15px] leading-[1.8] text-[#1A2320]/90">
                {currentStep.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Quiet Key Takeaway Box (subtle all-around border, no thick left stripe) */}
              <div className="p-4 rounded-xl bg-[#F7F9F8] border border-[#DDE4E1]">
                <p className="text-xs font-semibold text-[#1E5B4C] mb-1">خلاصة الخطوة</p>
                <p className="text-sm text-[#1A2320] leading-relaxed">
                  {currentStep.keyTakeaway}
                </p>
              </div>
            </div>

            {/* Step Navigation Footer */}
            <div className="pt-4 border-t border-[#DDE4E1] flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-[#DDE4E1] text-[#1A2320] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F7F9F8] cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>الخطوة السابقة</span>
              </button>

              <span className="text-xs text-[#52605C] tabular-nums">
                {activeStepIndex + 1} من {activeLesson.steps.length}
              </span>

              <button
                type="button"
                disabled={activeStepIndex === activeLesson.steps.length - 1}
                onClick={() =>
                  setActiveStepIndex((prev) => Math.min(activeLesson.steps.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1E5B4C] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#16463A] cursor-pointer"
              >
                <span>الخطوة التالية</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Left Zone (End): Interactive Conceptual Simulation */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F7F9F8]/60 space-y-6">
            {activeLesson.interactiveType === 'stress_window' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-[#1A2320]">
                      محاكاة تفاعلية: نافذة التحمّل والانتباه
                    </h4>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      حرّك المؤشر لملاحظة كيف يتغيّر الانتباه والقرار مع مستوى الضغط
                    </p>
                  </div>
                  <SlidersHorizontal className="w-5 h-5 text-[#1E5B4C] shrink-0" />
                </div>

                {/* SVG Window of Tolerance Diagram */}
                <div className="bg-white border border-[#DDE4E1] rounded-xl p-4">
                  <svg
                    viewBox="0 0 400 175"
                    className="w-full h-auto"
                    role="img"
                    aria-label="رسم توضيحي لنافذة التحمّل ومستوى اليقظة العصبية"
                  >
                    {/* Upper Zone: Hyperarousal */}
                    <rect x="20" y="12" width="360" height="44" rx="6" fill="#B4690E" fillOpacity="0.08" />
                    <text x="368" y="31" textAnchor="end" fontSize="10" fill="#B4690E" fontWeight="600">
                      نطاق الاستنفار (ضيق الانتباه)
                    </text>

                    {/* Middle Zone: Optimal Window */}
                    <rect x="20" y="62" width="360" height="52" rx="6" fill="#1E5B4C" fillOpacity="0.10" />
                    <text x="368" y="83" textAnchor="end" fontSize="10" fill="#1E5B4C" fontWeight="600">
                      نافذة التحمّل (اتساع الفهم والقرار)
                    </text>

                    {/* Lower Zone: Hypoarousal */}
                    <rect x="20" y="120" width="360" height="44" rx="6" fill="#52605C" fillOpacity="0.09" />
                    <text x="368" y="146" textAnchor="end" fontSize="10" fill="#52605C" fontWeight="600">
                      نطاق الفتور والانسحاب (بطء الاستجابة)
                    </text>

                    {/* Wave Curve */}
                    <path
                      d="M 30 135 C 95 135, 110 88, 175 88 C 235 88, 255 88, 290 65 C 325 42, 345 28, 370 28"
                      fill="none"
                      stroke="#1E5B4C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Current Point Indicator */}
                    <circle
                      cx={stressInfo.markerX}
                      cy={stressInfo.markerY}
                      r="7"
                      fill={stressLevel > 70 ? '#B4690E' : stressLevel < 25 ? '#52605C' : '#1E5B4C'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>

                {/* Slider Control with explicit label and numeric unit */}
                <div className="bg-white border border-[#DDE4E1] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="stress-slider" className="font-semibold text-[#1A2320]">
                      مستوى الضغط المتراكم:
                    </label>
                    <span className="font-mono font-semibold text-[#1E5B4C] tabular-nums">
                      {stressLevel}%
                    </span>
                  </div>
                  <input
                    id="stress-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={stressLevel}
                    onChange={(e) => setStressLevel(Number(e.target.value))}
                    className="w-full accent-[#1E5B4C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#52605C]">
                    <span>انخفاض طاقة (0%)</span>
                    <span>توازن مرن (50%)</span>
                    <span>استنفار عالٍ (100%)</span>
                  </div>
                </div>

                {/* Live State Output (Dual-coded text + border, never hue-only) */}
                <div className={`p-4 rounded-xl border space-y-2 ${stressInfo.toneClass}`}>
                  <div className="flex items-center gap-2 font-bold text-sm">
                    {stressLevel > 70 ? (
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                    ) : (
                      <Compass className="w-4 h-4 shrink-0" />
                    )}
                    <span>{stressInfo.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#1A2320]">
                    <strong>تأثيره على الانتباه:</strong> {stressInfo.attention}
                  </p>
                  <p className="text-xs leading-relaxed text-[#1A2320]">
                    <strong>تأثيره على القرار:</strong> {stressInfo.decision}
                  </p>
                  <p className="text-xs leading-relaxed text-[#52605C] pt-1 border-t border-current/15">
                    <strong>خطوة مساعدة:</strong> {stressInfo.suggestion}
                  </p>
                </div>
              </div>
            )}

            {activeLesson.interactiveType === 'cognitive_reframe' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-[#1A2320]">
                      تمرين تفاعلي: مقارنة التأطير المعرفي
                    </h4>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      اختر موقفاً ثم بدّل بين القراءة التلقائية والتأطير المتوازن
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {REFRAME_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setReframePresetIndex(idx);
                        setShowBalancedView(false);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        reframePresetIndex === idx
                          ? 'bg-[#1E5B4C] text-white border-[#1E5B4C]'
                          : 'bg-white text-[#52605C] border-[#DDE4E1] hover:text-[#1A2320]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="bg-white border border-[#DDE4E1] rounded-xl p-5 space-y-4">
                  <div className="flex items-center gap-2 p-1 bg-[#F7F9F8] rounded-lg border border-[#DDE4E1]">
                    <button
                      type="button"
                      onClick={() => setShowBalancedView(false)}
                      className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        !showBalancedView
                          ? 'bg-white text-[#B4690E] font-semibold border border-[#DDE4E1]'
                          : 'text-[#52605C]'
                      }`}
                    >
                      ١. التفسير التلقائي الأول
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBalancedView(true)}
                      className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        showBalancedView
                          ? 'bg-white text-[#1E5B4C] font-semibold border border-[#DDE4E1]'
                          : 'text-[#52605C]'
                      }`}
                    >
                      ٢. التأطير المعرفي المتوازن
                    </button>
                  </div>

                  {!showBalancedView ? (
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#B4690E]">
                        صياغة ذهنية سريعة تحت الضغط:
                      </p>
                      <p className="text-base font-medium text-[#1A2320] leading-relaxed">
                        «{activePreset.automaticThought}»
                      </p>
                      <p className="text-xs text-[#52605C] leading-relaxed pt-2 border-t border-[#DDE4E1]">
                        ملاحظة تعليمية: تميل هذه الفكرة للتعميم المطلق («دائماً / أبداً / كل شيء»)، مما يرفع الحمل العاطفي دون معطيات كافية.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-[#F7F9F8] border border-[#DDE4E1]">
                        <p className="text-xs font-semibold text-[#52605C] mb-1">
                          فحص المعطيات الواقعية:
                        </p>
                        <p className="text-xs text-[#1A2320] leading-relaxed">
                          {activePreset.factualCheck}
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-[#1E5B4C]">
                        التأطير المتوازن المقترح:
                      </p>
                      <p className="text-base font-medium text-[#1A2320] leading-relaxed">
                        «{activePreset.balancedReframe}»
                      </p>
                    </div>
                  )}
                </div>

                <div className="rounded-xl overflow-hidden border border-[#DDE4E1] h-40">
                  <ResilienceImage
                    src={activeLesson.imageSrc}
                    alt={activeLesson.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {activeLesson.interactiveType === 'routine_anchor' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-[#1A2320]">
                      مُصمّم المرساة اليومية الداعمة
                    </h4>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      اختر خطوة واحدة واقعية في كل ركيزة — تُحفظ محلياً على جهازك
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateRoutinePlan({
                        sleepAnchor: '',
                        movementAnchor: '',
                        connectionAnchor: '',
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs text-[#52605C] hover:text-[#1A2320] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>إعادة ضبط</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Sleep Anchor */}
                  <div className="bg-white border border-[#DDE4E1] rounded-xl p-4 space-y-2.5">
                    <p className="text-xs font-bold text-[#1E5B4C]">١. ركيزة النوم والإيقاع</p>
                    <div className="space-y-1.5">
                      {SLEEP_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onUpdateRoutinePlan({ ...routinePlan, sleepAnchor: opt })}
                          className={`w-full text-right px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                            routinePlan.sleepAnchor === opt
                              ? 'bg-[#1E5B4C]/10 border-[#1E5B4C] text-[#1A2320] font-semibold'
                              : 'bg-[#F7F9F8] border-[#DDE4E1] text-[#52605C] hover:text-[#1A2320]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Movement Anchor */}
                  <div className="bg-white border border-[#DDE4E1] rounded-xl p-4 space-y-2.5">
                    <p className="text-xs font-bold text-[#1E5B4C]">٢. ركيزة الحركة اللطيفة</p>
                    <div className="space-y-1.5">
                      {MOVEMENT_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onUpdateRoutinePlan({ ...routinePlan, movementAnchor: opt })}
                          className={`w-full text-right px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                            routinePlan.movementAnchor === opt
                              ? 'bg-[#1E5B4C]/10 border-[#1E5B4C] text-[#1A2320] font-semibold'
                              : 'bg-[#F7F9F8] border-[#DDE4E1] text-[#52605C] hover:text-[#1A2320]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Connection Anchor */}
                  <div className="bg-white border border-[#DDE4E1] rounded-xl p-4 space-y-2.5">
                    <p className="text-xs font-bold text-[#1E5B4C]">٣. ركيزة التواصل والحدود</p>
                    <div className="space-y-1.5">
                      {CONNECTION_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            onUpdateRoutinePlan({ ...routinePlan, connectionAnchor: opt })
                          }
                          className={`w-full text-right px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${
                            routinePlan.connectionAnchor === opt
                              ? 'bg-[#1E5B4C]/10 border-[#1E5B4C] text-[#1A2320] font-semibold'
                              : 'bg-[#F7F9F8] border-[#DDE4E1] text-[#52605C] hover:text-[#1A2320]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Non-Evaluative Comprehension Check */}
        <div className="p-6 sm:p-8 border-t border-[#DDE4E1] bg-[#F7F9F8]/40 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#1E5B4C]">تحقّق معرفي سريع</p>
            <h4 className="text-base font-bold text-[#1A2320]">{activeLesson.quiz.question}</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {activeLesson.quiz.options.map((option) => {
              const isSelected = selectedQuizOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    setSelectedQuizOptions((prev) => ({
                      ...prev,
                      [activeLesson.id]: option.id,
                    }))
                  }
                  className={`text-right p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                    isSelected
                      ? option.isRecommended
                        ? 'bg-[#1E5B4C]/10 border-[#1E5B4C] text-[#1A2320]'
                        : 'bg-[#B4690E]/10 border-[#B4690E] text-[#1A2320]'
                      : 'bg-white border-[#DDE4E1] text-[#1A2320] hover:border-[#1E5B4C]/50'
                  }`}
                >
                  {option.text}
                </button>
              );
            })}
          </div>

          {selectedQuizOptionId && (
            <div className="p-4 rounded-xl bg-white border border-[#DDE4E1] text-sm text-[#1A2320] leading-relaxed">
              {
                activeLesson.quiz.options.find((opt) => opt.id === selectedQuizOptionId)
                  ?.explanation
              }
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
