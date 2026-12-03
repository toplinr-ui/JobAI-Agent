import { useState } from 'react';
import { Wand2, Sparkles, FileText, Lightbulb, Tag, TrendingUp, CheckCircle2 } from 'lucide-react';
import { generateMockReport, type AIReport } from '@/data/mockData';

export default function Proofreading() {
  const [targetJob, setTargetJob] = useState('');
  const [essay, setEssay] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<AIReport | null>(null);

  const canSubmit = targetJob.trim().length > 0 && essay.trim().length > 10 && !loading;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setLoading(true);
    setReport(null);
    setTimeout(() => {
      setReport(generateMockReport());
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <section className="animate-fade-up rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white shadow-lg">
        <div className="flex items-center gap-2">
          <Wand2 size={20} className="text-yellow-300" />
          <h2 className="text-lg font-bold">AI 자소서 교정</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-brand-100">
          지원할 직무와 자기소개서를 입력하시면 AI 에이전트가 즉시 교정해 드립니다.
        </p>
      </section>

      {/* Input Form */}
      <section className="animate-fade-up space-y-4 rounded-2xl border border-ink-200 bg-white p-4 shadow-card" style={{ animationDelay: '60ms' }}>
        <div>
          <label className="mb-1.5 block text-sm font-bold text-ink-800">지원 직무</label>
          <input
            type="text"
            value={targetJob}
            onChange={(e) => setTargetJob(e.target.value)}
            placeholder="예: 프론트엔드 개발자"
            className="w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm font-medium text-ink-900 placeholder:text-ink-400 transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-glow"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-bold text-ink-800">자기소개서 입력</label>
          <textarea
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            placeholder="자기소개서 내용을 입력하세요..."
            rows={7}
            className="w-full resize-none rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm font-medium leading-relaxed text-ink-900 placeholder:text-ink-400 transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-glow"
          />
          <div className="mt-1 flex justify-end">
            <span className="text-xs font-medium text-ink-400">{essay.length}자</span>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition-all duration-200 ${
            canSubmit
              ? 'bg-brand-600 text-white active:scale-[0.98] hover:bg-brand-700 active:bg-brand-800'
              : 'cursor-not-allowed bg-ink-200 text-ink-400'
          }`}
        >
          <Sparkles size={16} strokeWidth={2.5} />
          원클릭 교정하기
        </button>
      </section>

      {/* Loading State */}
      {loading && <LoadingSpinner />}

      {/* AI Report */}
      {report && !loading && <AIReportBox report={report} />}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <section className="animate-fade-up flex flex-col items-center justify-center rounded-2xl border border-brand-200 bg-brand-50 py-10">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-4 border-brand-200" />
        <span className="absolute inset-0 animate-spin-slow rounded-full border-4 border-transparent border-t-brand-600" />
        <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-brand-400" />
        <Sparkles size={22} className="text-brand-600" />
      </div>
      <p className="mt-5 text-sm font-bold text-brand-800">AI 에이전트가 문맥과 오탈자를 교정 중입니다...</p>
      <p className="mt-1 text-xs font-medium text-brand-500">잠시만 기다려주세요</p>
    </section>
  );
}

function AIReportBox({ report }: { report: AIReport }) {
  return (
    <section className="animate-slide-in space-y-4 rounded-2xl border border-ink-200 bg-white p-4 shadow-cardHover">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-ink-100 pb-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-100">
          <CheckCircle2 size={20} className="text-accent-600" />
        </div>
        <div>
          <h3 className="text-base font-bold text-ink-900">AI 교정 결과</h3>
          <p className="text-xs font-medium text-ink-500">AI 에이전트가 완성한 맞춤형 피드백</p>
        </div>
      </div>

      {/* Score Comparison */}
      <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-brand-50 to-accent-50 p-3">
        <div className="flex-1 text-center">
          <p className="text-[11px] font-semibold text-ink-500">교정 전</p>
          <p className="text-2xl font-extrabold text-ink-400">{report.scoreBefore}</p>
        </div>
        <div className="flex flex-col items-center">
          <TrendingUp size={20} className="text-brand-600" />
          <span className="mt-0.5 text-[10px] font-bold text-brand-600">+{report.scoreAfter - report.scoreBefore}</span>
        </div>
        <div className="flex-1 text-center">
          <p className="text-[11px] font-semibold text-brand-600">교정 후</p>
          <p className="text-2xl font-extrabold text-brand-600">{report.scoreAfter}</p>
        </div>
      </div>

      {/* Refined Text */}
      <ReportSection icon={<FileText size={16} />} title="수정본 (Refined Text)" color="text-brand-600">
        <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3.5">
          <p className="text-sm leading-relaxed text-ink-800">{report.refinedText}</p>
        </div>
      </ReportSection>

      {/* Reasoning */}
      <ReportSection icon={<Lightbulb size={16} />} title="문맥 및 오탈자 교정 이유 (Reasoning)" color="text-amber-500">
        <ul className="space-y-3">
          {report.reasoning.map((item, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-600">
                {idx + 1}
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-600">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </ReportSection>

      {/* Competencies */}
      <ReportSection icon={<Tag size={16} />} title="강조된 핵심 역량 (Highlighted Competencies)" color="text-accent-600">
        <div className="flex flex-wrap gap-2">
          {report.competencies.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-accent-100 px-2.5 py-1.5 text-xs font-bold text-accent-700 ring-1 ring-inset ring-accent-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </ReportSection>
    </section>
  );
}

function ReportSection({
  icon,
  title,
  color,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5">
        <span className={color}>{icon}</span>
        <h4 className="text-sm font-bold text-ink-900">{title}</h4>
      </div>
      {children}
    </div>
  );
}
