# JobAI

모바일 환경에 맞춰 만든 취업 지원 웹 앱입니다. 채용 공고를 찾아 조건에 맞게 추려 주고, 자기소개서 초안을 다듬는 흐름을 한 화면에 묶었습니다.

- 배포 주소: https://project-three-psi-68.vercel.app/
- 작성자: 이광호
- 발표 자료: 저장소 루트의 `취업지원ai에이전트 서비스.pdf`, `취업지원ai에이전트 서비스.pptx`

## 기획 배경

채용 사이트마다 검색 조건을 다시 걸고, 공고에 맞춰 자기소개서를 고쳐 쓰는 과정이 꽤 번거롭습니다. 공고 탐색부터 문장 수정까지 따로 놀지 않게 모바일 기준으로 한 흐름에 붙였습니다.

## 주요 기능

### 1. 실시간 공고 탐색 및 매칭

- 희망 직무(프론트엔드 개발자), 보유 스택(`React`, `TypeScript`, `Next.js` 등), 선호 지역을 기준으로 공고를 찾습니다.
- 요구 기술, 마감일(D-Day), 연봉 정보와 함께 AI 매칭률(%)을 계산해 보여 줍니다.

### 2. 자기소개서 교정

- 지원 직무와 자소서 원문을 넣으면 문맥과 표현을 다듬어 직무 관련성이 드러나게 고칩니다.
- 교정 전후 점수(`68점 -> 92점`), 수정 이유, 강조할 역량 해시태그를 같이 출력합니다.

## 구조 및 사용 기술

```text
[Frontend: Bolt.new (React + TypeScript) / Vercel]
   | HTTPS 요청
   v
[Backend Gateway: Supabase Edge Functions]  <-- API 키 격리 (Secrets)
   | 서버 간 통신
   v
[AI Agent Engine: Coze Workflow + Google Web Search + Gemini 2.0 Flash]
```

- Frontend: Bolt.new, React, TypeScript, Tailwind CSS
- Backend / Security: Supabase Edge Functions (API 토큰 격리 및 중계)
- AI / Crawling: Coze AI Workflow (`job_crawler`), Google Web Search, Gemini 2.0 Flash
- Deployment / SCM: Git, GitHub, Vercel

## 한계와 다음 계획

- 직군 확장 제약: 프론트엔드(Bolt), 백엔드(Supabase), AI(Coze) 사이에 맞물린 API 키와 응답 형식을 일일이 손봐야 해서, 무리하게 직군을 넓히기보다 프론트엔드 기준으로 동작을 먼저 다졌습니다.
- 무료 플랜 유지 이슈: Supabase 무료 티어는 7일 동안 요청이 없으면 프로젝트가 멈추고 90일 뒤 만료됩니다. 계속 열어 둘 시점이 오면 Pro 플랜으로 옮기고, 전 직군 대응과 AI 모의 면접까지 붙일 생각입니다.
