"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FileCheck2,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import { ChenxiEmblem } from "@/components/website/ChenxiEmblem";
import { WorkspaceEntryLink } from "@/components/website/WorkspaceEntryLink";
import {
  CHENXI_ORGANIZATION,
  COLLABORATION_CHANNELS,
  DISAMBIGUATION_NOTICE,
  FEATURED_PUBLIC_ACTION,
  HERO_KEY_FACTS,
  PLANNING_TRANSPARENCY_NOTE,
  REGISTRY_FIELDS,
  SERVICE_DOMAINS,
  WEBSITE_NAV_ITEMS,
  buildTelHref,
  formatPhoneDisplay,
} from "@/lib/website-data";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface CopyFeedbackButtonProps {
  value: string;
  label: string;
  copiedLabel?: string;
  variant?: "light" | "dark";
  className?: string;
}

function CopyFeedbackButton({
  value,
  label,
  copiedLabel = "已复制",
  variant = "light",
  className = "",
}: CopyFeedbackButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.append(textarea);
        textarea.select();
        success = document.execCommand("copy");
        textarea.remove();
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  const baseStyles =
    variant === "dark"
      ? copied
        ? "border-[#E5A952]/60 bg-[#E5A952]/15 text-[#F6D59B]"
        : "border-[#304558] bg-[#121E28]/70 text-[#DCE4EC] hover:border-[#E5A952]/60 hover:text-white"
      : copied
        ? "border-[#3D6B6E]/40 bg-[#EEF5F5] text-[#2F585B]"
        : "border-[#D8D5CE] bg-white text-[#14191F] hover:border-[#121E28]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${baseStyles} ${className}`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

export function PublicWebsiteView() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const formattedPhone = formatPhoneDisplay(CHENXI_ORGANIZATION.phoneRaw);
  const telHref = buildTelHref(CHENXI_ORGANIZATION.phoneRaw);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-[#14191F] selection:bg-[#C87D2F]/20 selection:text-[#121E28]">
        {/* Architectural Top Navigation Bar */}
        <header className="sticky top-0 z-30 border-b border-[#E6E4DF]/90 bg-[#FAFAF8]/90 backdrop-blur-md">
          <div className="mx-auto flex h-[74px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <a href="#top" className="group flex min-w-0 items-center gap-3">
              <ChenxiEmblem size={34} variant="dark" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-[17px] font-semibold tracking-tight text-[#121E28]">
                    {CHENXI_ORGANIZATION.shortName}
                  </span>
                  <span className="hidden h-3 w-px bg-[#D8D5CE] sm:inline-block" />
                  <span className="hidden truncate text-[11px] font-medium tracking-wide text-[#76808A] sm:inline">
                    {CHENXI_ORGANIZATION.fullName}
                  </span>
                </div>
                <p className="hidden font-mono text-[9.5px] tracking-[0.14em] text-[#8E96A0] uppercase lg:block">
                  {CHENXI_ORGANIZATION.englishSubtitle}
                </p>
              </div>
            </a>

            <nav aria-label="官网导航" className="hidden items-center gap-7 md:flex">
              {WEBSITE_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative py-1 text-[13px] font-medium text-[#47505A] transition-colors hover:text-[#121E28] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#C87D2F] after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={telHref}
                className="hidden items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-[#47505A] tabular-nums transition-colors hover:bg-[#F2F1EE] hover:text-[#121E28] xl:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-[#C87D2F]" />
                <span>{formattedPhone}</span>
              </a>

              <WorkspaceEntryLink className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D5CE] bg-white px-3.5 py-2 text-xs font-medium text-[#121E28] transition hover:border-[#121E28] hover:bg-[#121E28] hover:text-[#FAFAF8]">
                <span>工作台入口</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </WorkspaceEntryLink>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "关闭导航菜单" : "打开导航菜单"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E6E4DF] bg-white text-[#121E28] transition hover:border-[#121E28] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                aria-label="移动端导航"
                className="overflow-hidden border-t border-[#E6E4DF] bg-[#FAFAF8] md:hidden"
              >
                <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4">
                  {WEBSITE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-[#14191F] transition hover:bg-[#F2F1EE]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8E96A0]" />
                    </a>
                  ))}
                  <div className="mt-2 border-t border-[#E6E4DF] pt-3">
                    <a
                      href={telHref}
                      className="flex items-center gap-2 rounded-md bg-[#121E28] px-3.5 py-2.5 font-mono text-xs font-medium text-[#FAFAF8] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E5A952]" />
                      <span>联系中心：{formattedPhone}</span>
                    </a>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="flex-1">
          {/* 1. Editorial Hero Section */}
          <section className="relative overflow-hidden border-b border-[#E6E4DF]">
            {/* Whisper-quiet morning dawn ambient wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,125,47,0.11)_0%,rgba(200,125,47,0.03)_42%,transparent_72%)]"
            />

            <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
              {/* Left Narrative Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="lg:col-span-7"
              >
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E6E4DF] bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#47505A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C87D2F]" />
                  <span>{CHENXI_ORGANIZATION.registrationAuthority}核准登记</span>
                  <span className="text-[#D8D5CE]">·</span>
                  <span className="font-mono text-[11px] text-[#76808A] tabular-nums">
                    EST. 2024
                  </span>
                </div>

                <h1 className="mt-7 font-editorial text-[40px] leading-[1.14] font-semibold tracking-tight text-[#121E28] sm:text-[52px] lg:text-[58px]">
                  晨光所至，
                  <br />
                  <span className="text-[#C87D2F]">烟火</span>常暖。
                </h1>

                <p className="mt-5 max-w-xl font-editorial text-lg leading-relaxed font-medium text-[#1E2B36] sm:text-[20px]">
                  {CHENXI_ORGANIZATION.heroLead}
                </p>

                <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-[#47505A]">
                  {CHENXI_ORGANIZATION.heroDescription}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#story"
                    className="group inline-flex items-center gap-2 rounded-md bg-[#121E28] px-6 py-3 text-[13.5px] font-medium text-[#FAFAF8] transition hover:bg-[#1E3142]"
                  >
                    <span>查阅公开公益事迹</span>
                    <ArrowRight className="h-4 w-4 text-[#E5A952] transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md border border-[#D8D5CE] bg-white px-6 py-3 text-[13.5px] font-medium text-[#121E28] transition hover:border-[#121E28]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C87D2F]" />
                    <span>联系机构与志愿咨询</span>
                  </a>
                </div>

                {/* Key Institutional Facts Bar */}
                <div className="mt-12 grid grid-cols-1 gap-5 border-t border-[#E6E4DF] pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E6E4DF]">
                  {HERO_KEY_FACTS.map((fact, idx) => (
                    <div
                      key={fact.label}
                      className={idx === 0 ? "sm:pr-6" : idx === 1 ? "sm:px-6" : "sm:pl-6"}
                    >
                      <p className="text-[11px] font-medium tracking-wider text-[#76808A]">
                        {fact.label}
                      </p>
                      <p className="mt-1.5 font-editorial text-xl font-semibold tracking-tight text-[#121E28] tabular-nums">
                        {fact.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#76808A]">{fact.note}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Gallery Artwork Frame */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                className="lg:col-span-5"
              >
                <div className="overflow-hidden rounded-xl border border-[#E6E4DF] bg-white p-3 shadow-[0_24px_60px_-36px_rgba(18,30,40,0.26)]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#121E28]">
                    <Image
                      src="/images/chenxi-dawn-hero.webp"
                      alt="晨希公益社区长者暖餐与清晨守望主题插画"
                      fill
                      priority
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Unobstructed Museum Dispatch Caption Below Artwork */}
                  <a
                    href="#story"
                    className="group mt-3 flex items-center justify-between gap-3 rounded-lg border border-[#ECEAE4] bg-[#FAFAF8] px-4 py-3 transition hover:border-[#C87D2F]/50 hover:bg-[#FDF6EC]/65"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#C87D2F] uppercase">
                        2025.03 · PUBLIC RECORD · 云南昆明官渡
                      </p>
                      <p className="mt-1 font-editorial text-[15px] font-semibold text-[#121E28]">
                        助力双龙桥、佴家湾老年幸福食堂
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[#76808A]">
                        捐赠大米食用油并志愿协餐 · 官渡区政府官网报道
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E6E4DF] bg-white text-[#121E28] transition group-hover:border-[#121E28] group-hover:bg-[#121E28] group-hover:text-[#E5A952]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. Featured Public Action Record (#story) */}
          <section
            id="story"
            className="scroll-mt-20 border-b border-[#E6E4DF] bg-white py-20 lg:py-28"
          >
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
              {/* Section Header */}
              <div className="flex flex-col justify-between gap-6 border-b border-[#E6E4DF] pb-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C87D2F] uppercase">
                    01 / PUBLIC ACTION RECORD
                  </p>
                  <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#121E28] sm:text-[38px]">
                    {FEATURED_PUBLIC_ACTION.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] text-[#47505A]">
                    {FEATURED_PUBLIC_ACTION.subtitle}
                  </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-md border border-[#E6E4DF] bg-[#FAFAF8] px-3.5 py-2 text-xs text-[#47505A]">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-[#3D6B6E]" />
                  <span>
                    信息来源：
                    <strong className="font-medium text-[#121E28]">
                      {FEATURED_PUBLIC_ACTION.sourceName}
                    </strong>
                    （
                    <span className="font-mono tabular-nums">
                      {FEATURED_PUBLIC_ACTION.publishedDate}
                    </span>{" "}
                    发布）
                  </span>
                </div>
              </div>

              {/* Main Story Feature Grid */}
              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Visual + Action Timeline */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="lg:col-span-5"
                >
                  <figure className="overflow-hidden rounded-xl border border-[#E6E4DF] bg-[#FAFAF8]">
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#121E28]">
                      <Image
                        src={FEATURED_PUBLIC_ACTION.imagePath}
                        alt={FEATURED_PUBLIC_ACTION.imageAlt}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                    <figcaption className="border-t border-[#E6E4DF] px-4 py-3 text-[11.5px] leading-relaxed text-[#76808A]">
                      {FEATURED_PUBLIC_ACTION.imageDisclaimer}
                    </figcaption>
                  </figure>

                  {/* Action Chronology */}
                  <div className="mt-8">
                    <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#76808A] uppercase">
                      行动落地脉络 · {FEATURED_PUBLIC_ACTION.dateLabel}
                    </h3>
                    <ol className="mt-4 divide-y divide-[#E6E4DF] border-y border-[#E6E4DF]">
                      {FEATURED_PUBLIC_ACTION.timeline.map((item) => (
                        <li key={item.step} className="flex gap-4 py-4">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-[#C87D2F] tabular-nums">
                            {item.step}
                          </span>
                          <div>
                            <h4 className="font-editorial text-[15px] font-semibold text-[#121E28]">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#47505A]">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.div>

                {/* Right Story Summary, Beneficiary Sites, Leadership Statement */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
                  className="flex flex-col justify-between gap-8 lg:col-span-7"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C87D2F]">
                      <Utensils className="h-3.5 w-3.5" />
                      <span>已核实公开事迹纪实</span>
                    </div>

                    <p className="mt-3 text-[16px] leading-[1.9] text-[#27313B]">
                      {FEATURED_PUBLIC_ACTION.summary}
                    </p>

                    {/* Two Beneficiary Community Canteens */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {FEATURED_PUBLIC_ACTION.beneficiaries.map((site, idx) => (
                        <article
                          key={site.id}
                          className="relative flex flex-col justify-between rounded-xl border border-[#E6E4DF] bg-[#FAFAF8] p-5"
                        >
                          <div className="absolute top-0 right-5 left-5 h-[2px] bg-[#C87D2F]/70" />
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-medium text-[#8E96A0] tabular-nums">
                                受助站点 0{idx + 1}
                              </span>
                              <span className="rounded bg-[#EEF5F5] px-2 py-0.5 text-[11px] font-medium text-[#3D6B6E]">
                                {site.district}
                              </span>
                            </div>
                            <h3 className="mt-3 font-editorial text-lg font-semibold text-[#121E28]">
                              {site.name}
                            </h3>
                            <dl className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#47505A]">
                              <div className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C87D2F]" />
                                <div>
                                  <dt className="inline font-medium text-[#121E28]">物资捐赠：</dt>
                                  <dd className="inline">{site.supplies}</dd>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3D6B6E]" />
                                <div>
                                  <dt className="inline font-medium text-[#121E28]">现场志愿：</dt>
                                  <dd className="inline">{site.volunteerWork}</dd>
                                </div>
                              </div>
                            </dl>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Editorial Leadership Quote Block */}
                  <blockquote className="relative overflow-hidden rounded-xl bg-[#121E28] p-7 text-[#F5F3EE] sm:p-9">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-0 w-1 bg-[#E5A952]"
                    />
                    <p className="font-mono text-[10.5px] tracking-[0.16em] text-[#E5A952] uppercase">
                      PUBLIC COMMITMENT · 理事长公开表态
                    </p>
                    <p className="mt-4 font-editorial text-2xl leading-snug font-semibold tracking-tight text-white sm:text-[28px]">
                      “{FEATURED_PUBLIC_ACTION.leaderQuote.quote}”
                    </p>
                    <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-[#B6C2CE]">
                      <span>
                        <strong className="font-medium text-white">
                          {FEATURED_PUBLIC_ACTION.leaderQuote.speaker}
                        </strong>{" "}
                        · {FEATURED_PUBLIC_ACTION.leaderQuote.role}
                      </span>
                      <span className="font-mono text-[11px] text-[#8FA0B0] tabular-nums">
                        {FEATURED_PUBLIC_ACTION.publishedDate} · {FEATURED_PUBLIC_ACTION.sourceName}
                      </span>
                    </footer>
                  </blockquote>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 3. Service Scope & Focus Direction (#mission) */}
          <section
            id="mission"
            className="scroll-mt-20 border-b border-[#E6E4DF] bg-[#F2F1EE] py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C87D2F] uppercase">
                    02 / SCOPE & DIRECTION
                  </p>
                  <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#121E28] sm:text-[36px]">
                    法定公益服务范围与当前重点
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#47505A]">
                    围绕登记核准的四大公益方向稳步推进，立足基层社区真实需求，把每一次善意落实在具体行动中。
                  </p>
                </div>
                <p className="font-mono text-xs text-[#76808A]">
                  核准业务：济困 · 扶老 · 救孤 · 助残
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICE_DOMAINS.map((domain, index) => (
                  <motion.article
                    key={domain.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: index * 0.05, ease: EASE_EDITORIAL }}
                    className={`flex flex-col justify-between rounded-xl border p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                      domain.isCurrentFocus
                        ? "border-[#121E28] bg-[#121E28] text-[#F5F3EE] shadow-[0_18px_40px_-24px_rgba(18,30,40,0.45)]"
                        : "border-[#E0DDD6] bg-[#FAFAF8] text-[#14191F]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            domain.isCurrentFocus ? "text-[#E5A952]" : "text-[#8E96A0]"
                          }`}
                        >
                          {domain.index}
                        </span>
                        {domain.focusTag ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E5A952]/18 px-2.5 py-0.5 text-[11px] font-medium text-[#F3C97B]">
                            <Sparkles className="h-3 w-3" />
                            <span>{domain.focusTag}</span>
                          </span>
                        ) : (
                          <span className="text-[10.5px] font-medium tracking-wider text-[#8E96A0]">
                            登记范围
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-5 font-editorial text-2xl font-semibold tracking-tight ${
                          domain.isCurrentFocus ? "text-white" : "text-[#121E28]"
                        }`}
                      >
                        {domain.title}
                      </h3>
                      <p
                        className={`mt-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
                          domain.isCurrentFocus ? "text-[#8FA0B0]" : "text-[#8E96A0]"
                        }`}
                      >
                        {domain.englishLabel}
                      </p>

                      <p
                        className={`mt-4 text-[13.5px] leading-[1.8] ${
                          domain.isCurrentFocus ? "text-[#CBD4DD]" : "text-[#47505A]"
                        }`}
                      >
                        {domain.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-6 border-t pt-3.5 text-[11.5px] ${
                        domain.isCurrentFocus
                          ? "border-white/12 text-[#E5A952]"
                          : "border-[#E6E4DF] text-[#76808A]"
                      }`}
                    >
                      {domain.isCurrentFocus
                        ? "已开展社区老年幸福食堂助餐实践"
                        : "依据登记章程依法开展"}
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Honest Transparency Note */}
              <div className="mt-8 flex items-start gap-3 rounded-lg border border-[#E0DDD6] bg-[#FAFAF8] px-5 py-4 text-xs leading-relaxed text-[#5C6670]">
                <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-[#C87D2F]" />
                <p>{PLANNING_TRANSPARENCY_NOTE}</p>
              </div>
            </div>
          </section>

          {/* 4. Official Registry Ledger & Disambiguation (#credentials) */}
          <section
            id="credentials"
            className="scroll-mt-20 border-b border-[#E6E4DF] bg-[#FAFAF8] py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Summary + Copyable Credit Code */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C87D2F] uppercase">
                    03 / OFFICIAL REGISTRY
                  </p>
                  <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#121E28]">
                    机构公示与身份核验
                  </h2>
                  <p className="mt-3.5 text-[14px] leading-[1.85] text-[#47505A]">
                    公开透明是公益组织的立身之本。以下公示本中心在官渡区民政局核准登记的全部主体信息，欢迎社会公众、社区及合作伙伴随时核验。
                  </p>

                  {/* Copyable Credit Code Card */}
                  <div className="mt-7 rounded-xl border border-[#E6E4DF] bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tracking-wide text-[#76808A]">
                        统一社会信用代码
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5F5] px-2 py-0.5 text-[11px] font-medium text-[#3D6B6E]">
                        <ShieldCheck className="h-3 w-3" />
                        <span>存续{CHENXI_ORGANIZATION.statusLabel}</span>
                      </span>
                    </div>
                    <p className="mt-2.5 break-all font-mono text-[17px] font-semibold tracking-wide text-[#121E28] tabular-nums">
                      {CHENXI_ORGANIZATION.creditCode}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6E4DF] pt-3.5">
                      <span className="text-[11px] text-[#76808A]">
                        有效期至 {CHENXI_ORGANIZATION.validUntil}
                      </span>
                      <CopyFeedbackButton
                        value={CHENXI_ORGANIZATION.creditCode}
                        label="复制代码"
                        copiedLabel="已复制代码"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Full Official Registry Specification Ledger */}
                <div className="lg:col-span-8">
                  <div className="overflow-hidden rounded-xl border border-[#E6E4DF] bg-white">
                    <div className="flex items-center justify-between border-b border-[#E6E4DF] bg-[#F7F6F3] px-6 py-3.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#121E28]">
                        <Building2 className="h-4 w-4 text-[#C87D2F]" />
                        <span>民办非企业单位登记基本信息</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#76808A]">
                        登记机关：{CHENXI_ORGANIZATION.registrationAuthority}
                      </span>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2">
                      {REGISTRY_FIELDS.map((field, index) => {
                        const pairOffset = REGISTRY_FIELDS.slice(0, index).filter(
                          (item) => !item.fullWidth,
                        ).length;
                        const isLeftHalf = !field.fullWidth && pairOffset % 2 === 0;
                        return (
                          <div
                            key={field.key}
                            className={`border-b border-[#E6E4DF] px-6 py-4 last:border-b-0 ${
                              field.fullWidth
                                ? "sm:col-span-2"
                                : isLeftHalf
                                  ? "sm:border-r sm:border-[#E6E4DF]"
                                  : ""
                            }`}
                          >
                            <dt className="text-[11.5px] font-medium text-[#76808A]">
                              {field.label}
                            </dt>
                            <dd
                              className={`mt-1.5 text-[14.5px] leading-relaxed ${
                                field.highlight
                                  ? "font-mono font-semibold text-[#121E28] tabular-nums"
                                  : field.monospace
                                    ? "font-mono text-[#14191F] tabular-nums"
                                    : "font-medium text-[#14191F]"
                              }`}
                            >
                              {field.value}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>

                  {/* Anti-Confusion Disambiguation Notice */}
                  <div className="mt-5 rounded-xl border border-[#EBD5B3] bg-[#FDF6EC] p-5 sm:p-6">
                    <div className="flex items-start gap-3.5">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B66A1D]" />
                      <div>
                        <h3 className="font-editorial text-[15px] font-semibold text-[#5C3409]">
                          {DISAMBIGUATION_NOTICE.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-[1.8] text-[#6E4518]">
                          {DISAMBIGUATION_NOTICE.body}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {DISAMBIGUATION_NOTICE.unrelatedExamples.map((example) => (
                            <span
                              key={example}
                              className="rounded border border-[#E5C99F] bg-white/75 px-2.5 py-1 text-[11.5px] text-[#7A4D1D]"
                            >
                              非本机构：{example}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Deep Indigo-Slate Architectural Contact & Participation Band (#contact) */}
          <section id="contact" className="scroll-mt-20 bg-[#121E28] py-20 text-[#F5F3EE] lg:py-24">
            <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
              {/* Left Invitation Copy */}
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#E5A952] uppercase">
                  04 / CONTACT & COLLABORATION
                </p>
                <h2 className="mt-3 font-editorial text-3xl leading-snug font-semibold tracking-tight text-white sm:text-[38px]">
                  与晨希同行，
                  <br />
                  让善意落到身边每一餐。
                </h2>
                <p className="mt-4 max-w-lg text-[14.5px] leading-[1.85] text-[#B6C2CE]">
                  无论是社区老年幸福食堂合作、物资定向对接、一线志愿参与，还是核验公益信息与获取活动现场图文档案，欢迎随时与我们取得联系。
                </p>

                <ul className="mt-8 space-y-4 border-t border-white/12 pt-7">
                  {COLLABORATION_CHANNELS.map((channel) => (
                    <li key={channel.title} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5A952]" />
                      <div>
                        <h3 className="text-[14px] font-semibold text-white">{channel.title}</h3>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-[#9BAAB8]">
                          {channel.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Direct Contact Modules */}
              <div className="flex flex-col justify-center gap-5 lg:col-span-6">
                {/* Phone Contact Card */}
                <div className="rounded-xl border border-[#2A3D4E] bg-[#1A2A37] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#E5A952]">
                      <Phone className="h-4 w-4" />
                      <span>机构联系电话</span>
                    </span>
                    <span className="text-[11px] text-[#8FA0B0]">公益咨询 / 合作 / 资料获取</span>
                  </div>

                  <p className="mt-4 font-mono text-3xl font-semibold tracking-wider text-white tabular-nums sm:text-[34px]">
                    {formattedPhone}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 rounded-md bg-[#C87D2F] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B26B22]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>直接拨打电话</span>
                    </a>

                    <CopyFeedbackButton
                      value={CHENXI_ORGANIZATION.phoneRaw}
                      label="复制号码"
                      copiedLabel="号码已复制"
                      variant="dark"
                      className="px-4 py-2.5"
                    />
                  </div>
                </div>

                {/* Address & Supervision Card */}
                <div className="rounded-xl border border-[#2A3D4E] bg-[#1A2A37] p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#E5A952]">
                        <MapPin className="h-4 w-4" />
                        <span>机构注册与办公地址</span>
                      </span>
                      <p className="mt-3 text-[15px] leading-relaxed font-medium text-white">
                        {CHENXI_ORGANIZATION.registeredAddress}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="text-xs text-[#9BAAB8]">
                      <span>登记机关：</span>
                      <span className="font-medium text-[#DCE4EC]">
                        昆明市{CHENXI_ORGANIZATION.registrationAuthority}
                      </span>
                    </div>
                    <CopyFeedbackButton
                      value={CHENXI_ORGANIZATION.registeredAddress}
                      label="复制地址"
                      copiedLabel="地址已复制"
                      variant="dark"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Dignified Dark Footer with Restrained Internal Staff Entry */}
        <footer className="border-t border-white/10 bg-[#0B141C] text-[#90A0B0]">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-9 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="flex items-start gap-3">
              <ChenxiEmblem size={30} variant="light" />
              <div>
                <p className="font-editorial text-sm font-semibold text-[#F5F3EE]">
                  {CHENXI_ORGANIZATION.fullName}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#7D8E9E] tabular-nums">
                  统一社会信用代码：{CHENXI_ORGANIZATION.creditCode} · 登记机关：
                  {CHENXI_ORGANIZATION.registrationAuthority}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              {WEBSITE_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#90A0B0] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
              <WorkspaceEntryLink className="inline-flex items-center gap-1 font-medium text-[#E5A952] transition-colors hover:text-[#F6D59B]">
                <span>工作人员工作台登录</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </WorkspaceEntryLink>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
