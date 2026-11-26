import { useEffect, useState } from 'react';
import {
  Check,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  GROUNDING_STEPS,
  REFRAME_PRESETS,
  SCENARIO_CARDS,
} from '../data/content';
import { ReflectionTone } from '../types';

interface ConceptLabsSectionProps {
  onSaveReframeToJournal: (promptQuestion: string, content: string, tone: ReflectionTone) => void;
}

type BreathPhase = 'inhale' | 'hold' | 'exhale';

const PHASE_CONFIG: Record<BreathPhase, { label: string; seconds: number; next: BreathPhase }> = {
  inhale: { label: 'شهيق هادئ', seconds: 4, next: 'hold' },
  hold: { label: 'ثبات لطيف', seconds: 4, next: 'exhale' },
  exhale: { label: 'زفير بطيء وممتد', seconds: 6, next: 'inhale' },
};

export function ConceptLabsSection({ onSaveReframeToJournal }: ConceptLabsSectionProps) {
  // Lab 1: Cognitive Reframe Sandbox
  const [thoughtInput, setThoughtInput] = useState<string>(REFRAME_PRESETS[0].automaticThought);
  const [evidenceInput, setEvidenceInput] = useState<string>(REFRAME_PRESETS[0].factualCheck);
  const [balancedInput, setBalancedInput] = useState<string>(REFRAME_PRESETS[0].balancedReframe);
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  // Lab 2: Breathing Pacer (4-4-6)
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(false);
  const [breathPhase, setBreathPhase] = useState<BreathPhase>('inhale');
  const [secondsLeft, setSecondsLeft] = useState<number>(PHASE_CONFIG.inhale.seconds);
  const [completedCycles, setCompletedCycles] = useState<number>(0);

  // Grounding checklist
  const [checkedGrounding, setCheckedGrounding] = useState<number[]>([]);

  // Scenario cards reveal state
  const [revealedScenarios, setRevealedScenarios] = useState<string[]>(['sc-1']);

  useEffect(() => {
    if (!isBreathingActive) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setBreathPhase((currentPhase) => {
          const nextPhase = PHASE_CONFIG[currentPhase].next;
          if (currentPhase === 'exhale') {
            setCompletedCycles((c) => c + 1);
          }
          setSecondsLeft(PHASE_CONFIG[nextPhase].seconds);
          return nextPhase;
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isBreathingActive]);

  const handleResetBreathing = () => {
    setIsBreathingActive(false);
    setBreathPhase('inhale');
    setSecondsLeft(PHASE_CONFIG.inhale.seconds);
    setCompletedCycles(0);
  };

  const handleSelectPreset = (presetId: string) => {
    const found = REFRAME_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setThoughtInput(found.automaticThought);
    setEvidenceInput(found.factualCheck);
    setBalancedInput(found.balancedReframe);
    setSavedFeedback(false);
  };

  const handleSaveToJournal = () => {
    if (!balancedInput.trim()) return;
    const formatted = `الفكرة الأولى: ${thoughtInput.trim()}\nالمعطيات الواقعية: ${evidenceInput.trim()}\nالتأطير المتوازن: ${balancedInput.trim()}`;
    onSaveReframeToJournal('تطبيق عملي من مختبر إعادة التأطير المعرفي', formatted, 'هدوء');
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3000);
  };

  const toggleGroundingStep = (count: number) => {
    setCheckedGrounding((prev) =>
      prev.includes(count) ? prev.filter((item) => item !== count) : [...prev, count]
    );
  };

  const toggleScenarioCard = (id: string) => {
    setRevealedScenarios((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scaleClass =
    breathPhase === 'inhale'
      ? 'scale-110'
      : breathPhase === 'hold'
        ? 'scale-110'
        : 'scale-95';

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C]">
          <span>تطبيق عملي</span>
          <span aria-hidden="true">·</span>
          <span>تمارين قصيرة غير حُكمية</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1A2320]">
          بطاقات ومختبرات المفاهيم السريعة
        </h1>
        <p className="text-base text-[#52605C] max-w-2xl leading-relaxed">
          تمارين ذهنية وعملية مختصرة تساعدك على تطبيق مفاهيم المرونة النفسية وتنظيم الانتباه في المواقف اليومية المعتادة.
        </p>
      </section>

      {/* Interactive Labs Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lab 1: Cognitive Reframing Tool */}
        <div className="lg:col-span-7 bg-white border border-[#DDE4E1] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-bold text-[#1A2320]">
              ١. مختبر إعادة التأطير المعرفي
            </h2>
            <p className="text-sm text-[#52605C]">
              اختبر صياغة فكرة ضاغطة عبر فحص الوقائع بعيداً عن التعميم.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#52605C] ml-1">أمثلة جاهزة:</span>
            {REFRAME_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DDE4E1] bg-[#F7F9F8] text-[#1A2320] hover:border-[#1E5B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="thought-input" className="block text-xs font-semibold text-[#1A2320]">
                الفكرة التلقائية كما وردت للذهن
              </label>
              <textarea
                id="thought-input"
                rows={2}
                value={thoughtInput}
                onChange={(e) => setThoughtInput(e.target.value)}
                className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#1A2320] leading-relaxed focus:outline-none focus:border-[#1E5B4C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="evidence-input" className="block text-xs font-semibold text-[#1A2320]">
                الخطوة الأولى: ما الوقائع الموضوعية المؤكدة دون افتراضات؟
              </label>
              <textarea
                id="evidence-input"
                rows={2}
                value={evidenceInput}
                onChange={(e) => setEvidenceInput(e.target.value)}
                className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#1A2320] leading-relaxed focus:outline-none focus:border-[#1E5B4C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="balanced-input" className="block text-xs font-semibold text-[#1E5B4C]">
                الخطوة الثانية: صياغة متوازنة ولطيفة في آنٍ واحد
              </label>
              <textarea
                id="balanced-input"
                rows={2}
                value={balancedInput}
                onChange={(e) => setBalancedInput(e.target.value)}
                className="w-full rounded-xl border border-[#1E5B4C]/40 bg-white px-3.5 py-2.5 text-sm text-[#1A2320] leading-relaxed focus:outline-none focus:border-[#1E5B4C]"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE4E1]">
            <button
              type="button"
              onClick={() => {
                setThoughtInput('');
                setEvidenceInput('');
                setBalancedInput('');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#52605C] hover:text-[#1A2320] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تفريغ الحقول للكتابة الحرة</span>
            </button>

            <button
              type="button"
              onClick={handleSaveToJournal}
              disabled={!balancedInput.trim()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#1E5B4C] text-white hover:bg-[#16463A] disabled:opacity-40 transition-colors cursor-pointer"
            >
              {savedFeedback ? <Check className="w-4 h-4" /> : <Send className="w-3.5 h-3.5" />}
              <span>{savedFeedback ? 'تم الحفظ في دفتر التأمل' : 'حفظ في دفتر التأمل المحلي'}</span>
            </button>
          </div>
        </div>

        {/* Lab 2: Breathing Pacer & 5-4-3-2-1 Grounding */}
        <div className="lg:col-span-5 space-y-6">
          {/* Breathing Pacer */}
          <div className="bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-editorial text-xl font-bold text-[#1A2320]">
                  ٢. إيقاع التنفس المنظّم (4-4-6)
                </h2>
                <p className="text-xs text-[#52605C] mt-0.5">
                  إطالة الزفير تساعد على خفض حدة الاستنفار وتهدئة الانتباه
                </p>
              </div>
              <span className="text-xs font-mono text-[#52605C] tabular-nums">
                الدورات: {completedCycles}
              </span>
            </div>

            <div className="py-5 flex flex-col items-center justify-center bg-[#F7F9F8] border border-[#DDE4E1] rounded-xl">
              <div
                className={`w-28 h-28 rounded-full border-2 border-[#1E5B4C] bg-[#1E5B4C]/10 flex flex-col items-center justify-center transition-transform duration-700 ease-out ${
                  isBreathingActive ? scaleClass : 'scale-100'
                }`}
              >
                <span className="font-mono text-2xl font-bold text-[#1E5B4C] tabular-nums">
                  {secondsLeft}
                </span>
                <span className="text-xs font-semibold text-[#1A2320] mt-1">
                  {PHASE_CONFIG[breathPhase].label}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsBreathingActive((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-[#1E5B4C] text-white hover:bg-[#16463A] cursor-pointer"
              >
                {isBreathingActive ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>إيقاف مؤقت</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>بدء الإيقاع</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResetBreathing}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-xl border border-[#DDE4E1] text-[#52605C] hover:text-[#1A2320] bg-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط</span>
              </button>
            </div>
          </div>

          {/* 5-4-3-2-1 Sensory Grounding */}
          <div className="bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-[#1A2320]">
                  تمرين الإرساء الحسي (5-4-3-2-1)
                </h3>
                <p className="text-xs text-[#52605C] mt-0.5">
                  اضغط على كل خطوة أثناء ملاحظتها لإعادة التركيز للحظة الراهنة
                </p>
              </div>
              {checkedGrounding.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedGrounding([])}
                  className="text-xs text-[#52605C] hover:text-[#1A2320] cursor-pointer"
                >
                  مسح
                </button>
              )}
            </div>

            <div className="space-y-2">
              {GROUNDING_STEPS.map((item) => {
                const checked = checkedGrounding.includes(item.count);
                return (
                  <button
                    key={item.count}
                    type="button"
                    onClick={() => toggleGroundingStep(item.count)}
                    className={`w-full text-right p-3 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#1E5B4C]/10 border-[#1E5B4C]'
                        : 'bg-[#F7F9F8] border-[#DDE4E1] hover:border-[#1E5B4C]/40'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-[#1E5B4C] tabular-nums w-5 shrink-0">
                      {item.count}
                    </span>
                    <div className="space-y-0.5 flex-1">
                      <p className="text-xs font-semibold text-[#1A2320]">{item.sense}</p>
                      <p className="text-[11px] text-[#52605C]">{item.example}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Everyday Scenario Cards */}
      <section aria-labelledby="scenarios-heading" className="space-y-5">
        <div>
          <h2 id="scenarios-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320]">
            بطاقات السيناريوهات اليومية
          </h2>
          <p className="text-sm text-[#52605C] mt-1">
            انقر على أي بطاقة للمقارنة بين الاستجابة التلقائية تحت الضغط والمهارة الذهنية الداعمة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SCENARIO_CARDS.map((card) => {
            const isRevealed = revealedScenarios.includes(card.id);
            return (
              <div
                key={card.id}
                className="bg-white border border-[#DDE4E1] rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#52605C]">
                    <span>{card.context}</span>
                    <span className="text-[#1E5B4C] font-medium">{card.conceptUsed}</span>
                  </div>

                  <p className="text-base font-semibold text-[#1A2320] leading-relaxed">
                    {card.situation}
                  </p>

                  {isRevealed && (
                    <div className="pt-3 border-t border-[#DDE4E1] space-y-3">
                      <div className="p-3 rounded-xl bg-[#F7F9F8] border border-[#DDE4E1]">
                        <p className="text-xs font-semibold text-[#B4690E] mb-1">
                          الاستجابة التلقائية المعتادة
                        </p>
                        <p className="text-xs text-[#1A2320] leading-relaxed">
                          {card.automaticReaction}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#1E5B4C]/10 border border-[#1E5B4C]/25">
                        <p className="text-xs font-semibold text-[#1E5B4C] mb-1">
                          تطبيق المفهوم بمرونة
                        </p>
                        <p className="text-xs text-[#1A2320] leading-relaxed">
                          {card.groundedResponse}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleScenarioCard(card.id)}
                  className="self-start text-xs font-semibold text-[#1E5B4C] hover:underline cursor-pointer"
                >
                  {isRevealed ? 'إخفاء التحليل' : 'عرض الاستجابة المقترحة'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
