import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { WorkspaceEntryLink } from "@/components/website/WorkspaceEntryLink";

export const metadata: Metadata = {
  title: "公益机构对外官网",
  description: "公益机构对外展示官网占位页，提供机构简介、公益项目与动态占位及工作台登录入口。",
};

const PLACEHOLDER_SECTIONS = [
  {
    id: "about",
    index: "01",
    title: "机构简介",
    summary: "此处预留给机构使命、愿景、服务范围与团队介绍。",
    placeholderNote: "待补充：机构背景故事、服务理念与联系方式",
  },
  {
    id: "projects",
    index: "02",
    title: "公益项目",
    summary: "此处预留给核心公益项目、服务对象及年度行动成果展示。",
    placeholderNote: "待补充：项目卡片、服务人数与阶段性成果说明",
  },
  {
    id: "updates",
    index: "03",
    title: "机构动态与公开透明",
    summary: "此处预留给公益活动新闻、资助方月报与信息披露入口。",
    placeholderNote: "待补充：近期活动动态、图文记录与公开报告",
  },
] as const;

export default function PublicWebsitePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#181816]">
      {/* Top Navigation Rail */}
      <header className="sticky top-0 z-20 border-b border-[#E2DDD3] bg-[#F6F4EF]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between gap-4 px-6 sm:px-9">
          <div className="flex items-center gap-2.5">
            <BrandLogo size={22} />
            <div className="flex items-center gap-2">
              <span className="font-editorial text-[16px] font-semibold tracking-tight text-[#181816]">
                公益服务中心
              </span>
              <span className="h-1 w-1 rounded-full bg-[#B85D3B]" />
              <span className="text-[11px] tracking-wide text-[#8C857B]">对外官网</span>
            </div>
          </div>

          <nav aria-label="官网导航" className="hidden items-center gap-6 md:flex">
            {PLACEHOLDER_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-xs font-medium text-[#57534E] transition-colors hover:text-[#181816]"
              >
                {section.title}
              </a>
            ))}
          </nav>

          <WorkspaceEntryLink className="inline-flex items-center gap-1.5 rounded border border-[#D5CFC3] bg-[#FCFBF8] px-3.5 py-2 text-xs font-medium text-[#181816] transition hover:border-[#1B4D3E] hover:text-[#1B4D3E]">
            <span>进入工作台</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </WorkspaceEntryLink>
        </div>
      </header>

      {/* Single-Page Placeholder Content */}
      <main className="mx-auto w-full max-w-[1120px] flex-1 px-6 py-12 sm:px-9 lg:py-16">
        {/* Hero Masthead Placeholder */}
        <section className="border-b border-[#181816]/15 pb-12">
          <div className="inline-flex items-center gap-2 rounded bg-[#EFECE4] px-2.5 py-1 text-[11px] font-medium text-[#57534E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B4D3E]" />
            <span>官网内容设计中 · 当前为单页占位框架</span>
          </div>

          <h1 className="mt-5 max-w-2xl font-editorial text-3xl leading-tight font-semibold tracking-tight text-[#181816] sm:text-4xl">
            公益机构对外官网
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E]">
            此处为对外公开访问的官网首页占位。后续确定视觉方案与机构资料后，可直接在当前单页骨架内替换为正式内容；内部工作人员可从下方入口鉴权进入后台工作台。
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <WorkspaceEntryLink className="inline-flex items-center gap-2 rounded bg-[#1B4D3E] px-4 py-2.5 text-xs font-medium text-[#FCFBF8] transition hover:bg-[#143A2F]">
              <span>进入后台工作台</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </WorkspaceEntryLink>

            <a
              href="#about"
              className="inline-flex items-center gap-1.5 rounded border border-[#D5CFC3] bg-[#FCFBF8] px-4 py-2.5 text-xs font-medium text-[#181816] transition hover:border-[#181816]"
            >
              浏览占位板块
            </a>
          </div>
        </section>

        {/* Rule-Divided Placeholder Bands */}
        <div className="divide-y divide-[#E2DDD3] border-b border-[#E2DDD3]">
          {PLACEHOLDER_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="grid scroll-mt-20 grid-cols-1 gap-6 py-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-[#8C857B] tabular-nums">
                  {section.index}
                </span>
                <h2 className="mt-1.5 font-editorial text-lg font-semibold text-[#181816]">
                  {section.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#78716C]">{section.summary}</p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex min-h-[140px] flex-col items-center justify-center border border-dashed border-[#D5CFC3] bg-[#FCFBF8]/60 px-6 py-8 text-center">
                  <div className="h-5 w-px bg-[#CFC8BA]" />
                  <p className="mt-3 font-editorial text-sm font-medium text-[#57534E]">
                    {section.title}占位区
                  </p>
                  <p className="mt-1 text-xs text-[#8C857B]">{section.placeholderNote}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#E2DDD3] bg-[#EFECE4]/50">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-[#78716C] sm:flex-row sm:items-center sm:px-9">
          <p>公益服务中心对外官网 · 占位版本</p>
          <WorkspaceEntryLink className="font-medium text-[#57534E] underline-offset-4 transition hover:text-[#1B4D3E] hover:underline">
            工作人员工作台入口
          </WorkspaceEntryLink>
        </div>
      </footer>
    </div>
  );
}
