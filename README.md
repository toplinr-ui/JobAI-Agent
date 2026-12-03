# 🚀 JobAI : 모바일 취업지원 AI 에이전트 서비스

실시간 웹 크롤링 기반의 **맞춤형 채용 공고 매칭**과 LLM 기반의 **원클릭 자기소개서 교정**을 지원하는 모바일 최적화 취업 지원 AI 에이전트 웹 애플리케이션입니다.

- **🌐 Live Demo (실제 서비스 링크):** [https://project-three-psi-68.vercel.app/](https://project-three-psi-68.vercel.app/)
- **👤 개발자:** 스마트콘텐츠학과 2017151056 이광호
- **📄 최종 발표자료:** 저장소 내 업로드된 `취업지원ai에이전트 서비스.pdf` 및 `.pptx` 파일 참고

---

## 📌 1. 기획 배경 및 목적
- **기존 문제점:** 구직자가 여러 채용 사이트에서 조건에 맞는 공고를 일일이 검색하고, 지원 직무에 맞춰 자기소개서를 수정하는 데 많은 시간이 소요됩니다.
- **해결 방안:** AI 에이전트가 조건에 맞는 채용 공고를 자동으로 탐색·매칭해 주고, 버튼 한 번으로 자기소개서를 교정해 주는 모바일 웹앱 서비스를 구현했습니다.

---

## ✨ 2. 주요 기능
1. **AI 에이전트 기반 실시간 공고 크롤링 & 매칭**
   - 희망 직무(프론트엔드 개발자), 보유 기술 스택(`React`, `TypeScript`, `Next.js` 등), 선호 지역을 기반으로 실시간 채용 공고를 탐색합니다.
   - 공고별 핵심 요구 기술, 마감 기한(D-Day), 연봉 정보 및 **AI 매칭률(%)**을 산출하여 추천합니다.
2. **원클릭 AI 자기소개서 교정**
   - 지원 직무와 자소서 원문을 입력하면 AI가 문맥과 어휘를 분석해 직무 전문성이 돋보이는 문장으로 교정합니다.
   - 교정 전/후 점수 비교(`68점 → 92점`), 문맥 교정 사유, 강조된 핵심 역량 해시태그를 함께 제공합니다.

---

## 🛠️ 3. 사용 기술 및 AI 아키텍처

```text
[Frontend: Bolt.new (React + TypeScript) / Vercel 클라우드 호스팅]
       │  (HTTPS 요청)
       ▼
[Backend Gateway: Supabase Edge Functions]  ◀── API 키 보안 격리 (Secrets)
       │  (서버 간 통신)
       ▼
[AI Agent Engine: Coze Workflow + Google Web Search + Gemini 2.0 Flash]
```

- **Frontend:** Bolt.new, React, TypeScript, Tailwind CSS
- **Backend / Security:** Supabase Edge Functions (API 토큰 보안 격리 및 중간 서버 역할)
- **AI Engine & Crawling:** Coze AI Workflow (`job_crawler`), Google Web Search, Gemini 2.0 Flash
- **Deployment & SCM:** Git / GitHub, Vercel

---

## 🔧 4. 개발 과정 한계점 및 느낀 점
- **복잡한 API 키 연동 및 직군 제한:** 프론트엔드(Bolt)·백엔드(Supabase)·AI(Coze)가 각각의 API 키와 데이터 형식으로 연결되어 있어 타 직군 확장 대신 프론트엔드 직무 중심으로 완성도를 높였습니다.
- **클라우드 무료 플랜 제약:** Supabase 무료 플랜 특성상 7일간 미사용 시 서버가 자동 일시정지(90일 후 만료)되므로, 향후 상용 서비스 운영 시 유료(Pro) 플랜 전환 및 전 직군·AI 모의 면접 기능 확장을 계획하고 있습니다.
