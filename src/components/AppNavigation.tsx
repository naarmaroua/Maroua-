import {
  BookOpen,
  Compass,
  HeartHandshake,
  NotebookPen,
  Sun,
} from 'lucide-react';
import { AppSection } from '../types';

interface AppNavigationProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  completedLessonsCount: number;
  totalLessonsCount: number;
  journalCount: number;
  favoritesCount: number;
}

const NAV_ITEMS: {
  id: AppSection;
  desktopLabel: string;
  mobileLabel: string;
  icon: typeof Sun;
}[] = [
  { id: 'today', desktopLabel: 'اليوم والتحفيز', mobileLabel: 'اليوم', icon: Sun },
  { id: 'lessons', desktopLabel: 'المسار التعليمي', mobileLabel: 'الدروس', icon: BookOpen },
  { id: 'labs', desktopLabel: 'مختبرات المفاهيم', mobileLabel: 'المختبرات', icon: Compass },
  { id: 'journal', desktopLabel: 'دفتر التأمل', mobileLabel: 'الدفتر', icon: NotebookPen },
  { id: 'resources', desktopLabel: 'الموارد والدعم', mobileLabel: 'الموارد', icon: HeartHandshake },
];

export function AppNavigation({
  activeSection,
  onSelectSection,
  completedLessonsCount,
  totalLessonsCount,
  journalCount,
  favoritesCount,
}: AppNavigationProps) {
  const activeItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  return (
    <>
      {/* Desktop App Sidebar Rail (RTL Right Side) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 border-l border-[#DDE4E1] bg-white min-h-screen sticky top-0 h-screen justify-between p-6">
        <div className="space-y-8">
          {/* App Identity */}
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onSelectSection('today')}
              className="font-editorial text-2xl font-bold text-[#1A2320] text-right block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5B4C] rounded-md"
            >
              من رمادها قامت
            </button>
            <p className="text-xs text-[#52605C]">
              تطبيق التعلّم والمرونة النفسية اليومي
            </p>
          </div>

          {/* Compact App Progress Summary */}
          <div className="p-4 rounded-2xl bg-[#F7F9F8] border border-[#DDE4E1] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#52605C]">تقدّم المسار</span>
              <span className="font-mono font-semibold text-[#1E5B4C] tabular-nums">
                {completedLessonsCount}/{totalLessonsCount} دروس
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#DDE4E1] overflow-hidden">
              <div
                className="h-full bg-[#1E5B4C] rounded-full transition-all duration-300"
                style={{
                  width: `${totalLessonsCount > 0 ? (completedLessonsCount / totalLessonsCount) * 100 : 0}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#52605C] pt-1">
              <span className="tabular-nums">التدوينات: {journalCount}</span>
              <span className="tabular-nums">تحفيزات محفوظة: {favoritesCount}</span>
            </div>
          </div>

          {/* App Navigation Links */}
          <nav className="space-y-1.5" aria-label="أقسام التطبيق">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5B4C] ${
                    isActive
                      ? 'bg-[#1E5B4C] text-white font-semibold'
                      : 'text-[#52605C] hover:bg-[#F7F9F8] hover:text-[#1A2320]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap truncate">{item.desktopLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quiet Educational & Privacy Note */}
        <div className="pt-4 border-t border-[#DDE4E1] space-y-2 text-[11px] text-[#52605C] leading-relaxed">
          <p>
            محتوى تثقيفي غير تشخيصي وغير علاجي. بياناتك محفوظة محلياً على جهازك فقط.
          </p>
        </div>
      </aside>

      {/* Mobile Compact Top App Bar (48px) */}
      <header className="lg:hidden sticky top-0 z-30 h-12 bg-white/95 backdrop-blur-md border-b border-[#DDE4E1] px-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectSection('today')}
          className="font-editorial text-lg font-bold text-[#1A2320] whitespace-nowrap shrink-0 cursor-pointer"
        >
          من رمادها قامت
        </button>

        <span className="text-xs font-semibold text-[#52605C] truncate">
          {activeItem.desktopLabel}
        </span>

        <button
          type="button"
          onClick={() => onSelectSection('resources')}
          className="text-xs font-semibold text-[#1E5B4C] whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer"
        >
          الدعم المهني
        </button>
      </header>

      {/* Mobile Fixed Bottom Tab Bar (56px, total sticky < 15% viewport) */}
      <nav
        aria-label="شريط التطبيق السفلي"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#DDE4E1] grid grid-cols-5 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-[#1E5B4C]' : 'text-[#52605C]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.75} />
              <span className={`text-[10px] whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
