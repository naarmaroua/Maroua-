import { useEffect, useState } from 'react';
import {
  Download,
  Lock,
  Search,
  Trash2,
} from 'lucide-react';
import { JOURNAL_PROMPTS, REFLECTION_TONES } from '../data/content';
import { JournalEntry, ReflectionTone } from '../types';

interface ReflectionJournalSectionProps {
  entries: JournalEntry[];
  initialPrompt?: string | null;
  onAddEntry: (promptQuestion: string, content: string, tone: ReflectionTone) => void;
  onDeleteEntry: (id: string) => void;
  onClearAllEntries: () => void;
}

export function ReflectionJournalSection({
  entries,
  initialPrompt,
  onAddEntry,
  onDeleteEntry,
  onClearAllEntries,
}: ReflectionJournalSectionProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<string>(
    initialPrompt || JOURNAL_PROMPTS[0]
  );
  const [selectedTone, setSelectedTone] = useState<ReflectionTone>('هدوء');
  const [draftContent, setDraftContent] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toneFilter, setToneFilter] = useState<ReflectionTone | 'الكل'>('الكل');
  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  useEffect(() => {
    if (initialPrompt) {
      setSelectedPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  const promptOptions =
    initialPrompt && !JOURNAL_PROMPTS.includes(initialPrompt)
      ? [initialPrompt, ...JOURNAL_PROMPTS]
      : JOURNAL_PROMPTS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftContent.trim()) return;
    onAddEntry(selectedPrompt, draftContent.trim(), selectedTone);
    setDraftContent('');
  };

  const filteredEntries = entries.filter((entry) => {
    const matchesTone = toneFilter === 'الكل' || entry.tone === toneFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      entry.content.includes(searchQuery.trim()) ||
      entry.promptQuestion.includes(searchQuery.trim());
    return matchesTone && matchesSearch;
  });

  const handleExportTxt = () => {
    if (entries.length === 0) return;
    const lines = entries.map((entry) => {
      const dateStr = new Date(entry.createdAt).toLocaleString('ar-EG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
      return `التاريخ: ${dateStr}\nالحالة العامة: ${entry.tone}\nالسؤال الموجّه: ${entry.promptQuestion}\nالملاحظة:\n${entry.content}\n----------------------------------------`;
    });
    const blob = new Blob([lines.join('\n\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `من-رمادها-قامت-دفتر-التأمل.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    if (entries.length === 0) return;
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `من-رمادها-قامت-دفتر-التأمل.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header & Local Privacy Notice */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C]">
          <span>تدوين موجّه</span>
          <span aria-hidden="true">·</span>
          <span>ملاحظات شخصية غير حُكمية</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1A2320]">
          دفتر التأمل والتدوين الموجّه
        </h1>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#DDE4E1] max-w-3xl">
          <Lock className="w-4 h-4 text-[#1E5B4C] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed">
            خصوصية كاملة: لا يتطلب الدفتر اسماً أو تسجيلاً، وتُخزَّن كافة ملاحظاتك محلياً داخل متصفحك فقط، مع إمكانية التصدير أو الحذف الفوري في أي وقت.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Composer Column */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-5"
        >
          <div className="space-y-2">
            <label htmlFor="journal-prompt" className="block text-xs font-semibold text-[#1A2320]">
              اختر سؤالاً تأملياً موجّهاً
            </label>
            <select
              id="journal-prompt"
              value={selectedPrompt}
              onChange={(e) => setSelectedPrompt(e.target.value)}
              className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] px-3 py-2.5 text-sm text-[#1A2320] focus:outline-none focus:border-[#1E5B4C]"
            >
              {promptOptions.map((prompt) => (
                <option key={prompt} value={prompt}>
                  {prompt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#1A2320]">
              توصيف عام للحظة (اختياري، دون تقييم)
            </span>
            <div className="flex flex-wrap gap-2">
              {REFLECTION_TONES.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => setSelectedTone(tone)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTone === tone
                      ? 'bg-[#1E5B4C] text-white border-[#1E5B4C]'
                      : 'bg-[#F7F9F8] text-[#52605C] border-[#DDE4E1] hover:text-[#1A2320]'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="journal-content" className="block text-xs font-semibold text-[#1A2320]">
              مساحة التدوين
            </label>
            <textarea
              id="journal-content"
              rows={6}
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              placeholder="اكتب ما تلاحظه في أفكارك أو مشاعرك بهدوء، كما لو كنت تصف مشهداً بصدق ودون لوم..."
              className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] px-3.5 py-3 text-sm text-[#1A2320] leading-relaxed focus:outline-none focus:border-[#1E5B4C]"
            />
          </div>

          <button
            type="submit"
            disabled={!draftContent.trim()}
            className="w-full py-3 px-4 text-sm font-semibold rounded-xl bg-[#1E5B4C] text-white hover:bg-[#16463A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            حفظ الملاحظة محلياً
          </button>
        </form>

        {/* Saved Reflections Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Toolbar: Search, Tone Filter, Export & Delete */}
          <div className="bg-white border border-[#DDE4E1] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#52605C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في ملاحظاتك المحفوظة..."
                  aria-label="بحث في الملاحظات"
                  className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] pr-9 pl-3 py-2 text-xs text-[#1A2320] focus:outline-none focus:border-[#1E5B4C]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={entries.length === 0}
                  onClick={handleExportTxt}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#DDE4E1] bg-[#F7F9F8] text-[#1A2320] hover:border-[#1E5B4C] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تصدير نصي (TXT)</span>
                </button>

                <button
                  type="button"
                  disabled={entries.length === 0}
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#DDE4E1] bg-[#F7F9F8] text-[#1A2320] hover:border-[#1E5B4C] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تصدير JSON</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DDE4E1]">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['الكل', ...REFLECTION_TONES] as const).map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setToneFilter(tone)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      toneFilter === tone
                        ? 'bg-[#1E5B4C]/10 text-[#1E5B4C] font-semibold'
                        : 'text-[#52605C] hover:text-[#1A2320]'
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>

              {entries.length > 0 && (
                <div>
                  {!confirmClearAll ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClearAll(true)}
                      className="text-xs text-[#B4690E] hover:underline cursor-pointer"
                    >
                      حذف جميع التدوينات
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-[#1A2320]">تأكيد المسح؟</span>
                      <button
                        type="button"
                        onClick={() => {
                          onClearAllEntries();
                          setConfirmClearAll(false);
                        }}
                        className="font-semibold text-[#B4690E] hover:underline cursor-pointer"
                      >
                        نعم، احذف الكل
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearAll(false)}
                        className="text-[#52605C] hover:underline cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Entries Feed */}
          {filteredEntries.length === 0 ? (
            <div className="bg-white border border-[#DDE4E1] rounded-2xl p-10 text-center space-y-2">
              <p className="text-base font-semibold text-[#1A2320]">
                {entries.length === 0
                  ? 'دفترك فارغ وجاهز لتدوينك الأول'
                  : 'لا توجد ملاحظات تطابق البحث أو التصفية الحالية'}
              </p>
              <p className="text-xs text-[#52605C] max-w-md mx-auto leading-relaxed">
                يمكنك كتابة ملاحظة قصيرة من جملتين، وستبقى محفوظة على جهازك للمراجعة أو التصدير لاحقاً.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEntries.map((entry) => {
                const dateFormatted = new Date(entry.createdAt).toLocaleString('ar-EG', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                });
                return (
                  <article
                    key={entry.id}
                    className="bg-white border border-[#DDE4E1] rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C]">
                          <span className="font-semibold text-[#1E5B4C]">{entry.tone}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={entry.createdAt}>{dateFormatted}</time>
                        </div>
                        <p className="text-xs font-medium text-[#52605C]">
                          {entry.promptQuestion}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        className="p-2 text-[#52605C] hover:text-[#B4690E] rounded-lg hover:bg-[#F7F9F8] transition-colors shrink-0 cursor-pointer"
                        aria-label="حذف هذه الملاحظة"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-[#1A2320] leading-relaxed whitespace-pre-line">
                      {entry.content}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
