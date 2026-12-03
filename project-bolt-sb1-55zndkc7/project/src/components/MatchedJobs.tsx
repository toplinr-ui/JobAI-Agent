import { useEffect, useState } from 'react';
import { MapPin, CalendarClock, Zap, Send, Sparkles, TrendingUp, ChevronDown, Briefcase, Search, Bell, Loader2, AlertCircle } from 'lucide-react';
import { userProfile, regions, type JobPosting, type Region } from '@/data/mockData';
import { fetchCozeJobs } from '@/lib/cozeJobs';

interface MatchedJobsProps {
  onApply: (job: JobPosting) => void;
}

export default function MatchedJobs({ onApply }: MatchedJobsProps) {
  const [targetJob, setTargetJob] = useState(userProfile.targetJob);
  const [region, setRegion] = useState<Region>('전체');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  const loadJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetched = await fetchCozeJobs({ jobRole: targetJob, location: region });
      setJobs(fetched);
      if (hasLoadedOnce) {
        setShowBanner(true);
        setTimeout(() => setShowBanner(false), 5000);
      }
      setHasLoadedOnce(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : '공고를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      {/* Push notification banner */}
      {showBanner && (
        <div className="fixed inset-x-4 top-16 z-50 animate-fade-up rounded-2xl border border-brand-200 bg-white/95 p-3.5 shadow-lg backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600">
              <Bell size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink-900">새로운 공고가 도착했어요</p>
              <p className="truncate text-xs text-ink-500">AI 에이전트가 {jobs.length}건의 새 공고를 찾았습니다</p>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-ink-400 transition-colors hover:bg-ink-50 hover:text-ink-600"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* Profile Summary Card */}
      <section className="animate-fade-up rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-5 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold backdrop-blur-sm ring-1 ring-white/20">
            {userProfile.name[0]}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-xl font-bold">{userProfile.name}</h2>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                {userProfile.experience}
              </span>
            </div>
            {/* Target Job Input */}
            <div className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-white/12 px-2.5 py-1.5 ring-1 ring-inset ring-white/15 focus-within:ring-white/40 transition-all">
              <Briefcase size={13} className="shrink-0 text-brand-200" />
              <input
                type="text"
                value={targetJob}
                onChange={(e) => setTargetJob(e.target.value)}
                placeholder="희망 직무 입력"
                className="w-full bg-transparent text-sm font-semibold text-white placeholder:text-brand-200/70 focus:outline-none"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {userProfile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-white/12 px-2 py-1 text-[11px] font-semibold backdrop-blur-sm ring-1 ring-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          {/* Region Select */}
          <div className="relative flex flex-1 items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <MapPin size={18} className="shrink-0 text-brand-100" />
            <span className="text-sm font-semibold">선호 지역</span>
            <div className="relative ml-auto">
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as Region)}
                className="appearance-none rounded-lg bg-white/15 py-1 pl-2.5 pr-7 text-sm font-bold text-white outline-none ring-1 ring-inset ring-white/20 transition-colors focus:ring-white/50 [&>option]:text-ink-900"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-brand-100" />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-yellow-300" />
            <span className="text-sm font-semibold">AI 매칭 점수</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold tabular-nums">{userProfile.matchScore}</span>
            <span className="text-sm font-medium text-brand-200">점</span>
          </div>
        </div>

        {/* AI Agent Status Bar */}
        <div className="mt-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {loading ? (
                <Loader2 size={16} className="animate-spin text-brand-100" />
              ) : (
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full rounded-full ${loading ? 'bg-yellow-300' : 'bg-emerald-400'} opacity-75 ${loading ? 'animate-ping' : ''}`} />
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${loading ? 'bg-yellow-300' : 'bg-emerald-400'}`} />
                </span>
              )}
              <span className="text-sm font-semibold">
                {loading ? '실시간 AI 공고 탐색 중' : 'AI 에이전트 대기 중'}
              </span>
            </div>
            <button
              onClick={loadJobs}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-brand-700 shadow-sm transition-all duration-200 hover:bg-brand-50 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Search size={13} strokeWidth={2.5} />
              새 공고 지금 탐색하기
            </button>
          </div>
          {loading && (
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-1/3 animate-[slide-loading_1.4s_ease-in-out_infinite] rounded-full bg-white/90" />
            </div>
          )}
        </div>
      </section>

      {/* Job List Header */}
      <div className="flex items-center justify-between px-1">
        <h3 className="flex items-center gap-1.5 text-base font-bold text-ink-900">
          <TrendingUp size={18} className="text-brand-600" />
          추천 공고
        </h3>
        <span className="text-xs font-medium text-ink-500">{loading ? '탐색 중...' : `${jobs.length}건 매칭`}</span>
      </div>

      {/* Error State */}
      {error && !loading && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-500" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-red-700">공고를 불러오지 못했습니다</p>
            <p className="mt-0.5 text-xs text-red-600">{error}</p>
            <button
              onClick={loadJobs}
              className="mt-2 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-red-700"
            >
              다시 시도
            </button>
          </div>
        </div>
      )}

      {/* Job Cards */}
      <div className="space-y-4">
        {!loading && !error && jobs.map((job, idx) => (
          <JobCard
            key={job.id}
            job={job}
            delay={idx * 80}
            onApply={onApply}
          />
        ))}
        {loading && Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="animate-pulse rounded-2xl border border-ink-200 bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-ink-100" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 rounded bg-ink-100" />
                <div className="h-4 w-3/4 rounded bg-ink-100" />
              </div>
              <div className="h-8 w-12 shrink-0 rounded-full bg-ink-100" />
            </div>
            <div className="mt-3 flex gap-1.5">
              {Array.from({ length: 3 }).map((__, i) => (
                <div key={i} className="h-6 w-14 rounded-lg bg-ink-100" />
              ))}
            </div>
            <div className="mt-3 h-11 w-full rounded-xl bg-ink-100" />
          </div>
        ))}
        {!loading && !error && jobs.length === 0 && hasLoadedOnce && (
          <div className="rounded-2xl border border-ink-200 bg-white p-8 text-center">
            <Search size={28} className="mx-auto text-ink-300" />
            <p className="mt-3 text-sm font-bold text-ink-700">매칭되는 공고가 없습니다</p>
            <p className="mt-1 text-xs text-ink-500">직무나 지역을 바꿔 다시 탐색해 보세요.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function JobCard({ job, delay, onApply }: { job: JobPosting; delay: number; onApply: (j: JobPosting) => void }) {
  return (
    <article
      className="animate-slide-in group rounded-2xl border border-ink-200 bg-white p-4 shadow-card transition-all duration-300 hover:border-brand-300 hover:shadow-cardHover"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold ${job.logoBg} ${job.logoColor}`}
        >
          {job.companyLogo}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-ink-500">{job.company}</p>
          <h4 className="mt-0.5 truncate text-base font-bold text-ink-900">{job.title}</h4>
        </div>
        <div className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-center">
          <span className="text-sm font-extrabold text-brand-600">{job.matchScore}</span>
          <span className="ml-0.5 text-[9px] font-semibold text-brand-400">%매칭</span>
        </div>
      </div>

      {/* Stack */}
      {job.stack.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {job.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 rounded-lg bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-700 ring-1 ring-inset ring-ink-200"
            >
              <Zap size={10} className="text-brand-500" />
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Meta Info */}
      <div className="mt-3 flex flex-col gap-1.5 text-xs text-ink-500">
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="shrink-0 text-ink-400" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <CalendarClock size={13} className="shrink-0 text-ink-400" />
            <span>마감 {job.deadline}</span>
          </div>
          <span className="font-semibold text-ink-700">{job.salary}</span>
        </div>
      </div>

      {/* Apply Button */}
      <button
        onClick={() => onApply(job)}
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition-all duration-200 active:scale-[0.98] hover:bg-brand-700 active:bg-brand-800"
      >
        <Send size={15} strokeWidth={2.5} />
        원클릭 지원
      </button>
    </article>
  );
}
