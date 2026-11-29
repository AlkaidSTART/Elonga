"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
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
  HERO_INDEX_FACTS,
  NAV_ITEMS,
  REGISTRY_ROWS,
  SERVICE_DOMAINS,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "@/lib/website-data";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface SealStampProps {
  topChar: string;
  bottomChar: string;
  tone?: "light" | "dark";
  className?: string;
}

function SealStamp({ topChar, bottomChar, tone = "light", className = "" }: SealStampProps) {
  const outerBorder = tone === "dark" ? "border-[#E08E68]/75" : "border-[#B85D3B]/80";
  const innerBorder = tone === "dark" ? "border-[#E08E68]/35" : "border-[#B85D3B]/35";
  const textColor = tone === "dark" ? "text-[#E08E68]" : "text-[#B85D3B]";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 border p-[2px] select-none ${outerBorder} ${className}`}
    >
      <span
        className={`flex flex-col items-center justify-center border px-1 py-0.5 font-editorial text-[10px] leading-[1.12] font-semibold tracking-normal ${innerBorder} ${textColor}`}
      >
        <span>{topChar}</span>
        <span>{bottomChar}</span>
      </span>
    </span>
  );
}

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

export function PublicWebsiteView() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>("");
  const [activeDomainId, setActiveDomainId] = useState(SERVICE_DOMAINS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(CONTACT_TOPICS[0].id);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 180) {
        setActiveNavId("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const selectedTopic =
    CONTACT_TOPICS.find((topic) => topic.id === selectedTopicId) ?? CONTACT_TOPICS[0];

  const formattedPhone = formatPhoneDisplay(CHENXI_ORG.phoneRaw);
  const telHref = buildTelHref(CHENXI_ORG.phoneRaw);
  const smsHref = buildSmsHref(CHENXI_ORG.phoneRaw, selectedTopic.smsDraft);
  const mapHref = buildAmapSearchHref(CHENXI_ORG.registeredAddress);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#F6F4EF] text-[#181816] selection:bg-[#1B4D3E]/15 selection:text-[#1B4D3E]">
        {/* Subtle Warm Cotton Paper Texture Overlay */}
        <div
          aria-hidden="true"
          className="editorial-paper-grain pointer-events-none fixed inset-0 z-30 opacity-85"
        />

        {/* Slim Editorial Masthead */}
        <header
          className={`sticky top-0 z-40 transition-colors duration-200 ${
            scrolled || mobileMenuOpen
              ? "border-b border-[#E2DDD3] bg-[#F6F4EF]/95 backdrop-blur-md"
              : "border-b border-[#181816]/12 bg-[#F6F4EF]/90 backdrop-blur-sm"
          }`}
        >
          <div className="mx-auto flex h-[60px] w-full max-w-[1240px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-12">
            <a href="#top" className="flex items-center gap-2.5">
              <ChenxiEmblem size={26} variant="dark" />
              <div className="flex items-center gap-2.5">
                <span className="font-editorial text-[16px] font-semibold tracking-tight text-[#181816]">
                  {CHENXI_ORG.shortName}
                </span>
                <span className="hidden h-3 w-px bg-[#D5CFC3] sm:inline-block" />
                <span className="hidden text-[11px] tracking-[0.06em] text-[#78716C] xl:inline">
                  {CHENXI_ORG.fullName}
                </span>
                <span className="hidden text-[11px] tracking-[0.08em] text-[#78716C] sm:inline xl:hidden">
                  {CHENXI_ORG.regionLabel}
                </span>
              </div>
            </a>

            <nav aria-label="主导航" className="hidden items-center gap-7 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex items-baseline gap-1.5 py-2 text-[13px] font-medium transition-colors ${
                      isActive ? "text-[#1B4D3E]" : "text-[#57534E] hover:text-[#181816]"
                    }`}
                  >
                    <span
                      className={`font-editorial text-[11px] transition-colors ${
                        isActive ? "text-[#B85D3B]" : "text-[#8C857B]"
                      }`}
                    >
                      {item.chapter}
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="curatorial-nav-indicator"
                        transition={{ type: "spring", stiffness: 500, damping: 38 }}
                        className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#1B4D3E]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href={telHref}
                className="hidden items-center gap-1.5 font-mono text-xs text-[#57534E] tabular-nums transition-colors hover:text-[#1B4D3E] lg:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-[#1B4D3E]" />
                <span>{formattedPhone}</span>
              </a>

              <WorkspaceEntryLink className="hidden rounded border border-[#D5CFC3] bg-[#FCFBF8] px-3 py-1.5 text-xs font-medium text-[#181816] transition-colors hover:border-[#1B4D3E] hover:text-[#1B4D3E] sm:inline-flex sm:items-center sm:gap-1">
                <span>工作台</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </WorkspaceEntryLink>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "关闭导航" : "打开导航"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#E2DDD3] bg-[#FCFBF8] text-[#181816] transition-colors hover:border-[#1B4D3E] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: progressScaleX }}
            className="h-[1.5px] origin-left bg-[#1B4D3E]/85"
          />

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                aria-label="移动端导航"
                className="overflow-hidden border-t border-[#E2DDD3] bg-[#FCFBF8] md:hidden"
              >
                <div className="mx-auto flex max-w-[1240px] flex-col divide-y divide-[#E2DDD3] px-6 py-1.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-editorial text-xs text-[#B85D3B]">
                          {item.chapter}
                        </span>
                        <span className="font-editorial text-base font-medium text-[#181816]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#8C857B]" />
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
                    <WorkspaceEntryLink className="inline-flex items-center gap-1 font-medium text-[#1B4D3E]">
                      <span>进入工作台</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </WorkspaceEntryLink>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="relative z-10 flex-1">
          {/* ACT I · Compact Pure-Text Monograph Cover & Prologue */}
          <section className="bg-[#F6F4EF]">
            <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-9 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:gap-0 lg:px-12 lg:py-20">
              {/* Left Vertical Chinese Colophon Spine */}
              <aside className="hidden flex-col items-center justify-between border-r border-[#E2DDD3] py-1 pr-6 lg:col-span-1 lg:flex">
                <p className="writing-vertical-rl text-[11px] tracking-[0.26em] text-[#8C857B]">
                  云南昆明官渡 · 公益纪实
                </p>
                <span className="my-4 w-px flex-1 bg-[#E2DDD3]" />
                <SealStamp topChar="晨" bottomChar="希" />
              </aside>

              {/* Main Editorial Headline & Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between lg:col-span-6 lg:px-9 xl:px-11"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B85D3B]" />
                    <span className="tracking-[0.14em] text-[#78716C]">
                      {CHENXI_ORG.regionLabel}
                    </span>
                    <span className="text-[#CFC8BA]">·</span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#8C857B] tabular-nums">
                      EST. {CHENXI_ORG.establishedShort}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <h1 className="font-editorial text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#181816] sm:text-[52px] lg:text-[56px]">
                      {CHENXI_ORG.heroHeadlineTop}
                      <br />
                      <span className="text-[#1B4D3E]">{CHENXI_ORG.heroHeadlineBottom}</span>
                    </h1>
                    <SealStamp topChar="晨" bottomChar="希" className="mt-1.5 lg:hidden" />
                  </div>

                  <p className="mt-5 max-w-[460px] text-[14.5px] leading-[1.9] text-[#57534E]">
                    {CHENXI_ORG.heroLead}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#story"
                    className="group inline-flex items-center gap-2 rounded bg-[#1B4D3E] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FCFBF8] transition-colors hover:bg-[#143A2F]"
                  >
                    <span>翻阅行动纪实</span>
                    <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded border border-[#D5CFC3] bg-[#FCFBF8] px-5 py-2.5 text-xs font-medium tracking-wide text-[#181816] transition-colors hover:border-[#1B4D3E] hover:text-[#1B4D3E]"
                  >
                    <span>联系晨希</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>

              {/* Right Pure-Text Prologue & Archival Fact Index */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between gap-7 border-t border-[#E2DDD3] pt-7 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-9"
              >
                <div>
                  <p className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-[#B85D3B]">
                    <span className="h-px w-4 bg-[#B85D3B]" />
                    <span>卷首 · PROLOGUE</span>
                  </p>
                  <p className="mt-4 font-editorial text-[19px] leading-[1.82] font-medium text-[#181816] sm:text-[21px]">
                    <span className="mr-0.5 text-[#B85D3B]">「</span>
                    {CHENXI_ORG.prologueQuoteLead}
                    <span className="text-[#1B4D3E] underline decoration-[#B85D3B]/45 decoration-1 underline-offset-[7px]">
                      {CHENXI_ORG.prologueQuoteHighlight}
                    </span>
                    {CHENXI_ORG.prologueQuoteTail}
                    <span className="ml-0.5 text-[#B85D3B]">」</span>
                  </p>
                </div>

                <dl className="grid grid-cols-3 gap-4 border-t border-[#E2DDD3] pt-5">
                  {HERO_INDEX_FACTS.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[11px] tracking-[0.06em] text-[#8C857B]">{fact.label}</dt>
                      <dd
                        className={`mt-1 text-[13px] font-medium text-[#181816] ${
                          fact.monospace ? "font-mono tabular-nums" : ""
                        }`}
                      >
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </div>
          </section>

          {/* ACT II · 壹 · Compact Field Chronicle & Leader Plaque (#story) */}
          <section
            id="story"
            className="scroll-mt-14 border-y border-[#E2DDD3] bg-[#FCFBF8] py-14 lg:py-18"
          >
            <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
              <div className="flex flex-col justify-between gap-4 border-b border-[#181816]/15 pb-6 lg:flex-row lg:items-end">
                <div className="flex items-end gap-4">
                  <span
                    aria-hidden="true"
                    className="hidden font-editorial text-[46px] leading-[0.85] font-semibold text-[#E2DDD3] select-none sm:inline-block"
                  >
                    壹
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#B85D3B]">
                      <span className="h-px w-4 bg-[#B85D3B]" />
                      <span>壹 · 行动纪实</span>
                    </p>
                    <h2 className="mt-1.5 font-editorial text-2xl leading-snug font-semibold tracking-tight text-[#181816] sm:text-[32px]">
                      {ELDERLY_CANTEEN_STORY.title}
                    </h2>
                  </div>
                </div>

                <div className="max-w-md lg:text-right">
                  <p className="font-editorial text-sm leading-relaxed text-[#1B4D3E]">
                    {ELDERLY_CANTEEN_STORY.lead}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#8C857B] tabular-nums">
                    信息来源：{ELDERLY_CANTEEN_STORY.sourceName} ·{" "}
                    {ELDERLY_CANTEEN_STORY.publishedDate}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left: Two Narrative Chapters */}
                <div className="divide-y divide-[#E2DDD3] lg:col-span-7">
                  {ELDERLY_CANTEEN_STORY.chapters.map((chapter, idx) => (
                    <motion.article
                      key={chapter.index}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                      className={idx === 0 ? "pb-7" : "pt-7"}
                    >
                      <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#B85D3B] tabular-nums">
                        {chapter.code}
                      </p>
                      <h3 className="mt-2 font-editorial text-xl leading-snug font-semibold text-[#181816]">
                        {chapter.heading}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.9] text-[#57534E]">
                        {chapter.body}
                      </p>
                    </motion.article>
                  ))}
                </div>

                {/* Right: Beneficiary Canteen Ledger + Embedded Deep-Pine Quote Plaque */}
                <div className="flex flex-col justify-between gap-7 lg:col-span-5 lg:border-l lg:border-[#E2DDD3] lg:pl-10">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-medium tracking-[0.14em] text-[#78716C]">
                        受助社区站点
                      </p>
                      <span className="font-mono text-[11px] text-[#8C857B] tabular-nums">
                        {ELDERLY_CANTEEN_STORY.dateLabel} · 02 处
                      </span>
                    </div>

                    <div className="mt-3.5 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
                      {ELDERLY_CANTEEN_STORY.beneficiaries.map((site, idx) => (
                        <div key={site.id} className="py-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-[11px] font-medium text-[#B85D3B] tabular-nums">
                                0{idx + 1}
                              </span>
                              <h4 className="font-editorial text-[16px] font-semibold text-[#181816]">
                                {site.name}
                              </h4>
                            </div>
                            <span className="shrink-0 rounded bg-[#E9F0ED] px-1.5 py-0.5 text-[10px] font-medium text-[#1B4D3E]">
                              {site.location}
                            </span>
                          </div>
                          <p className="mt-1.5 pl-6 text-xs leading-[1.75] text-[#57534E]">
                            {site.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Embedded Deep-Pine Leader Statement Plaque */}
                  <blockquote className="studio-grid-dark relative overflow-hidden bg-[#162A24] p-6 text-[#FCFBF8]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(184,93,59,0.2),transparent_60%)]"
                    />
                    <div className="relative z-10">
                      <p className="text-[10px] font-medium tracking-[0.2em] text-[#E08E68]">
                        理事长寄语
                      </p>
                      <p className="mt-3 font-editorial text-[20px] leading-[1.55] font-medium text-[#FCFBF8]">
                        <span className="mr-0.5 text-[#E08E68]">「</span>
                        {ELDERLY_CANTEEN_STORY.leaderStatement.quote}
                        <span className="ml-0.5 text-[#E08E68]">」</span>
                      </p>
                      <footer className="mt-4 flex items-center gap-2.5 text-[11px] text-[#CFC8BA]">
                        <SealStamp topChar="志" bottomChar="国" tone="dark" />
                        <span className="font-medium text-[#FCFBF8]">
                          {ELDERLY_CANTEEN_STORY.leaderStatement.speaker}
                        </span>
                        <span className="text-[#FCFBF8]/25">·</span>
                        <span>{ELDERLY_CANTEEN_STORY.leaderStatement.role}</span>
                      </footer>
                    </div>
                  </blockquote>
                </div>
              </div>
            </div>
          </section>

          {/* ACT III · 贰 · Pure-Text 4-Column Service Matrix (#mission) */}
          <section id="mission" className="scroll-mt-14 bg-[#F6F4EF] py-14 lg:py-18">
            <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
              <div className="flex flex-col justify-between gap-4 border-b border-[#181816]/15 pb-6 sm:flex-row sm:items-end">
                <div className="flex items-end gap-4">
                  <span
                    aria-hidden="true"
                    className="hidden font-editorial text-[46px] leading-[0.85] font-semibold text-[#E2DDD3] select-none sm:inline-block"
                  >
                    贰
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#B85D3B]">
                      <span className="h-px w-4 bg-[#B85D3B]" />
                      <span>贰 · 服务领域</span>
                    </p>
                    <h2 className="mt-1.5 font-editorial text-2xl leading-snug font-semibold tracking-tight text-[#181816] sm:text-[32px]">
                      从一餐热饭出发，扎根四大公益服务
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#78716C]">依法登记业务范围 · 扶老为当前深耕重点</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-px border border-[#E2DDD3] bg-[#E2DDD3] sm:grid-cols-2 lg:grid-cols-4">
                {SERVICE_DOMAINS.map((domain) => {
                  const isActive = domain.id === activeDomainId;
                  return (
                    <div
                      key={domain.id}
                      onMouseEnter={() => setActiveDomainId(domain.id)}
                      onClick={() => setActiveDomainId(domain.id)}
                      className={`relative flex cursor-default flex-col justify-between p-6 transition-colors ${
                        isActive ? "bg-[#FCFBF8]" : "bg-[#FAF8F3] hover:bg-[#FCFBF8]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="service-domain-top-rule"
                          transition={{ type: "spring", stiffness: 500, damping: 38 }}
                          className="absolute inset-x-0 top-0 h-[2.5px] bg-[#1B4D3E]"
                        />
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-xs tabular-nums transition-colors ${
                              isActive ? "font-semibold text-[#B85D3B]" : "text-[#8C857B]"
                            }`}
                          >
                            {domain.index}
                          </span>
                          {domain.isPrimaryFocus && (
                            <span className="rounded bg-[#FBF3EC] px-2 py-0.5 text-[10px] font-medium text-[#9A4A22]">
                              当前深耕
                            </span>
                          )}
                        </div>

                        <h3
                          className={`mt-4 font-editorial text-[26px] leading-none font-semibold tracking-tight transition-colors ${
                            isActive ? "text-[#1B4D3E]" : "text-[#181816]"
                          }`}
                        >
                          {domain.title}
                        </h3>
                        <p className="mt-2 text-[11px] text-[#8C857B]">{domain.subtitle}</p>
                        <p className="mt-4 text-[13.5px] leading-[1.85] text-[#57534E]">
                          {domain.description}
                        </p>
                      </div>

                      <p className="mt-5 border-t border-[#E2DDD3] pt-3.5 font-editorial text-xs leading-relaxed text-[#1B4D3E]/90">
                        {domain.motto}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ACT IV · 叁 · Compact Institutional Registry Ledger (#about) */}
          <section
            id="about"
            className="scroll-mt-14 border-y border-[#E2DDD3] bg-[#FCFBF8] py-14 lg:py-18"
          >
            <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:px-12">
              <div className="flex flex-col justify-between gap-7 lg:col-span-4">
                <div>
                  <div className="flex items-end gap-4">
                    <span
                      aria-hidden="true"
                      className="hidden font-editorial text-[46px] leading-[0.85] font-semibold text-[#E2DDD3] select-none sm:inline-block"
                    >
                      叁
                    </span>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#B85D3B]">
                        <span className="h-px w-4 bg-[#B85D3B]" />
                        <span>叁 · 机构档案</span>
                      </p>
                      <h2 className="mt-1.5 font-editorial text-2xl leading-snug font-semibold tracking-tight text-[#181816] sm:text-[32px]">
                        公开、清晰，经得起核验
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.85] text-[#57534E]">
                    {CHENXI_ORG.fullName}成立于{" "}
                    <span className="font-mono text-[#181816] tabular-nums">
                      {CHENXI_ORG.establishedDate}
                    </span>
                    ，由{CHENXI_ORG.registrationAuthority}依法核准登记。
                  </p>
                </div>

                {/* Archival Double-Hairline Status Folio */}
                <div className="border border-[#D5CFC3] bg-[#F6F4EF] p-1.5">
                  <div className="border border-[#E2DDD3] bg-[#FCFBF8] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded bg-[#E9F0ED] px-2 py-0.5 text-[11px] font-medium text-[#1B4D3E]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1B4D3E]" />
                          登记状态：{CHENXI_ORG.statusLabel}
                        </span>
                        <p className="mt-2.5 font-editorial text-sm font-semibold text-[#181816]">
                          {CHENXI_ORG.registrationAuthority}
                        </p>
                      </div>
                      <SealStamp topChar="公" bottomChar="开" />
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#E2DDD3] pt-3 text-xs text-[#78716C]">
                      <span>营业期限至</span>
                      <span className="font-mono text-[11px] text-[#181816] tabular-nums">
                        {CHENXI_ORG.validUntil}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <dl className="divide-y divide-[#E2DDD3] border-y border-[#181816]/15">
                  {REGISTRY_ROWS.map((row, idx) => (
                    <div
                      key={row.key}
                      className="grid grid-cols-1 gap-1 px-2 py-3.5 transition-colors hover:bg-[#F6F4EF]/80 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <dt className="flex items-baseline gap-2.5 text-xs font-medium text-[#78716C] sm:col-span-4">
                        <span className="font-mono text-[10px] text-[#8C857B] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{row.label}</span>
                      </dt>
                      <dd className="flex flex-wrap items-center justify-between gap-3 pl-6 sm:col-span-8 sm:pl-0">
                        <span
                          className={`text-[14px] leading-relaxed text-[#181816] ${
                            row.monospace ? "font-mono tabular-nums" : "font-medium"
                          }`}
                        >
                          {row.value}
                        </span>
                        {row.copyable && (
                          <InlineCopyButton
                            value={row.value}
                            label="复制"
                            copiedLabel="已复制"
                            tone="light"
                          />
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* ACT V · 肆 · Compact Deep-Pine Contact Pavilion (#contact) */}
          <section
            id="contact"
            className="studio-grid-dark relative scroll-mt-14 overflow-hidden bg-[#162A24] py-14 text-[#FCFBF8] lg:py-18"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(184,93,59,0.14),transparent_55%)]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3]/15 pb-7 lg:flex-row lg:items-end">
                <div>
                  <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#E08E68]">
                    <span className="h-px w-4 bg-[#E08E68]" />
                    <span>肆 · 联系我们</span>
                  </p>
                  <h2 className="mt-2 font-editorial text-2xl leading-snug font-semibold tracking-tight text-[#FCFBF8] sm:text-[34px]">
                    如果您愿意同行、捐赠或合作，欢迎直接与我们联系。
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#CFC8BA]">
                  {CHENXI_ORG.regionLabel} · 公益对接专线
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left: Phone + Interactive Topic Draft */}
                <div className="lg:col-span-7 lg:border-r lg:border-[#E2DDD3]/15 lg:pr-10">
                  <a
                    href={telHref}
                    className="inline-block font-mono text-[30px] font-medium tracking-tight text-[#FCFBF8] tabular-nums transition-colors hover:text-[#E08E68] sm:text-[40px]"
                  >
                    {formattedPhone}
                  </a>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_TOPICS.map((topic) => {
                        const active = topic.id === selectedTopic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => setSelectedTopicId(topic.id)}
                            className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#E08E68] bg-[#B85D3B]/25 text-[#FCE8DC]"
                                : "border-[#E2DDD3]/20 bg-white/[0.03] text-[#CFC8BA] hover:border-[#E2DDD3]/45 hover:text-[#FCFBF8]"
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3.5 border-l-2 border-[#B85D3B] bg-white/[0.04] px-3 py-2">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={selectedTopic.id}
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                          className="text-xs leading-relaxed text-[#E2DDD3]/90"
                        >
                          短信草稿：“{selectedTopic.smsDraft}”
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 rounded bg-[#B85D3B] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FCFBF8] transition-colors hover:bg-[#9A4A22]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>直接拨打电话</span>
                    </a>

                    <a
                      href={smsHref}
                      className="inline-flex items-center gap-2 rounded border border-[#E2DDD3]/30 bg-white/[0.04] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FCFBF8] transition-colors hover:border-[#FCFBF8] hover:bg-white/10"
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

                {/* Right: Address + Studio Entry */}
                <div className="flex flex-col justify-between gap-7 lg:col-span-5">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-[#A8A29E]">办公与注册地址</p>
                    <p className="mt-2.5 font-editorial text-lg leading-relaxed font-medium text-[#FCFBF8]">
                      {CHENXI_ORG.registeredAddress}
                    </p>
                    <div className="mt-3.5 flex flex-wrap items-center gap-5 text-xs">
                      <a
                        href={mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#E08E68] transition-colors hover:text-[#FCE8DC]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>在高德地图中查看</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <InlineCopyButton
                        value={CHENXI_ORG.registeredAddress}
                        label="复制地址"
                        copiedLabel="地址已复制"
                        tone="dark"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border border-[#E2DDD3]/15 bg-white/[0.03] px-4 py-3">
                    <div>
                      <p className="text-xs font-medium text-[#FCFBF8]">机构内部成员入口</p>
                      <p className="mt-0.5 text-[11px] text-[#A8A29E]">
                        {CHENXI_ORG.registrationAuthority}登记 · 理事长{" "}
                        {CHENXI_ORG.legalRepresentative}
                      </p>
                    </div>
                    <WorkspaceEntryLink className="inline-flex shrink-0 items-center gap-1 rounded border border-[#E2DDD3]/25 px-3 py-1.5 text-xs font-medium text-[#E08E68] transition-colors hover:border-[#E08E68] hover:text-[#FCFBF8]">
                      <span>工作台</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </WorkspaceEntryLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Minimalist Archival Colophon Footer */}
        <footer className="relative z-10 border-t border-[#E2DDD3]/10 bg-[#101F1A] text-[#A8A29E]">
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex items-center gap-2.5">
              <ChenxiEmblem size={22} variant="light" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-editorial text-sm font-medium text-[#FCFBF8]">
                  {CHENXI_ORG.fullName}
                </span>
                <span className="font-mono text-[11px] text-[#8C857B] tabular-nums">
                  {CHENXI_ORG.creditCode}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#A8A29E] transition-colors hover:text-[#FCFBF8]"
                >
                  {item.chapter} · {item.label}
                </a>
              ))}
              <span className="hidden h-3 w-px bg-[#E2DDD3]/15 sm:inline-block" />
              <WorkspaceEntryLink className="inline-flex items-center gap-1 font-medium text-[#E08E68] transition-colors hover:text-[#FCE8DC]">
                <span>内部工作台</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </WorkspaceEntryLink>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
