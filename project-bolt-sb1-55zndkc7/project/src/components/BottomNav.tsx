import { Briefcase, PenLine } from 'lucide-react';

export type TabId = 'jobs' | 'proofreading';

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: typeof Briefcase }[] = [
  { id: 'jobs', label: '맞춤 공고', icon: Briefcase },
  { id: 'proofreading', label: '자소서 교정', icon: PenLine },
];

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[480px] -translate-x-1/2 border-t border-ink-200 bg-white/90 backdrop-blur-xl shadow-nav pb-[env(safe-area-inset-bottom)]">
      <div className="flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`relative flex flex-1 flex-col items-center gap-1 py-3 transition-colors duration-200 ${
                isActive ? 'text-brand-600' : 'text-ink-400'
              }`}
              aria-label={tab.label}
            >
              {isActive && (
                <span className="absolute top-0 h-1 w-10 rounded-full bg-brand-600 transition-all duration-300" />
              )}
              <Icon
                size={22}
                strokeWidth={isActive ? 2.4 : 2}
                className={`transition-transform duration-200 ${isActive ? '-translate-y-0.5 scale-110' : ''}`}
              />
              <span className={`text-[11px] font-semibold tracking-tight ${isActive ? '' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
