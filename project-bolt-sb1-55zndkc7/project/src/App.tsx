import { useState } from 'react';
import { Bot } from 'lucide-react';
import BottomNav, { type TabId } from '@/components/BottomNav';
import Toast from '@/components/Toast';
import MatchedJobs from '@/components/MatchedJobs';
import Proofreading from '@/components/Proofreading';
import { type JobPosting } from '@/data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('jobs');
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  const handleApply = (job: JobPosting) => {
    setToast({
      show: true,
      message: `지원 완료되었습니다! AI 에이전트가 이력서를 전달했습니다.`,
    });
  };

  return (
    <div className="min-h-screen bg-ink-50 text-ink-900">
      {/* Mobile-first container */}
      <div className="relative mx-auto min-h-screen w-full max-w-[480px] bg-ink-50">
        {/* Top App Bar */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-ink-200 bg-white/90 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <Bot size={18} className="text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-ink-900">JobAI</h1>
              <p className="-mt-0.5 text-[10px] font-medium text-ink-500">AI 구직 에이전트</p>
            </div>
          </div>
          <span className="rounded-full bg-accent-100 px-2.5 py-1 text-[10px] font-bold text-accent-700">
            AI 활성화
          </span>
        </header>

        {/* Tab Content */}
        <main className="px-4 pb-24 pt-4">
          {activeTab === 'jobs' && <MatchedJobs onApply={handleApply} />}
          {activeTab === 'proofreading' && <Proofreading />}
        </main>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active={activeTab} onChange={setActiveTab} />

      {/* Toast */}
      <Toast show={toast.show} message={toast.message} onClose={() => setToast((p) => ({ ...p, show: false }))} />
    </div>
  );
}
