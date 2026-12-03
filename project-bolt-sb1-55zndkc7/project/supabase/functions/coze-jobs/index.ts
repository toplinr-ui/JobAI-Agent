import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const COZE_ENDPOINTS = [
  "https://api.coze.com/v1/workflow/run",
  "https://coze.com/api/v1/workflow/run",
];
const COZE_WORKFLOW_ID = "7709679223308099609";

interface CozeRunResponse {
  code?: number;
  msg?: string;
  data?: string;
}

interface RawJob {
  company?: string;
  company_name?: string;
  title?: string;
  job_title?: string;
  location?: string;
  region?: string;
  deadline?: string;
  due_date?: string;
  salary?: string;
  stack?: string[];
  skills?: string[];
  tech?: string[];
  url?: string;
  link?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const jobRole: string = typeof body.jobRole === "string" && body.jobRole.trim()
      ? body.jobRole.trim()
      : "프론트엔드 개발자";
    const location: string = typeof body.location === "string" && body.location.trim()
      ? body.location.trim()
      : "전체";

    const searchQuery = `${jobRole} ${location === "전체" ? "전국" : location} 채용 공고 site:saramin.co.kr OR site:jobkorea.co.kr`;

    let cozeToken = Deno.env.get("COZE_API_TOKEN") ?? "";
    if (!cozeToken) {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      );
      const { data, error } = await supabase.rpc("get_coze_token");
      if (error || !data) {
        return new Response(
          JSON.stringify({ error: "Coze API 토큰을 찾을 수 없습니다." }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      cozeToken = data;
    }

    const cozeBody = JSON.stringify({
      workflow_id: COZE_WORKFLOW_ID,
      parameters: {
        job_role: searchQuery,
        location,
      },
    });

    let cozeRes: Response | null = null;
    let lastDetail = "";
    for (const endpoint of COZE_ENDPOINTS) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cozeToken}`,
          "Content-Type": "application/json",
        },
        body: cozeBody,
      });
      if (res.ok) {
        cozeRes = res;
        break;
      }
      lastDetail = await res.text().catch(() => "");
      if (res.status !== 401 && res.status !== 404) {
        cozeRes = res;
        break;
      }
    }

    if (!cozeRes) {
      return new Response(
        JSON.stringify({ error: "Coze API 인증에 실패했습니다. 토큰을 확인해 주세요.", detail: lastDetail.slice(0, 300) }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!cozeRes.ok) {
      const detail = lastDetail || await cozeRes.text().catch(() => "");
      return new Response(
        JSON.stringify({ error: `Coze API 요청 실패 (${cozeRes.status})`, detail: detail.slice(0, 300) }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const cozeJson: CozeRunResponse = await cozeRes.json();
    if (typeof cozeJson.data !== "string") {
      return new Response(
        JSON.stringify({ error: "Coze 응답에 data 필드가 없습니다.", cozeResponse: cozeJson }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(cozeJson.data);
    } catch {
      return new Response(
        JSON.stringify({ error: "Coze data 필드를 JSON으로 파싱할 수 없습니다." }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const asObj = parsed as Record<string, unknown>;
    let rawList: RawJob[] = [];
    if (Array.isArray(parsed)) {
      rawList = parsed as RawJob[];
    } else if (Array.isArray(asObj?.jobs)) {
      rawList = asObj.jobs as RawJob[];
    } else if (Array.isArray(asObj?.postings)) {
      rawList = asObj.postings as RawJob[];
    } else if (Array.isArray(asObj?.data)) {
      rawList = asObj.data as RawJob[];
    }

    const logoPalette = [
      { logoBg: "bg-brand-600", logoColor: "text-white" },
      { logoBg: "bg-emerald-500", logoColor: "text-white" },
      { logoBg: "bg-yellow-400", logoColor: "text-ink-900" },
      { logoBg: "bg-sky-500", logoColor: "text-white" },
      { logoBg: "bg-rose-500", logoColor: "text-white" },
    ];

    const jobs = rawList.slice(0, 20).map((raw, idx) => {
      const company = raw.company ?? raw.company_name ?? "기업정보 없음";
      const title = raw.title ?? raw.job_title ?? "채용 공고";
      const skills = raw.stack ?? raw.skills ?? raw.tech ?? [];
      return {
        id: `coze-${idx}-${Date.now()}`,
        company,
        companyLogo: company.trim().charAt(0).toUpperCase(),
        ...logoPalette[idx % logoPalette.length],
        title,
        stack: skills,
        deadline: raw.deadline ?? raw.due_date ?? "상시",
        location: raw.location ?? raw.region ?? location,
        matchScore: Math.max(60, 96 - idx * 3),
        salary: raw.salary ?? "회사 내규",
        url: raw.url ?? raw.link ?? null,
      };
    });

    return new Response(
      JSON.stringify({ jobs, fetchedAt: new Date().toISOString() }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "알 수 없는 오류" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
