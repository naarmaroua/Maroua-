import { useState } from 'react';
import { BookOpen, LifeBuoy, PhoneCall } from 'lucide-react';
import {
  CONCEPT_SUMMARIES,
  PROFESSIONAL_HELP_STEPS,
  RECOMMENDED_READINGS,
  SUPPORT_LINES,
} from '../data/content';

export function ResourcesSection() {
  const [selectedCountry, setSelectedCountry] = useState<string>(SUPPORT_LINES[0].country);

  const selectedSupport =
    SUPPORT_LINES.find((line) => line.country === selectedCountry) ?? SUPPORT_LINES[0];

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52605C]">
          <span>مكتبة إرشادية</span>
          <span aria-hidden="true">·</span>
          <span>مفاهيم مبسّطة ودليل المساعدة المهنية</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1A2320]">
          مكتبة الموارد والروابط الإرشادية
        </h1>
        <p className="text-base text-[#52605C] max-w-2xl leading-relaxed">
          ملخصات معرفية واضحة لأبرز مفاهيم المرونة النفسية، وقراءات مقترحة، ودليل عملي للوصول إلى الرعاية المتخصصة عند الحاجة.
        </p>
      </section>

      {/* Concept Summaries */}
      <section aria-labelledby="concepts-heading" className="space-y-5">
        <h2 id="concepts-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320]">
          ملخصات المفاهيم الأساسية
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CONCEPT_SUMMARIES.map((concept) => (
            <article
              key={concept.id}
              className="bg-white border border-[#DDE4E1] rounded-2xl p-6 space-y-3"
            >
              <div className="space-y-1">
                <p className="text-xs text-[#1E5B4C] font-medium">{concept.subtitle}</p>
                <h3 className="text-lg font-bold text-[#1A2320]">{concept.term}</h3>
              </div>

              <p className="text-sm text-[#1A2320]/90 leading-relaxed">
                {concept.explanation}
              </p>

              <div className="p-3.5 rounded-xl bg-[#F7F9F8] border border-[#DDE4E1]">
                <p className="text-xs text-[#52605C] leading-relaxed">
                  <strong className="text-[#1A2320]">مثال يومي:</strong> {concept.everydayExample}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recommended Readings */}
      <section aria-labelledby="readings-heading" className="space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#1E5B4C]" />
          <h2 id="readings-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320]">
            قراءات ومراجع تثقيفية مقترحة
          </h2>
        </div>

        <div className="bg-white border border-[#DDE4E1] rounded-2xl divide-y divide-[#DDE4E1]">
          {RECOMMENDED_READINGS.map((item) => (
            <div key={item.title} className="p-5 sm:p-6 space-y-1.5">
              <p className="text-xs text-[#52605C]">{item.source}</p>
              <h3 className="text-base font-bold text-[#1A2320]">{item.title}</h3>
              <p className="text-sm text-[#52605C] leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Help Guide & Country Directory */}
      <section
        id="professional-help-guide"
        aria-labelledby="help-guide-heading"
        className="bg-white border border-[#DDE4E1] rounded-2xl p-6 sm:p-8 space-y-8"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#1E5B4C]">
            <LifeBuoy className="w-5 h-5" />
            <span className="text-xs font-semibold">إرشادات السلامة والرعاية المتخصصة</span>
          </div>
          <h2 id="help-guide-heading" className="font-editorial text-2xl sm:text-3xl font-bold text-[#1A2320]">
            دليل طلب المساعدة المهنية وخطوط الدعم حسب البلد
          </h2>
          <p className="text-sm text-[#52605C] max-w-3xl leading-relaxed">
            التعلّم الذاتي أداة مفيدة للفهم اليومي، لكنه لا يحلّ محل الطبيب أو المعالج النفسي المرخّص عند الحاجة إلى تقييم متخصص أو مساندة عاجلة.
          </p>
        </div>

        {/* 3 Practical Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFESSIONAL_HELP_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-xl bg-[#F7F9F8] border border-[#DDE4E1] space-y-2"
            >
              <span className="font-mono text-xs font-bold text-[#1E5B4C] tabular-nums">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-[#1A2320]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Country Support Directory */}
        <div className="pt-6 border-t border-[#DDE4E1] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <label htmlFor="country-support-select" className="block text-sm font-bold text-[#1A2320]">
              اختر البلد لعرض جهات الدعم الرسمية
            </label>
            <select
              id="country-support-select"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full rounded-xl border border-[#DDE4E1] bg-[#F7F9F8] px-3.5 py-3 text-sm text-[#1A2320] focus:outline-none focus:border-[#1E5B4C]"
            >
              {SUPPORT_LINES.map((line) => (
                <option key={line.country} value={line.country}>
                  {line.country}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#52605C] leading-relaxed">
              في الحالات الطارئة أو عند وجود خطر فوري على السلامة الشخصية، يُرجى التوجّه مباشرةً إلى أقرب قسم طوارئ مستشفى أو الاتصال برقم الإسعاف المحلي.
            </p>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#F7F9F8] border border-[#DDE4E1] space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#1E5B4C] font-semibold">
              <PhoneCall className="w-4 h-4" />
              <span>{selectedSupport.country}</span>
            </div>
            <h3 className="text-lg font-bold text-[#1A2320]">{selectedSupport.serviceName}</h3>
            <p className="text-base font-mono font-semibold text-[#1E5B4C] tabular-nums">
              {selectedSupport.contact}
            </p>
            <div className="pt-2 border-t border-[#DDE4E1] space-y-1 text-xs text-[#52605C]">
              <p>
                <strong className="text-[#1A2320]">أوقات التوفر:</strong> {selectedSupport.hours}
              </p>
              <p>
                <strong className="text-[#1A2320]">ملاحظة:</strong> {selectedSupport.notes}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
