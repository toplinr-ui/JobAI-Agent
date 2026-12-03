import type { JobPosting } from '../data/mockData';

export interface FetchJobsParams {
  jobRole: string;
  location: string;
}

const FUNCTION_URL = 'https://supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Jhfx16eekWM2QIT_KVti0A_cgPU00GP';

export async function fetchCozeJobs({ jobRole, location }: FetchJobsParams): Promise<JobPosting[]> {
  const safeRole = (jobRole || '프론트엔드 개발자').trim();
  const safeLocation = (!location || location === '전체') ? '서울' : location.trim();
  const queryText = `${safeRole} ${safeLocation} 채용 공고 site:saramin.co.kr OR site:jobkorea.co.kr`;

  const response = await fetch('https://supabase.co', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      job_role: queryText,
      location: safeLocation,
    }),
  });

  if (!response.ok) {
    throw new Error(`서버 연결 오류 (${response.status})`);
  }

  const resJson = await response.json();

  if (resJson.code !== 0) {
    throw new Error(`Coze 응답 오류 (${resJson.code}): ${resJson.msg || '알 수 없는 오류'}`);
  }

  let parsedData: unknown = resJson.data;
  if (typeof parsedData === 'string') {
    const cleaned = parsedData.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    parsedData = JSON.parse(cleaned);
  }

  let rawJobs: any[] = [];
  if (Array.isArray(parsedData)) {
    rawJobs = parsedData;
  } else if (parsedData && typeof parsedData === 'object') {
    const obj = parsedData as Record<string, unknown>;
    if (Array.isArray(obj.job_list)) {
      rawJobs = obj.job_list;
    } else if (typeof obj.job_list === 'string') {
      const cleanedList = obj.job_list.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      rawJobs = JSON.parse(cleanedList);
    }
  }

  if (!Array.isArray(rawJobs) || rawJobs.length === 0) {
    throw new Error('검색된 채용 공고가 없습니다.');
  }

  return rawJobs.map((item, idx) => ({
    id: item.id || `coze-job-${Date.now()}-${idx}`,
    company: item.company || '채용 기업',
    title: item.title || '채용 공고',
    skills: Array.isArray(item.skills) ? item.skills : ['React', 'JavaScript'],
    location: item.location || safeLocation,
    deadline: item.deadline || '채용시 마감',
    salary: item.salary || '회사내규에 따름',
    matchScore: typeof item.match_score === 'number' ? item.match_score : (item.matchScore || 88),
    url: item.url || 'https://saramin.co.kr',
    logoColor: ['bg-emerald-500', 'bg-blue-600', 'bg-indigo-600', 'bg-purple-600', 'bg-orange-500'][idx % 5],
    logoText: (item.company || '채').slice(0, 1),
  })) as JobPosting[];
}
