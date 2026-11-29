"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  X,
} from "lucide-react";
import { ChenxiEmblem } from "@/components/website/ChenxiEmblem";
import { WorkspaceEntryLink } from "@/components/website/WorkspaceEntryLink";
import {
  CHENXI_ORG,
  CONTACT_TOPICS,
  ELDERLY_CANTEEN_STORY,
  HERO_METRICS,
  NAV_ITEMS,
  REGISTRY_ROWS,
  SERVICE_DOMAINS,
  type ServiceDomain,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "@/lib/website-data";

const EASE_APPLE = [0.22, 1, 0.36, 1] as const;

interface InlineCopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  tone?: "light" | "dark";
  className?: string;
}

function InlineCopyButton({
  value,
  label = "复制",
  copiedLabel = "已复制",
  tone = "light",
  className = "",
}: InlineCopyButtonProps) {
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
    let ok = false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.append(textarea);
        textarea.select();
        ok = document.execCommand("copy");
        textarea.remove();
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  const toneClass =
    tone === "dark"
      ? copied
        ? "text-[#E08E68]"
        : "text-[#CFC8BA] hover:text-[#FCFBF8]"
      : copied
        ? "text-[#1B4D3E]"
        : "text-[#8C857B] hover:text-[#1B4D3E]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex cursor-pointer items-center gap-1 text-xs font-medium transition-colors ${toneClass} ${className}`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

/**
 * Precision minimalist geometric graphic for each charity domain,
 * echoing Apple's clean architectural vector diagrams in Warm Editorial tones.
 */
function DomainGeometryGraphic({ domainId }: { domainId: ServiceDomain["id"] }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-28 w-44 shrink-0 select-none"
    >
      {/* Subtle architectural concentric guides */}
      <circle cx="90" cy="62" r="48" stroke="#E2DDD3" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="90" cy="62" r="34" stroke="#E2DDD3" strokeWidth="1" />

      {domainId === "fulao" && (
        <>
          {/* Morning sun rising above a warm community bowl */}
          <path
            d="M66 64C66 50.7452 76.7452 40 90 40C103.255 40 114 50.7452 114 64H66Z"
            fill="#B85D3B"
            fillOpacity="0.16"
            stroke="#B85D3B"
            strokeWidth="1.6"
          />
          <path d="M52 70H128" stroke="#1B4D3E" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M60 76C66.5 89.5 77.2 96 90 96C102.8 96 113.5 89.5 120 76"
            stroke="#1B4D3E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M90 22V31M62 33L68 39M118 33L112 39"
            stroke="#B85D3B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}

      {domainId === "jiekun" && (
        <>
          {/* Interlocking warm shelter & neighbor support rings */}
          <circle
            cx="76"
            cy="62"
            r="24"
            fill="#1B4D3E"
            fillOpacity="0.08"
            stroke="#1B4D3E"
            strokeWidth="1.8"
          />
          <circle
            cx="104"
            cy="62"
            r="24"
            fill="#B85D3B"
            fillOpacity="0.12"
            stroke="#B85D3B"
            strokeWidth="1.8"
          />
          <path d="M90 42V82" stroke="#181816" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="90" cy="62" r="4" fill="#1B4D3E" />
        </>
      )}

      {domainId === "jiugu" && (
        <>
          {/* Protective canopy & rising sprout */}
          <path
            d="M52 76C58 46 72 32 90 32C108 32 122 46 128 76"
            stroke="#1B4D3E"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M90 94V52" stroke="#1B4D3E" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M90 66C90 54 100 46 112 46C112 58 102 66 90 66Z"
            fill="#1B4D3E"
            fillOpacity="0.14"
            stroke="#1B4D3E"
            strokeWidth="1.6"
          />
          <path
            d="M90 74C90 64 81 56 70 56C70 67 79 74 90 74Z"
            fill="#B85D3B"
            fillOpacity="0.18"
            stroke="#B85D3B"
            strokeWidth="1.6"
          />
        </>
      )}

      {domainId === "zhucan" && (
        <>
          {/* Barrier-free parallel rising path & inclusive bridge */}
          <path
            d="M46 84C68 84 74 44 134 44"
            stroke="#1B4D3E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M46 94C74 94 82 54 134 54"
            stroke="#B85D3B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="62" cy="81" r="4" fill="#1B4D3E" />
          <circle cx="118" cy="46" r="4.5" fill="#B85D3B" />
        </>
      )}
    </svg>
  );
}

export function PublicWebsiteView() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>("");
  const [activeDomainId, setActiveDomainId] = useState<ServiceDomain["id"]>(SERVICE_DOMAINS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(CONTACT_TOPICS[0].id);

  const prefersReducedMotion = useReducedMotion();
  const prologueRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: prologueProgress } = useScroll({
    target: prologueRef,
    offset: ["start 92%", "center 58%"],
  });
  const prologueOpacity = useTransform(
    prologueProgress,
    [0, 1],
    [prefersReducedMotion ? 1 : 0.42, 1],
  );
  const prologueY = useTransform(prologueProgress, [0, 1], [prefersReducedMotion ? 0 : 12, 0]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNavId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeDomain =
    SERVICE_DOMAINS.find((domain) => domain.id === activeDomainId) ?? SERVICE_DOMAINS[0];
  const selectedTopic =
    CONTACT_TOPICS.find((topic) => topic.id === selectedTopicId) ?? CONTACT_TOPICS[0];

  const formattedPhone = formatPhoneDisplay(CHENXI_ORG.phoneRaw);
  const telHref = buildTelHref(CHENXI_ORG.phoneRaw);
  const smsHref = buildSmsHref(CHENXI_ORG.phoneRaw, selectedTopic.smsDraft);
  const mapHref = buildAmapSearchHref(CHENXI_ORG.registeredAddress);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#181816] selection:bg-[#1B4D3E]/15 selection:text-[#1B4D3E]">
        {/* Apple-Style Translucent Frosted Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-[#181816]/8 bg-[#F6F4EF]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-12 w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
            <a href="#top" className="flex items-center gap-2">
              <ChenxiEmblem size={22} variant="dark" />
              <span className="text-[14px] font-semibold tracking-tight text-[#181816]">
                {CHENXI_ORG.shortName}
              </span>
            </a>

            <nav aria-label="主导航" className="hidden items-center gap-8 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`text-[12.5px] font-medium transition-colors ${
                      isActive ? "text-[#1B4D3E]" : "text-[#57534E] hover:text-[#181816]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={telHref}
                className="hidden font-mono text-[11.5px] text-[#78716C] tabular-nums transition-colors hover:text-[#1B4D3E] lg:inline"
              >
                {formattedPhone}
              </a>

              <WorkspaceEntryLink className="hidden rounded-full bg-[#1B4D3E] px-3.5 py-1 text-[11.5px] font-medium text-[#FCFBF8] transition-colors hover:bg-[#143A2F] sm:inline-flex sm:items-center sm:gap-1">
                <span>工作台</span>
                <ArrowUpRight className="h-3 w-3" />
              </WorkspaceEntryLink>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "关闭导航" : "打开导航"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#181816] transition-colors hover:bg-[#EFECE4] md:hidden"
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
                transition={{ duration: 0.2, ease: EASE_APPLE }}
                aria-label="移动端导航"
                className="overflow-hidden border-t border-[#E2DDD3] bg-[#FCFBF8]/95 backdrop-blur-xl md:hidden"
              >
                <div className="mx-auto flex max-w-[1120px] flex-col divide-y divide-[#E2DDD3]/70 px-6 py-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#181816]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-[#8C857B]" />
                    </a>
                  ))}
                  <div className="flex items-center justify-between py-3.5 text-xs">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-1.5 font-mono font-medium text-[#181816] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#1B4D3E]" />
                      <span>{formattedPhone}</span>
                    </a>
                    <WorkspaceEntryLink className="inline-flex items-center gap-1 rounded-full bg-[#1B4D3E] px-3 py-1 font-medium text-[#FCFBF8]">
                      <span>进入工作台</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </WorkspaceEntryLink>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="flex-1">
          {/* ACT I · Apple Keynote Hero & Scroll-Illuminated Philosophy */}
          <section className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-18">
            {/* Subtle Ambient Warm Studio Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_62%_55%_at_50%_0%,rgba(27,77,62,0.08),transparent_70%),radial-gradient(ellipse_40%_40%_at_72%_18%,rgba(184,93,59,0.08),transparent_65%)]"
            />

            <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_APPLE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#E2DDD3] bg-[#FCFBF8]/90 px-3.5 py-1 text-xs font-medium text-[#57534E]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#B85D3B]" />
                <span>{CHENXI_ORG.fullName}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: EASE_APPLE }}
                className="mt-6 text-[44px] leading-[1.08] font-semibold tracking-[-0.04em] text-[#181816] sm:text-[64px] lg:text-[76px]"
              >
                {CHENXI_ORG.heroHeadlineTop}
                <br />
                <span className="bg-gradient-to-r from-[#1B4D3E] via-[#266450] to-[#B85D3B] bg-clip-text text-transparent">
                  {CHENXI_ORG.heroHeadlineBottom}。
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE_APPLE }}
                className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.65] font-normal text-[#57534E] sm:text-[19px]"
              >
                {CHENXI_ORG.heroLead}
              </motion.p>

              {/* Apple Signature Twin Capsule + Chevron CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE_APPLE }}
                className="mt-8 flex flex-wrap items-center justify-center gap-5"
              >
                <a
                  href="#story"
                  className="inline-flex items-center rounded-full bg-[#1B4D3E] px-6 py-2.5 text-[13.5px] font-medium text-[#FCFBF8] transition-colors hover:bg-[#143A2F]"
                >
                  了解行动纪实
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-0.5 text-[14px] font-medium text-[#1B4D3E] underline-offset-4 transition-colors hover:text-[#143A2F] hover:underline"
                >
                  <span>联系中心</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </motion.div>

              {/* Precision 3-Metric Keynote Ribbon */}
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26, ease: EASE_APPLE }}
                className="mx-auto mt-11 grid max-w-[860px] grid-cols-1 divide-y divide-[#E2DDD3] rounded-[26px] border border-[#E2DDD3] bg-[#FCFBF8]/90 text-left backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:text-center"
              >
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="px-6 py-5 sm:py-6">
                    <dt className="text-[11px] font-medium tracking-[0.04em] text-[#8C857B]">
                      {metric.label}
                    </dt>
                    <dd
                      className={`mt-1.5 text-[24px] leading-tight font-semibold tracking-[-0.03em] text-[#181816] sm:text-[26px] ${
                        metric.monospace ? "font-mono tabular-nums" : ""
                      }`}
                    >
                      {metric.value}
                    </dd>
                    <p className="mt-1 text-xs text-[#78716C]">{metric.detail}</p>
                  </div>
                ))}
              </motion.dl>

              {/* Scroll-Illuminated Apple Keynote Statement */}
              <motion.div
                ref={prologueRef}
                style={{ opacity: prologueOpacity, y: prologueY }}
                className="mx-auto mt-12 max-w-[780px] sm:mt-16"
              >
                <p className="font-editorial text-[21px] leading-[1.6] font-medium tracking-[-0.01em] text-[#78716C] sm:text-[27px] lg:text-[30px]">
                  {CHENXI_ORG.prologueQuoteLead}
                  <span className="font-semibold text-[#181816]">
                    {CHENXI_ORG.prologueQuoteHighlight}
                  </span>
                  <span className="text-[#1B4D3E]">{CHENXI_ORG.prologueQuoteTail}</span>
                </p>
              </motion.div>
            </div>
          </section>

          {/* ACT II · Apple Asymmetric Bento Showcase (#story) */}
          <section id="story" className="scroll-mt-12 py-10 lg:py-14">
            <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#B85D3B]">
                    {ELDERLY_CANTEEN_STORY.dateLabel} · 行动纪实
                  </p>
                  <h2 className="mt-1.5 text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-[#181816] sm:text-[42px]">
                    助力老年幸福食堂。
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#78716C] sm:text-right">
                  {ELDERLY_CANTEEN_STORY.lead}
                </p>
              </div>

              {/* 4-Tile Precision Bento Grid */}
              <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
                {/* Tile 1: Chapter 01 — Material Delivery */}
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_APPLE }}
                  className="flex flex-col justify-between rounded-[28px] border border-[#E2DDD3] bg-[#FCFBF8] p-7 sm:p-9 lg:col-span-7"
                >
                  <div>
                    <span className="font-mono text-xs font-medium text-[#B85D3B] tabular-nums">
                      {ELDERLY_CANTEEN_STORY.chapters[0].code}
                    </span>
                    <h3 className="mt-3 text-2xl leading-[1.25] font-semibold tracking-[-0.025em] text-[#181816] sm:text-[28px]">
                      {ELDERLY_CANTEEN_STORY.chapters[0].heading}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.8] text-[#57534E]">
                      {ELDERLY_CANTEEN_STORY.chapters[0].body}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#E2DDD3]/80 pt-5 text-xs">
                    <span className="rounded-full bg-[#EFECE4] px-3 py-1 font-medium text-[#57534E]">
                      大米与食用油定向捐赠
                    </span>
                    <span className="rounded-full bg-[#EFECE4] px-3 py-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                      {ELDERLY_CANTEEN_STORY.sourceName} · {ELDERLY_CANTEEN_STORY.publishedDate}
                    </span>
                  </div>
                </motion.article>

                {/* Tile 2: Deep Pine Keynote Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: EASE_APPLE }}
                  className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#162A24] p-7 text-[#FCFBF8] sm:p-9 lg:col-span-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_90%_10%,rgba(184,93,59,0.22),transparent_60%)]"
                  />
                  {/* Minimalist Dawn Arc Watermark */}
                  <svg
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 -right-6 h-36 w-36 opacity-25"
                  >
                    <circle cx="60" cy="60" r="54" stroke="#E08E68" strokeWidth="1" />
                    <circle cx="60" cy="60" r="36" stroke="#E08E68" strokeWidth="1" />
                  </svg>

                  <div className="relative z-10">
                    <span className="text-xs font-medium tracking-[0.06em] text-[#E08E68]">
                      理事长寄语
                    </span>
                    <p className="mt-5 font-editorial text-[24px] leading-[1.45] font-medium tracking-[-0.01em] text-[#FCFBF8] sm:text-[28px]">
                      “{ELDERLY_CANTEEN_STORY.leaderStatement.quote}”
                    </p>
                  </div>

                  <footer className="relative z-10 mt-8 border-t border-white/12 pt-5">
                    <p className="text-sm font-medium text-[#FCFBF8]">
                      {ELDERLY_CANTEEN_STORY.leaderStatement.speaker}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A8A29E]">
                      {ELDERLY_CANTEEN_STORY.leaderStatement.role}
                    </p>
                  </footer>
                </motion.blockquote>

                {/* Tile 3: Chapter 02 — Soft Botanical Wash */}
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.04, ease: EASE_APPLE }}
                  className="flex flex-col justify-between rounded-[28px] border border-[#1B4D3E]/12 bg-[#E9F0ED] p-7 sm:p-9 lg:col-span-5"
                >
                  <div>
                    <span className="font-mono text-xs font-medium text-[#1B4D3E] tabular-nums">
                      {ELDERLY_CANTEEN_STORY.chapters[1].code}
                    </span>
                    <h3 className="mt-3 text-2xl leading-[1.25] font-semibold tracking-[-0.025em] text-[#181816] sm:text-[26px]">
                      {ELDERLY_CANTEEN_STORY.chapters[1].heading}
                    </h3>
                    <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#3E524A]">
                      {ELDERLY_CANTEEN_STORY.chapters[1].body}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["现场备餐", "协助分餐", "暖心送餐"].map((step) => (
                      <span
                        key={step}
                        className="rounded-full bg-[#FCFBF8]/85 px-3 py-1 text-xs font-medium text-[#1B4D3E]"
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </motion.article>

                {/* Tile 4: Two Community Canteen Sites */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: EASE_APPLE }}
                  className="flex flex-col justify-between rounded-[28px] border border-[#E2DDD3] bg-[#EFECE4] p-7 sm:p-9 lg:col-span-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-medium text-[#78716C]">受助社区站点</span>
                      <h3 className="mt-1.5 text-2xl leading-tight font-semibold tracking-[-0.025em] text-[#181816]">
                        双龙桥与佴家湾。
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#FCFBF8] px-3 py-1 font-mono text-[11px] font-medium text-[#1B4D3E] tabular-nums">
                      02 处幸福食堂
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {ELDERLY_CANTEEN_STORY.beneficiaries.map((site, idx) => (
                      <div
                        key={site.id}
                        className="rounded-[20px] border border-[#E2DDD3]/90 bg-[#FCFBF8] p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#B85D3B] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] text-[#8C857B]">{site.location}</span>
                        </div>
                        <h4 className="mt-3 text-[16px] font-semibold tracking-tight text-[#181816]">
                          {site.name}
                        </h4>
                        <p className="mt-2 text-xs leading-[1.75] text-[#57534E]">{site.detail}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ACT III · Apple Interactive Capsule-Tab Feature Showcase (#mission) */}
          <section id="mission" className="scroll-mt-12 py-12 lg:py-16">
            <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
              <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#B85D3B]">服务领域</p>
                  <h2 className="mt-1.5 text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-[#181816] sm:text-[42px]">
                    四大公益方向，各有落点。
                  </h2>
                </div>

                {/* Apple Floating Capsule Segmented Switcher */}
                <div
                  role="tablist"
                  aria-label="四大公益服务领域"
                  className="inline-flex items-center rounded-full border border-[#E2DDD3] bg-[#EFECE4] p-1"
                >
                  {SERVICE_DOMAINS.map((domain) => {
                    const isActive = domain.id === activeDomain.id;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveDomainId(domain.id)}
                        className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                          isActive ? "text-[#1B4D3E]" : "text-[#57534E] hover:text-[#181816]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="apple-domain-capsule"
                            transition={{ type: "spring", stiffness: 520, damping: 38 }}
                            className="absolute inset-0 rounded-full border border-[#E2DDD3]/70 bg-[#FCFBF8]"
                          />
                        )}
                        <span className="relative z-10">{domain.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Elevated Bento Spotlight Stage */}
              <div className="mt-6 rounded-[30px] border border-[#E2DDD3] bg-[#FCFBF8] p-7 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDomain.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.26, ease: EASE_APPLE }}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                            activeDomain.isPrimaryFocus
                              ? "bg-[#FBF3EC] text-[#9A4A22]"
                              : "bg-[#E9F0ED] text-[#1B4D3E]"
                          }`}
                        >
                          {activeDomain.isPrimaryFocus ? "当前深耕重点" : "法定服务领域"}
                        </span>
                        <span className="text-xs text-[#8C857B]">{activeDomain.subtitle}</span>
                      </div>

                      <h3 className="mt-4 text-4xl leading-none font-semibold tracking-[-0.035em] text-[#181816] sm:text-[48px]">
                        {activeDomain.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-[15.5px] leading-[1.85] text-[#57534E]">
                        {activeDomain.description}
                      </p>

                      <p className="mt-6 border-t border-[#E2DDD3] pt-4 font-editorial text-base text-[#1B4D3E]">
                        {activeDomain.motto}
                      </p>
                    </div>

                    {/* Precision Minimalist Geometric Graphic Card */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#E2DDD3]/90 bg-[#F6F4EF] p-7 lg:col-span-5">
                      <div className="flex w-full items-center justify-between text-xs">
                        <span className="font-mono font-semibold text-[#B85D3B] tabular-nums">
                          {activeDomain.index} / 04
                        </span>
                        <span className="text-[#8C857B]">{CHENXI_ORG.regionLabel}</span>
                      </div>

                      <div className="py-2">
                        <DomainGeometryGraphic domainId={activeDomain.id} />
                      </div>

                      <p className="text-center text-xs text-[#78716C]">{activeDomain.subtitle}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Compact 4-Domain Scannable Selector Strip */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SERVICE_DOMAINS.map((domain) => {
                  const isActive = domain.id === activeDomain.id;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setActiveDomainId(domain.id)}
                      className={`cursor-pointer rounded-[18px] border px-4 py-3 text-left transition-colors ${
                        isActive
                          ? "border-[#1B4D3E]/40 bg-[#E9F0ED]/70"
                          : "border-[#E2DDD3] bg-[#FCFBF8]/70 hover:bg-[#FCFBF8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#181816]">{domain.title}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isActive ? "text-[#1B4D3E]" : "text-[#8C857B]"
                          }`}
                        >
                          {domain.index}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#78716C]">
                        {domain.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ACT IV · Apple 3x3 Technical Specs Grid — Institutional Registry (#about) */}
          <section id="about" className="scroll-mt-12 py-12 lg:py-16">
            <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#B85D3B]">机构档案</p>
                  <h2 className="mt-1.5 text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-[#181816] sm:text-[40px]">
                    公开透明，经得起核验。
                  </h2>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#E9F0ED] px-4 py-1.5 text-xs font-medium text-[#1B4D3E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1B4D3E]" />
                  <span>
                    {CHENXI_ORG.registrationAuthorityShort}登记 · 状态{CHENXI_ORG.statusLabel}
                  </span>
                </span>
              </div>

              {/* Symmetrical 3x3 Apple Spec Matrix */}
              <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[26px] border border-[#E2DDD3] bg-[#E2DDD3] md:grid-cols-2 lg:grid-cols-3">
                {REGISTRY_ROWS.map((row) => (
                  <div key={row.key} className="flex flex-col justify-between bg-[#FCFBF8] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-xs font-medium text-[#8C857B]">{row.label}</dt>
                      {row.copyable && (
                        <InlineCopyButton
                          value={row.value}
                          label="复制"
                          copiedLabel="已复制"
                          tone="light"
                        />
                      )}
                    </div>
                    <dd
                      className={`mt-2.5 text-[15px] leading-snug text-[#181816] ${
                        row.monospace ? "font-mono font-medium tabular-nums" : "font-medium"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ACT V · Sculptural Rounded Deep-Pine Keynote Contact Card (#contact) */}
          <section id="contact" className="scroll-mt-12 pt-4 pb-14 lg:pb-20">
            <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
              <div className="relative overflow-hidden rounded-[32px] bg-[#162A24] p-8 text-[#FCFBF8] sm:p-11 lg:p-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_88%_12%,rgba(184,93,59,0.22),transparent_60%)]"
                />

                <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Left: Keynote Reach & Quick SMS Pill Composer */}
                  <div className="lg:col-span-7">
                    <p className="text-xs font-medium tracking-[0.06em] text-[#E08E68]">联系我们</p>
                    <h2 className="mt-2 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-[#FCFBF8] sm:text-[40px]">
                      期待与您同行。
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CFC8BA]">
                      公益合作、米油物资捐赠或志愿服务报名，欢迎直接与我们联络。
                    </p>

                    <a
                      href={telHref}
                      className="mt-6 inline-block font-mono text-[30px] font-semibold tracking-tight text-[#FCFBF8] tabular-nums transition-colors hover:text-[#E08E68] sm:text-[42px]"
                    >
                      {formattedPhone}
                    </a>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {CONTACT_TOPICS.map((topic) => {
                        const active = topic.id === selectedTopic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => setSelectedTopicId(topic.id)}
                            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#E08E68] bg-[#B85D3B]/30 text-[#FCE8DC]"
                                : "border-white/15 bg-white/[0.04] text-[#CFC8BA] hover:border-white/35 hover:text-[#FCFBF8]"
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={selectedTopic.id}
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.16, ease: EASE_APPLE }}
                          className="text-xs leading-relaxed text-[#E2DDD3]/90"
                        >
                          短信草稿：“{selectedTopic.smsDraft}”
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={telHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#B85D3B] px-5 py-2.5 text-xs font-semibold text-[#FCFBF8] transition-colors hover:bg-[#9A4A22]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>直接拨打电话</span>
                      </a>

                      <a
                        href={smsHref}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-5 py-2.5 text-xs font-medium text-[#FCFBF8] transition-colors hover:bg-white/15"
                      >
                        <MessageSquareText className="h-3.5 w-3.5" />
                        <span>发送短信咨询</span>
                      </a>

                      <InlineCopyButton
                        value={CHENXI_ORG.phoneRaw}
                        label="复制号码"
                        copiedLabel="号码已复制"
                        tone="dark"
                        className="px-2 py-2"
                      />
                    </div>
                  </div>

                  {/* Right: Address + Internal Studio Entry */}
                  <div className="flex flex-col justify-between gap-7 border-t border-white/12 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    <div>
                      <p className="text-xs text-[#A8A29E]">办公与注册地址</p>
                      <p className="mt-2.5 text-[17px] leading-relaxed font-medium text-[#FCFBF8]">
                        {CHENXI_ORG.registeredAddress}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs">
                        <a
                          href={mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#E08E68] transition-colors hover:text-[#FCE8DC]"
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          <span>在高德地图查看</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </a>
                        <InlineCopyButton
                          value={CHENXI_ORG.registeredAddress}
                          label="复制地址"
                          copiedLabel="地址已复制"
                          tone="dark"
                        />
                      </div>
                    </div>

                    <div className="rounded-[20px] border border-white/12 bg-white/[0.05] p-5">
                      <p className="text-xs font-medium text-[#FCFBF8]">机构内部工作台</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A29E]">
                        {CHENXI_ORG.registrationAuthority}登记 · 理事长{" "}
                        {CHENXI_ORG.legalRepresentative}
                      </p>
                      <WorkspaceEntryLink className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#FCFBF8] px-4 py-1.5 text-xs font-semibold text-[#162A24] transition-colors hover:bg-[#EFECE4]">
                        <span>进入工作台</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </WorkspaceEntryLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Apple-Style Quiet Light Minimal Footer */}
        <footer className="border-t border-[#E2DDD3] bg-[#F6F4EF] text-[#78716C]">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-3 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="font-medium text-[#181816]">{CHENXI_ORG.fullName}</span>
              <span className="font-mono text-[11px] text-[#8C857B] tabular-nums">
                {CHENXI_ORG.creditCode}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="transition-colors hover:text-[#181816]"
                >
                  {item.label}
                </a>
              ))}
              <WorkspaceEntryLink className="inline-flex items-center gap-0.5 font-medium text-[#1B4D3E] transition-colors hover:text-[#143A2F]">
                <span>内部工作台</span>
                <ArrowUpRight className="h-3 w-3" />
              </WorkspaceEntryLink>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
