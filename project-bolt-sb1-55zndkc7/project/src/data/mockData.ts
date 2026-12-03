export interface UserProfile {
  name: string;
  targetJob: string;
  skills: string[];
  experience: string;
  matchScore: number;
}

export interface JobPosting {
  id: string;
  company: string;
  companyLogo: string;
  logoBg: string;
  logoColor: string;
  title: string;
  stack: string[];
  deadline: string;
  location: string;
  matchScore: number;
  salary: string;
  url?: string | null;
}

export interface AIReport {
  refinedText: string;
  reasoning: { title: string; detail: string }[];
  competencies: string[];
  scoreBefore: number;
  scoreAfter: number;
}

export const userProfile: UserProfile = {
  name: '이광호',
  targetJob: '프론트엔드 개발자',
  skills: ['React', 'JavaScript', 'Tailwind', 'TypeScript', 'Next.js'],
  experience: '신입 · 1년',
  matchScore: 87,
};

export const regions = ['전체', '서울', '평택', '경기', '인천'] as const;
export type Region = (typeof regions)[number];

export const generateMockReport = (): AIReport => ({
  refinedText:
    '대학 시절 프론트엔드 개발에 관심을 갖게 되어, React와 TypeScript 기반의 웹 서비스를 직접 기획하고 개발하며 실무 역량을 키웠습니다. 학내 프로젝트에서 팀 리더로서 4명의 동료와 협업하여 반응형 웹 플랫폼을 3개월 만에 런칭하였고, 이 과정에서 컴포넌트 재사용성을 높이는 설계 방식을 도입해 개발 속도를 약 30% 단축했습니다. 런칭 후 사용자 피드백을 바탕으로 UI/UX를 지속 개선하며 일주일 평균 방문자 1,200명을 달성하였습니다. 이 경험을 통해 사용자 중심의 사고와 데이터 기반 개선 역량을 체득했으며, 이를 바탕으로 실무에서도 빠르게 기여할 수 있는 프론트엔드 개발자로 성장하고자 합니다.',
  reasoning: [
    {
      title: '비즈니스 어휘로 상향 조정',
      detail:
        '"관심을 갖게 되어"를 "실무 역량을 키웠습니다"로 구체화하고, "해봤습니다" 표현을 "기획하고 개발하며"의 행동 중심 어휘로 변경하여 직무 전문성과 주도성을 강조했습니다.',
    },
    {
      title: 'STAR 기법 적용 (Situation·Task·Action·Result)',
      detail:
        '상황(학내 프로젝트) → 과제(팀 리더로 협업) → 행동(재사용 가능한 컴포넌트 설계 도입) → 결과(개발 속도 30% 단축) 구조로 재구성하여 면접관이 성과를 한눈에 파악할 수 있도록 논리적 흐름을 만들었습니다.',
    },
    {
      title: '정량적 성과 추가 및 불필요한 표현 제거',
      detail:
        '"평균 방문자 1,200명 달성", "개발 속도 30% 단축" 등 수치화된 성과를 추가하여 설득력을 높였고, 중복되는 감정 표현과 모호한 서술을 제거해 간결하고 신뢰감 있는 문장으로 다듬었습니다.',
    },
  ],
  competencies: ['#직무_전문성', '#행동_중심_서술', '#논리적_구성', '#정량적_성과', '#사용자_중심_사고'],
  scoreBefore: 68,
  scoreAfter: 92,
});
