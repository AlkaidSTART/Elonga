"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  COMMUNITY_MOMENTS,
  COMMUNITY_PHOTOS,
  ELDERLY_CANTEEN_STORY,
  HERO_METRICS,
  NAV_ITEMS,
  PROJECT_METRICS,
  PROJECT_SERVICES,
  REGISTRY_ROWS,
  REGISTRATION_CERTIFICATE,
  SERVICE_DOMAINS,
  WARM_SUNLIGHT_PROJECT,
  WEBSITE_HERO_MEDIA,
  type ServiceDomain,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "@/lib/website-data";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const COMMUNITY_PHOTO_LAYOUTS = [
  "col-span-2 lg:col-span-7",
  "col-span-1 lg:col-span-5",
  "col-span-1 lg:col-span-5",
  "col-span-2 lg:col-span-7",
  "col-span-1 lg:col-span-4",
  "col-span-1 lg:col-span-4",
  "col-span-2 lg:col-span-4",
  "col-span-2 lg:col-span-12",
] as const;

const COMMUNITY_PHOTO_ASPECTS = [
  "aspect-[16/11]",
  "aspect-square",
  "aspect-square",
  "aspect-[16/11]",
  "aspect-square",
  "aspect-square",
  "aspect-square",
  "aspect-[16/7]",
] as const;

interface InlineCopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

function InlineCopyButton({
  value,
  label = "复制",
  copiedLabel = "已复制",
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

  const toneClass = copied ? "text-[#B84C27]" : "text-[#8E7A67] hover:text-[#B84C27]";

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
 * Minimalist watercolor-ink geometric emblem for each statutory charity domain,
 * harmonized with sunlit persimmon terracotta (#C2542D), honey amber (#DF9B57),
 * and botanical olive-pine (#3E5640) drawn directly from the hero illustration.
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
      {/* Subtle warm watercolor compass rings */}
      <circle cx="90" cy="62" r="48" stroke="#DECBB0" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="90" cy="62" r="34" stroke="#E5D6BF" strokeWidth="1" />

      {domainId === "fulao" && (
        <>
          {/* Morning sun rising above a warm community rice bowl */}
          <path
            d="M66 64C66 50.7452 76.7452 40 90 40C103.255 40 114 50.7452 114 64H66Z"
            fill="#E5965C"
            fillOpacity="0.22"
            stroke="#C2542D"
            strokeWidth="1.6"
          />
          <path d="M52 70H128" stroke="#3E5640" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M60 76C66.5 89.5 77.2 96 90 96C102.8 96 113.5 89.5 120 76"
            stroke="#3E5640"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M90 22V31M62 33L68 39M118 33L112 39"
            stroke="#C2542D"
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
            fill="#3E5640"
            fillOpacity="0.1"
            stroke="#3E5640"
            strokeWidth="1.8"
          />
          <circle
            cx="104"
            cy="62"
            r="24"
            fill="#E5965C"
            fillOpacity="0.18"
            stroke="#C2542D"
            strokeWidth="1.8"
          />
          <path d="M90 42V82" stroke="#5C4A3B" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="90" cy="62" r="4" fill="#C2542D" />
        </>
      )}

      {domainId === "jiugu" && (
        <>
          {/* Protective warm sunlit canopy & rising botanical sprout */}
          <path
            d="M52 76C58 46 72 32 90 32C108 32 122 46 128 76"
            stroke="#DF9B57"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M90 94V52" stroke="#3E5640" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M90 66C90 54 100 46 112 46C112 58 102 66 90 66Z"
            fill="#3E5640"
            fillOpacity="0.16"
            stroke="#3E5640"
            strokeWidth="1.6"
          />
          <path
            d="M90 74C90 64 81 56 70 56C70 67 79 74 90 74Z"
            fill="#E5965C"
            fillOpacity="0.24"
            stroke="#C2542D"
            strokeWidth="1.6"
          />
        </>
      )}

      {domainId === "zhucan" && (
        <>
          {/* Barrier-free parallel rising path & inclusive warm bridge */}
          <path
            d="M46 84C68 84 74 44 134 44"
            stroke="#3E5640"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M46 94C74 94 82 54 134 54"
            stroke="#C2542D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="62" cy="81" r="4" fill="#3E5640" />
          <circle cx="118" cy="46" r="4.5" fill="#C2542D" />
        </>
      )}
    </svg>
  );
}

export function PublicWebsiteView() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>("");
  const [activeDomainId, setActiveDomainId] = useState<ServiceDomain["id"]>(SERVICE_DOMAINS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(CONTACT_TOPICS[0].id);

  const prefersReducedMotion = useReducedMotion();

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(
    heroScrollProgress,
    [0, 1],
    ["0%", prefersReducedMotion ? "0%" : "5%"],
  );

  const prologueRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: prologueProgress } = useScroll({
    target: prologueRef,
    offset: ["start 92%", "center 58%"],
  });
  const prologueOpacity = useTransform(
    prologueProgress,
    [0, 1],
    [prefersReducedMotion ? 1 : 0.55, 1],
  );
  const prologueY = useTransform(prologueProgress, [0, 1], [prefersReducedMotion ? 0 : 10, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#FBF6EC] text-[#2A2018] selection:bg-[#C2542D]/18 selection:text-[#9A3D1C]">
        {/* Persistent Sunlit Watercolor Paper & Ambient Warm Wash Atmosphere */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_12%_12%,rgba(252,233,201,0.52),transparent_68%),radial-gradient(ellipse_55%_48%_at_88%_64%,rgba(229,150,101,0.12),transparent_65%),radial-gradient(ellipse_60%_50%_at_30%_92%,rgba(235,214,178,0.28),transparent_65%)]" />
          <div className="editorial-paper-grain absolute inset-0 opacity-85" />
        </div>

        {/* Translucent Morning-Light Editorial Navigation Bar */}
        <header
          className={`sticky top-0 z-40 transition-all duration-300 ${
            isScrolled
              ? "border-b border-[#E5D7C3] bg-[#FBF6EC]/90 shadow-[0_8px_28px_-22px_rgba(74,50,30,0.22)] backdrop-blur-xl"
              : "border-b border-[#A68766]/14 bg-[#FBF6EC]/62 backdrop-blur-md"
          }`}
        >
          <div className="mx-auto flex h-14 w-full max-w-[1140px] items-center justify-between gap-4 px-5 sm:px-8">
            <a href="#top" className="flex items-center gap-2.5">
              <ChenxiEmblem size={24} variant="warm" />
              <span className="font-editorial text-[15px] font-semibold tracking-tight text-[#2A2018]">
                {CHENXI_ORG.shortName}
              </span>
              <span className="hidden h-3 w-px bg-[#D6C3A9] sm:inline-block" />
              <span className="hidden text-[11px] tracking-[0.06em] text-[#8A7562] sm:inline">
                {CHENXI_ORG.regionLabel}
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
                    className={`relative py-1 text-[13px] font-medium transition-colors ${
                      isActive ? "text-[#B84C27]" : "text-[#5C4B3E] hover:text-[#2A2018]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="warm-nav-indicator"
                        transition={{ type: "spring", stiffness: 480, damping: 36 }}
                        className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[#C2542D]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3.5">
              <a
                href={telHref}
                className="hidden font-mono text-[11.5px] text-[#7A6756] tabular-nums transition-colors hover:text-[#B84C27] lg:inline"
              >
                {formattedPhone}
              </a>

              <WorkspaceEntryLink className="hidden rounded-full bg-[#3E5640] px-3.5 py-1.5 text-[11.5px] font-medium text-[#FFFDF8] transition-colors hover:bg-[#2F4331] sm:inline-flex sm:items-center sm:gap-1">
                <span>工作台</span>
                <ArrowUpRight className="h-3 w-3" />
              </WorkspaceEntryLink>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "关闭导航" : "打开导航"}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#2A2018] transition-colors hover:bg-[#F2E6D4] md:hidden"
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
                className="overflow-hidden border-t border-[#E5D7C3] bg-[#FFFDF8]/95 backdrop-blur-xl md:hidden"
              >
                <div className="mx-auto flex max-w-[1140px] flex-col divide-y divide-[#E5D7C3]/75 px-6 py-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#2A2018]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-[#9A8572]" />
                    </a>
                  ))}
                  <div className="flex items-center justify-between py-3.5 text-xs">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-1.5 font-mono font-medium text-[#2A2018] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C2542D]" />
                      <span>{formattedPhone}</span>
                    </a>
                    <WorkspaceEntryLink className="inline-flex items-center gap-1 rounded-full bg-[#3E5640] px-3 py-1.5 font-medium text-[#FFFDF8]">
                      <span>进入工作台</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </WorkspaceEntryLink>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="relative z-10 flex-1">
          {/* ACT I · Full-Bleed Sunlit Canteen Illustration Hero */}
          <section className="relative">
            {/* Desktop / Tablet Full-Bleed Sunlit Canvas */}
            <div
              ref={heroRef}
              className="relative hidden overflow-hidden md:flex md:min-h-[600px] md:flex-col md:justify-center lg:h-[min(78svh,710px)] lg:min-h-[610px]"
            >
              <motion.div
                style={{ y: heroBgY }}
                className="pointer-events-none absolute inset-x-0 -top-[10%] -bottom-[4%] will-change-transform"
              >
                <Image
                  src={WEBSITE_HERO_MEDIA.src}
                  alt={WEBSITE_HERO_MEDIA.alt}
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  placeholder="blur"
                  blurDataURL={WEBSITE_HERO_MEDIA.blurDataURL}
                  sizes="100vw"
                  className="object-cover object-[66%_70%]"
                />
              </motion.div>

              {/* Sculpted Warm Morning-Light Scrim (Leaves Volunteer & Grandmother Vivid and Crisp) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(251,246,236,0.93)_0%,rgba(251,246,236,0.82)_27%,rgba(251,246,236,0.44)_46%,rgba(251,246,236,0.06)_64%,rgba(251,246,236,0)_76%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FBF6EC]/68 via-[#FBF6EC]/18 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,#FBF6EC_0%,rgba(251,246,236,0.62)_36%,rgba(251,246,236,0)_100%)]"
              />

              {/* Clean Left-Anchored Editorial Headline Resting in Morning Sky */}
              <div className="relative z-10 mx-auto w-full max-w-[1140px] px-8 py-16">
                <div className="max-w-[500px]">
                  <h1 className="font-editorial text-[56px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#2A2018] lg:text-[68px]">
                    {CHENXI_ORG.heroHeadlineTop}
                    <br />
                    <span className="text-[#B84C27]">{CHENXI_ORG.heroHeadlineBottom}。</span>
                  </h1>

                  <p className="mt-5 max-w-[430px] text-[16px] leading-[1.88] text-[#4C3D31] lg:text-[17px]">
                    {CHENXI_ORG.heroLead}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#story"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C2542D] px-6 py-2.5 text-[13.5px] font-medium text-[#FFFDF8] shadow-[0_12px_28px_-10px_rgba(194,84,45,0.52)] transition-all hover:bg-[#A64320]"
                    >
                      <span>阅读行动纪实</span>
                      <ChevronRight className="h-4 w-4" />
                    </a>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CEB79A] bg-[#FFFDF8]/80 px-5 py-2.5 text-[13.5px] font-medium text-[#2A2018] backdrop-blur-md transition-colors hover:border-[#2A2018] hover:bg-[#FFFDF8]"
                    >
                      <span>联系中心</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Editorial Hero: Crisp Morning Typography + Uncropped Sunlit Scene */}
            <div className="md:hidden">
              <div className="px-5 pt-10 pb-7">
                <h1 className="font-editorial text-[40px] leading-[1.14] font-semibold tracking-[-0.02em] text-[#2A2018]">
                  {CHENXI_ORG.heroHeadlineTop}
                  <br />
                  <span className="text-[#B84C27]">{CHENXI_ORG.heroHeadlineBottom}。</span>
                </h1>
                <p className="mt-4 text-[15px] leading-[1.85] text-[#4C3D31]">
                  {CHENXI_ORG.heroLead}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#story"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C2542D] px-5 py-2.5 text-[13px] font-medium text-[#FFFDF8]"
                  >
                    <span>阅读行动纪实</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-full border border-[#D4C0A6] bg-[#FFFDF8]/85 px-5 py-2.5 text-[13px] font-medium text-[#2A2018]"
                  >
                    联系中心
                  </a>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={WEBSITE_HERO_MEDIA.src}
                  alt={WEBSITE_HERO_MEDIA.alt}
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  placeholder="blur"
                  blurDataURL={WEBSITE_HERO_MEDIA.blurDataURL}
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#FBF6EC] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FBF6EC] to-transparent"
                />
              </div>
            </div>

            {/* Seamless Flush Warm-Paper Factual Ribbon */}
            <div className="relative z-10 border-y border-[#E5D7C3] bg-[#FFFDF8]">
              <dl className="mx-auto grid max-w-[1140px] grid-cols-1 divide-y divide-[#E5D7C3] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-4 py-4.5 sm:flex-col sm:items-center sm:justify-center sm:px-6 sm:py-5 sm:text-center"
                  >
                    <dt className="text-[11px] font-medium tracking-[0.08em] text-[#8E7A67]">
                      {metric.label}
                    </dt>
                    <div className="text-right sm:mt-1 sm:text-center">
                      <dd
                        className={`text-[23px] leading-tight font-semibold tracking-tight text-[#2A2018] sm:text-[26px] ${
                          metric.monospace ? "font-mono tabular-nums" : "font-editorial"
                        }`}
                      >
                        {metric.value}
                      </dd>
                      <p className="mt-1 text-xs text-[#6E5C4D]">{metric.detail}</p>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Scroll-Illuminated Editorial Prologue */}
            <div className="mx-auto max-w-[820px] px-5 pt-14 pb-8 text-center sm:px-8 sm:pt-18 sm:pb-12">
              <div
                aria-hidden="true"
                className="mx-auto mb-6 h-8 w-px bg-gradient-to-b from-[#C2542D]/70 to-transparent"
              />
              <motion.div ref={prologueRef} style={{ opacity: prologueOpacity, y: prologueY }}>
                <p className="font-editorial text-[21px] leading-[1.72] font-medium tracking-[-0.01em] text-[#867361] sm:text-[26px] lg:text-[29px]">
                  {CHENXI_ORG.prologueQuoteLead}
                  <span className="font-semibold text-[#2A2018]">
                    {CHENXI_ORG.prologueQuoteHighlight}
                  </span>
                  <span className="text-[#B84C27]">{CHENXI_ORG.prologueQuoteTail}</span>
                </p>
              </motion.div>
            </div>
          </section>

          {/* ACT II · Warm Editorial Feature Spread — March 2025 Canteen Action (#story) */}
          <section id="story" className="cv-auto-section scroll-mt-14 py-10 lg:py-16">
            <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#2A2018]/12 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#B84C27] tabular-nums">
                    01 · {ELDERLY_CANTEEN_STORY.dateLabel} 行动纪实
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl leading-[1.16] font-semibold tracking-tight text-[#2A2018] sm:text-[42px]">
                    助力老年幸福食堂。
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#6E5C4E] sm:text-right">
                  {ELDERLY_CANTEEN_STORY.lead}
                </p>
              </div>

              {/* 4-Panel Warm Paper Editorial Spread */}
              <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
                {/* Panel 1: Chapter 01 — Material Delivery */}
                <article className="flex flex-col justify-between rounded-2xl border border-[#E5D7C3] bg-[#FFFDF8]/92 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)] sm:p-9 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-[#B84C27] tabular-nums">
                        {ELDERLY_CANTEEN_STORY.chapters[0].code}
                      </span>
                      <span className="h-px flex-1 bg-[#EDE1CF]" />
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl leading-[1.3] font-semibold tracking-tight text-[#2A2018] sm:text-[28px]">
                      {ELDERLY_CANTEEN_STORY.chapters[0].heading}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.9] text-[#57473B]">
                      {ELDERLY_CANTEEN_STORY.chapters[0].body}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#ECE0CE] pt-5 text-xs">
                    <span className="rounded-full bg-[#FCECE0] px-3 py-1 font-medium text-[#A64320]">
                      大米与食用油定向捐赠
                    </span>
                    <span className="rounded-full bg-[#F4E9D8] px-3 py-1 font-mono text-[11px] text-[#756252] tabular-nums">
                      {ELDERLY_CANTEEN_STORY.sourceName} · {ELDERLY_CANTEEN_STORY.publishedDate}
                    </span>
                  </div>
                </article>

                {/* Panel 2: Sunlit Apricot Editorial Plaque — Leader Statement */}
                <blockquote className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8C8AB] bg-[linear-gradient(150deg,#FDF2E5_0%,#F9E4CF_55%,#F5D8BC_100%)] p-7 text-[#2A2018] sm:p-9 lg:col-span-5">
                  {/* Delicate Sunlit Dawn Arc Watermark */}
                  <svg
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 -right-6 h-36 w-36 opacity-35"
                  >
                    <circle cx="60" cy="60" r="54" stroke="#C2542D" strokeWidth="1" />
                    <circle cx="60" cy="60" r="36" stroke="#C2542D" strokeWidth="1" />
                  </svg>

                  <div className="relative z-10">
                    <span className="text-xs font-medium tracking-[0.08em] text-[#B84C27]">
                      理事长寄语
                    </span>
                    <p className="mt-5 font-editorial text-[24px] leading-[1.52] font-semibold tracking-[-0.01em] text-[#2A2018] sm:text-[27px]">
                      “{ELDERLY_CANTEEN_STORY.leaderStatement.quote}”
                    </p>
                  </div>

                  <footer className="relative z-10 mt-8 border-t border-[#C2542D]/18 pt-5">
                    <p className="font-editorial text-[15px] font-semibold text-[#2A2018]">
                      {ELDERLY_CANTEEN_STORY.leaderStatement.speaker}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B5342]">
                      {ELDERLY_CANTEEN_STORY.leaderStatement.role}
                    </p>
                  </footer>
                </blockquote>

                {/* Panel 3: Chapter 02 — Sunlit Window-Leaf Sage Wash */}
                <article className="flex flex-col justify-between rounded-2xl border border-[#D8D8C3] bg-[#F1F1E4]/90 p-7 sm:p-9 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-[#3E5640] tabular-nums">
                        {ELDERLY_CANTEEN_STORY.chapters[1].code}
                      </span>
                      <span className="h-px flex-1 bg-[#DCDEC9]" />
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl leading-[1.3] font-semibold tracking-tight text-[#2A2018] sm:text-[26px]">
                      {ELDERLY_CANTEEN_STORY.chapters[1].heading}
                    </h3>
                    <p className="mt-3.5 text-[14.5px] leading-[1.88] text-[#475240]">
                      {ELDERLY_CANTEEN_STORY.chapters[1].body}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["现场备餐", "协助分餐", "暖心送餐"].map((step) => (
                      <span
                        key={step}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D6BE] bg-[#FFFDF8]/88 px-3 py-1 text-xs font-medium text-[#3E5640]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C2542D]" />
                        <span>{step}</span>
                      </span>
                    ))}
                  </div>
                </article>

                {/* Panel 4: Two Community Canteen Sites on Warm Honey-Wheat Linen */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E4D3BC] bg-[#F5EBDC]/85 p-7 sm:p-9 lg:col-span-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-medium text-[#7D6854]">受助社区站点</span>
                      <h3 className="mt-1.5 font-editorial text-2xl leading-tight font-semibold tracking-tight text-[#2A2018]">
                        双龙桥与佴家湾。
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#E4D3BC] bg-[#FFFDF8] px-3 py-1 font-mono text-[11px] font-medium text-[#B84C27] tabular-nums">
                      02 处幸福食堂
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {ELDERLY_CANTEEN_STORY.beneficiaries.map((site, idx) => (
                      <div
                        key={site.id}
                        className="rounded-xl border border-[#E5D7C3] bg-[#FFFDF8]/92 p-5 transition-colors hover:border-[#D4BE9E]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#B84C27] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] text-[#8E7A67]">{site.location}</span>
                        </div>
                        <h4 className="mt-3 font-editorial text-[16px] font-semibold tracking-tight text-[#2A2018]">
                          {site.name}
                        </h4>
                        <p className="mt-2 text-xs leading-[1.8] text-[#5C4C3F]">{site.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ACT III · Community Footprint, Project Ledger & Real Event Gallery (#impact) */}
          <section
            id="impact"
            className="cv-auto-section scroll-mt-14 border-y border-[#E5D7C3] bg-[#FAF4E9]/72 py-12 lg:py-18"
          >
            <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#2A2018]/12 pb-6 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#B84C27]">
                    03 · 社区足迹
                  </p>
                  <h2 className="mt-2 max-w-2xl font-editorial text-3xl leading-[1.16] font-semibold tracking-tight text-[#2A2018] sm:text-[42px]">
                    从一次敲门，到十个社区的长期陪伴。
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#6E5C4E] lg:text-right">
                  先看2026年的真实社区现场，再看“彩云拾光·暖阳社区”一期如何把这份陪伴延续到十个社区。
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-2 border-b border-[#2A2018]/12 pb-3 sm:flex-row sm:items-end">
                <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#B84C27] tabular-nums">
                  2026.09 · 真实瞬间
                </p>
                <p className="text-xs text-[#8E7A67]">不是效果图，是社区里发生过的瞬间。</p>
              </div>

              <div className="mt-3 grid gap-2.5 lg:grid-cols-12 lg:gap-3">
                <figure className="relative h-[430px] overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#2A2018] sm:h-[560px] lg:col-span-5 lg:h-[620px]">
                  <Image
                    src={COMMUNITY_MOMENTS[0].src}
                    alt={COMMUNITY_MOMENTS[0].alt}
                    fill
                    loading="lazy"
                    decoding="async"
                    quality={80}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.012]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181816]/92 via-[#181816]/28 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[#FFFDF8] sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#F1D2B5] tabular-nums">
                        {COMMUNITY_MOMENTS[0].index} · 入户
                      </span>
                      <span className="font-mono text-[10px] text-[#FFFDF8]/68 tabular-nums">
                        {COMMUNITY_MOMENTS[0].dateLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl leading-[1.3] font-semibold tracking-tight sm:text-[31px]">
                      {COMMUNITY_MOMENTS[0].title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-[1.8] text-[#FFFDF8]/80 sm:text-[13px]">
                      {COMMUNITY_MOMENTS[0].body}
                    </p>
                  </figcaption>
                </figure>

                <div className="grid gap-2.5 lg:col-span-7 lg:h-[620px] lg:grid-rows-2 lg:gap-3">
                  {COMMUNITY_MOMENTS.slice(1).map((moment) => (
                    <figure
                      key={moment.id}
                      className="relative h-[280px] overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#2A2018] sm:h-[340px] lg:h-auto"
                    >
                      <Image
                        src={moment.src}
                        alt={moment.alt}
                        fill
                        loading="lazy"
                        decoding="async"
                        quality={80}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 ease-out hover:scale-[1.012]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181816]/88 via-[#181816]/18 to-transparent"
                      />
                      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 text-[#FFFDF8] sm:p-6">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[11px] text-[#F1D2B5] tabular-nums">
                            {moment.index} · {moment.id === "mooncake" ? "围坐" : "送达"}
                          </span>
                          <span className="font-mono text-[10px] text-[#FFFDF8]/68 tabular-nums">
                            {moment.dateLabel}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-xl leading-tight font-semibold tracking-tight sm:text-2xl">
                          {moment.title}
                        </h3>
                        <p className="mt-1.5 max-w-2xl text-[11px] leading-[1.7] text-[#FFFDF8]/76 sm:text-xs">
                          {moment.body}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-col justify-between gap-3 border-b border-[#2A2018]/12 pb-4 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#B84C27] tabular-nums">
                    2027 · 一期计划
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold tracking-tight text-[#2A2018] sm:text-[30px]">
                    让一次见面，成为持续一年的陪伴。
                  </h3>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-[#8E7A67] lg:text-right">
                  以下为拟实施目标，依据项目方案公开呈现，执行进展将按周期持续更新。
                </p>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2D2BA] bg-[#FFFDF8]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="border-b border-[#E2D2BA] bg-[linear-gradient(155deg,#F2EEE1_0%,#F7EFE3_100%)] p-7 sm:p-9 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#3E5640]/22 bg-[#EDF0E4] px-3 py-1 text-[11px] font-medium text-[#3E5640]">
                        {WARM_SUNLIGHT_PROJECT.statusLabel}
                      </span>
                      <span className="rounded-full border border-[#D8C4AA] bg-[#FFFDF8]/78 px-3 py-1 text-[11px] text-[#7D6854]">
                        公募支持 · {WARM_SUNLIGHT_PROJECT.publicFundraiser}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-medium tracking-[0.06em] text-[#8E7A67]">
                      {WARM_SUNLIGHT_PROJECT.subtitle}
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl leading-tight font-semibold tracking-tight text-[#2A2018] sm:text-[36px]">
                      {WARM_SUNLIGHT_PROJECT.name}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.88] text-[#57473B]">
                      {WARM_SUNLIGHT_PROJECT.lead}
                    </p>

                    <dl className="mt-7 divide-y divide-[#D8CCB9] border-y border-[#D8CCB9]">
                      {[
                        { label: "项目周期", value: WARM_SUNLIGHT_PROJECT.period },
                        { label: "服务范围", value: WARM_SUNLIGHT_PROJECT.serviceArea },
                        { label: "执行机构", value: WARM_SUNLIGHT_PROJECT.executor },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex items-start justify-between gap-5 py-3 text-xs"
                        >
                          <dt className="shrink-0 text-[#8E7A67]">{item.label}</dt>
                          <dd className="text-right leading-relaxed font-medium text-[#2A2018]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 border-l-2 border-[#B84C27]/55 pl-4">
                      <p className="text-xs font-medium text-[#8E7A67]">从已有基础向前一步</p>
                      <p className="mt-1.5 text-xs leading-[1.82] text-[#5C4C3F]">
                        {WARM_SUNLIGHT_PROJECT.foundation}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#D8CCB9] pt-5">
                      <div className="flex items-center justify-between gap-3 text-[11px]">
                        <span className="font-medium text-[#6E5C4E]">预算结构</span>
                        <span className="font-mono text-[#8E7A67] tabular-nums">
                          {WARM_SUNLIGHT_PROJECT.fundraisingGoal}
                        </span>
                      </div>
                      <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-[#E7D3BC]">
                        <span className="w-[90.5%] bg-[#3E5640]" />
                        <span className="flex-1 bg-[#C2542D]" />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
                        <div>
                          <p className="flex items-center gap-1.5 text-[#6E5C4E]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#3E5640]" />
                            直接服务支出 {WARM_SUNLIGHT_PROJECT.directServiceShare}
                          </p>
                          <p className="mt-1 font-mono font-medium text-[#2A2018] tabular-nums">
                            1,448,000 元
                          </p>
                        </div>
                        <div>
                          <p className="flex items-center gap-1.5 text-[#6E5C4E]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#C2542D]" />
                            管理费用 {WARM_SUNLIGHT_PROJECT.managementFeeShare}
                          </p>
                          <p className="mt-1 font-mono font-medium text-[#2A2018] tabular-nums">
                            152,000 元
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 border-t border-[#D8CCB9] pt-4 text-[11px] leading-[1.75] text-[#6E5C4E]">
                        项目不供应餐食，把资源集中在定期探访、健康支持与社区参与，补足既有社区食堂和老年餐桌覆盖不到的服务。
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <dl className="grid grid-cols-1 gap-px bg-[#E5D7C3] sm:grid-cols-2">
                      {PROJECT_METRICS.map((metric) => (
                        <div key={metric.label} className="bg-[#FFFDF8] p-6 sm:p-7">
                          <dt className="text-[11px] font-medium tracking-[0.05em] text-[#8E7A67]">
                            {metric.label}
                          </dt>
                          <dd
                            className={`mt-2 text-[29px] leading-none font-semibold tracking-tight text-[#B84C27] sm:text-[32px] ${
                              metric.monospace ? "font-mono tabular-nums" : "font-editorial"
                            }`}
                          >
                            {metric.value}
                          </dd>
                          <p className="mt-3 text-xs leading-relaxed text-[#6E5C4E]">
                            {metric.detail}
                          </p>
                        </div>
                      ))}
                    </dl>

                    <div className="p-6 sm:p-8">
                      <div className="flex items-end justify-between gap-4 border-b border-[#E5D7C3] pb-4">
                        <div>
                          <p className="text-[11px] font-medium tracking-[0.05em] text-[#8E7A67]">
                            四类服务
                          </p>
                          <h4 className="mt-1 font-editorial text-xl font-semibold tracking-tight text-[#2A2018]">
                            一条完整的社区陪伴链。
                          </h4>
                        </div>
                        <span className="hidden font-mono text-[11px] text-[#9A8572] tabular-nums sm:inline">
                          01—04
                        </span>
                      </div>

                      <div className="divide-y divide-[#EEE2D0]">
                        {PROJECT_SERVICES.map((service) => (
                          <div
                            key={service.index}
                            className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                          >
                            <span className="font-mono text-[11px] text-[#B84C27] tabular-nums">
                              {service.index}
                            </span>
                            <div>
                              <p className="font-editorial text-[16px] font-semibold text-[#2A2018]">
                                {service.title}
                              </p>
                              <p className="mt-1 text-xs leading-[1.75] text-[#6E5C4E]">
                                {service.description}
                              </p>
                            </div>
                            <span className="col-start-2 w-fit rounded bg-[#FBF1E5] px-2 py-1 font-mono text-[10px] font-medium text-[#9A4A22] tabular-nums sm:col-start-auto sm:whitespace-nowrap">
                              {service.target}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-11 flex flex-col justify-between gap-3 border-b border-[#2A2018]/12 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#B84C27] tabular-nums">
                    2026.09 · 社区现场
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold tracking-tight text-[#2A2018] sm:text-[30px]">
                    把真实发生的，留在官网上。
                  </h3>
                </div>
                <span className="text-xs text-[#8E7A67]">8 帧现场档案 · 已压缩为 WebP</span>
              </div>

              <div className="mt-5 grid grid-cols-2 items-start gap-2.5 lg:grid-cols-12 lg:gap-3">
                {COMMUNITY_PHOTOS.map((photo, index) => (
                  <figure
                    key={photo.id}
                    className={`group overflow-hidden rounded-xl border border-[#E5D7C3] bg-[#FFFDF8] ${COMMUNITY_PHOTO_LAYOUTS[index]}`}
                  >
                    <div className={`relative overflow-hidden ${COMMUNITY_PHOTO_ASPECTS[index]}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        loading="lazy"
                        decoding="async"
                        quality={78}
                        sizes={index === 7 ? "100vw" : "(max-width: 768px) 50vw, 50vw"}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A2018]/36 via-transparent to-transparent"
                      />
                    </div>
                    <figcaption className="flex items-start justify-between gap-3 px-3 py-3 sm:px-4">
                      <span className="text-xs leading-relaxed font-medium text-[#3B2D23]">
                        {photo.caption}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#9A8572] tabular-nums">
                        {photo.dateLabel}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* ACT IV · Interactive Four-Domain Warm Editorial Showcase (#mission) */}
          <section id="mission" className="cv-auto-section scroll-mt-14 py-12 lg:py-18">
            <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8">
              <div className="flex flex-col items-start justify-between gap-5 border-b border-[#2A2018]/12 pb-6 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#B84C27]">
                    04 · 服务领域
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl leading-[1.16] font-semibold tracking-tight text-[#2A2018] sm:text-[42px]">
                    四大公益方向，各有落点。
                  </h2>
                </div>

                {/* Tactile Warm Linen Segmented Capsule Switcher */}
                <div
                  role="tablist"
                  aria-label="四大公益服务领域"
                  className="inline-flex items-center rounded-full border border-[#E3D3BC] bg-[#F2E7D6] p-1"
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
                          isActive ? "text-[#B84C27]" : "text-[#635143] hover:text-[#2A2018]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="warm-domain-capsule"
                            transition={{ type: "spring", stiffness: 500, damping: 36 }}
                            className="absolute inset-0 rounded-full border border-[#E5D7C3] bg-[#FFFDF8] shadow-[0_2px_8px_-3px_rgba(92,62,38,0.16)]"
                          />
                        )}
                        <span className="relative z-10">{domain.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sunlit Ivory Spotlight Sheet */}
              <div className="mt-7 rounded-2xl border border-[#E5D7C3] bg-[#FFFDF8]/92 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)] sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDomain.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                            activeDomain.isPrimaryFocus
                              ? "bg-[#FCECE0] text-[#A64320]"
                              : "bg-[#EDF0E4] text-[#3E5640]"
                          }`}
                        >
                          {activeDomain.isPrimaryFocus ? "当前深耕重点" : "法定服务领域"}
                        </span>
                        <span className="text-xs text-[#8E7A67]">{activeDomain.subtitle}</span>
                      </div>

                      <h3 className="mt-4 font-editorial text-4xl leading-none font-semibold tracking-tight text-[#2A2018] sm:text-[48px]">
                        {activeDomain.title}
                      </h3>

                      <p className="mt-5 max-w-xl text-[15.5px] leading-[1.9] text-[#57473B]">
                        {activeDomain.description}
                      </p>

                      <p className="mt-6 border-l-2 border-[#C2542D]/55 pl-4 font-editorial text-base text-[#3E5640]">
                        {activeDomain.motto}
                      </p>
                    </div>

                    {/* Warm Watercolor Architectural Emblem Sheet */}
                    <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-[#E5D7C3] bg-[#F7EFE2]/92 p-7 lg:col-span-5">
                      <div className="flex w-full items-center justify-between text-xs">
                        <span className="font-mono font-semibold text-[#B84C27] tabular-nums">
                          {activeDomain.index} / 04
                        </span>
                        <span className="text-[#8E7A67]">{CHENXI_ORG.regionLabel}</span>
                      </div>

                      <div className="py-2">
                        <DomainGeometryGraphic domainId={activeDomain.id} />
                      </div>

                      <p className="text-center text-xs text-[#73604F]">{activeDomain.subtitle}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Compact 4-Domain Scannable Index Strip */}
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SERVICE_DOMAINS.map((domain) => {
                  const isActive = domain.id === activeDomain.id;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setActiveDomainId(domain.id)}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors ${
                        isActive
                          ? "border-[#C2542D]/45 bg-[#FCF1E6]/92"
                          : "border-[#E5D7C3] bg-[#FFFDF8]/72 hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-[15px] font-semibold text-[#2A2018]">
                          {domain.title}
                        </span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isActive ? "text-[#B84C27]" : "text-[#927F6C]"
                          }`}
                        >
                          {domain.index}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-[#756353]">{domain.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ACT V · Warm Archival Institutional Registry Matrix (#about) */}
          <section id="about" className="cv-auto-section scroll-mt-14 py-12 lg:py-16">
            <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#2A2018]/12 pb-6 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#B84C27]">
                    05 · 机构档案
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl leading-[1.16] font-semibold tracking-tight text-[#2A2018] sm:text-[40px]">
                    公开透明，经得起核验。
                  </h2>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#3E5640]/18 bg-[#EDF0E4] px-4 py-1.5 text-xs font-medium text-[#3E5640]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3E5640]" />
                  <span>
                    {CHENXI_ORG.registrationAuthorityShort}登记 · 状态{CHENXI_ORG.statusLabel}
                  </span>
                </span>
              </div>

              {/* Symmetrical 3x3 Archival Warm-Paper Spec Matrix */}
              <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#E5D7C3] md:grid-cols-2 lg:grid-cols-3">
                {REGISTRY_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="flex flex-col justify-between bg-[#FFFDF8]/95 p-6 transition-colors hover:bg-[#FCF5E9]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-xs font-medium text-[#8E7A67]">{row.label}</dt>
                      {row.copyable && (
                        <InlineCopyButton value={row.value} label="复制" copiedLabel="已复制" />
                      )}
                    </div>
                    <dd
                      className={`mt-2.5 text-[15px] leading-snug text-[#2A2018] ${
                        row.monospace ? "font-mono font-medium tabular-nums" : "font-medium"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 grid overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#FFFDF8] md:grid-cols-[minmax(0,1.38fr)_minmax(300px,0.82fr)]">
                <a
                  href={REGISTRATION_CERTIFICATE.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="查看民办非企业单位登记证书原图"
                  className="group relative aspect-[18/13] overflow-hidden border-b border-[#E5D7C3] bg-[#EEE8DC] md:border-r md:border-b-0"
                >
                  <Image
                    src={REGISTRATION_CERTIFICATE.src}
                    alt={REGISTRATION_CERTIFICATE.alt}
                    fill
                    loading="lazy"
                    decoding="async"
                    quality={82}
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border border-[#FFFDF8]/35 bg-[#2A2018]/72 px-3 py-1 text-[10px] font-medium text-[#FFFDF8] backdrop-blur-sm">
                    查看原图
                  </span>
                </a>

                <div className="flex flex-col justify-between p-7 sm:p-9">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#B84C27]">
                      登记证书原件影像
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-[#2A2018] sm:text-[28px]">
                      {REGISTRATION_CERTIFICATE.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-[1.86] text-[#6E5C4E]">
                      证书由{REGISTRATION_CERTIFICATE.issuer}
                      核发。页面所列机构名称、统一社会信用代码、法定代表人、业务范围与注册地址，均与登记证书保持一致。
                    </p>
                  </div>

                  <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E5D7C3] bg-[#E5D7C3] sm:grid-cols-2">
                    {[
                      { label: "发证机关", value: REGISTRATION_CERTIFICATE.issuer },
                      { label: "发证日期", value: REGISTRATION_CERTIFICATE.issuedDate },
                      { label: "统一社会信用代码", value: CHENXI_ORG.creditCode, mono: true },
                      { label: "登记有效期", value: `至 ${CHENXI_ORG.validUntil}`, mono: true },
                    ].map((item) => (
                      <div key={item.label} className="bg-[#FCFAF5] px-4 py-3.5">
                        <dt className="text-[11px] text-[#8E7A67]">{item.label}</dt>
                        <dd
                          className={`mt-1 text-[13px] font-medium text-[#2A2018] ${
                            item.mono ? "font-mono tabular-nums" : ""
                          }`}
                        >
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* ACT VI · Sunlit Warm Stationery Correspondence Sheet (#contact) */}
          <section id="contact" className="cv-auto-section scroll-mt-14 pt-6 pb-18 lg:pb-24">
            <div className="mx-auto w-full max-w-[1140px] px-5 sm:px-8">
              {/* Consistent Section Masthead */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#2A2018]/12 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#B84C27]">
                    06 · 联系我们
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl leading-[1.16] font-semibold tracking-tight text-[#2A2018] sm:text-[42px]">
                    期待与您同行。
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#6E5C4E] sm:text-right">
                  公益合作、物资捐赠或志愿报名，欢迎随时与中心联络。
                </p>
              </div>

              {/* Two-Column Sunlit Stationery Sheet (Zero Heavy Dark Box) */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#FFFDF8]/94 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                <div className="grid grid-cols-1 divide-y divide-[#E8DCC9] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                  {/* Left Sheet: Direct Hotline + Letterpress SMS Note */}
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                    {/* Direct Phone Block */}
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-medium tracking-[0.04em] text-[#8E7A67]">
                          中心联络电话
                        </span>
                        <InlineCopyButton
                          value={CHENXI_ORG.phoneRaw}
                          label="复制号码"
                          copiedLabel="号码已复制"
                        />
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                        <a
                          href={telHref}
                          className="font-mono text-[30px] leading-none font-semibold tracking-[-0.02em] text-[#2A2018] tabular-nums transition-colors hover:text-[#B84C27] sm:text-[40px]"
                        >
                          {formattedPhone}
                        </a>

                        <a
                          href={telHref}
                          className="inline-flex items-center gap-2 rounded-full bg-[#C2542D] px-5 py-2.5 text-xs font-medium text-[#FFFDF8] shadow-[0_10px_24px_-10px_rgba(194,84,45,0.5)] transition-colors hover:bg-[#A64320]"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>直接拨打电话</span>
                        </a>
                      </div>
                    </div>

                    {/* Correspondence SMS Topic Selector & Draft Note */}
                    <div className="mt-8 border-t border-[#EDE1CF] pt-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium tracking-[0.04em] text-[#8E7A67]">
                          快捷短信留言
                        </span>
                        <span className="text-[11px] text-[#9A8572]">
                          选择事由，一键带入短信内容
                        </span>
                      </div>

                      <div
                        role="tablist"
                        aria-label="咨询事由"
                        className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#E6D9C5] bg-[#F5ECDE]/80 p-1 sm:grid-cols-4"
                      >
                        {CONTACT_TOPICS.map((topic) => {
                          const active = topic.id === selectedTopic.id;
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setSelectedTopicId(topic.id)}
                              className={`relative cursor-pointer rounded-lg px-2.5 py-2 text-center text-xs font-medium transition-colors ${
                                active ? "text-[#B84C27]" : "text-[#6B5848] hover:text-[#2A2018]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="warm-contact-topic"
                                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                                  className="absolute inset-0 rounded-lg border border-[#E5D7C3] bg-[#FFFDF8] shadow-[0_2px_8px_-4px_rgba(92,62,38,0.16)]"
                                />
                              )}
                              <span className="relative z-10">{topic.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex flex-col justify-between gap-4 rounded-r-xl border-l-2 border-[#C2542D]/55 bg-[#FBF5EA] px-4 py-3.5 sm:flex-row sm:items-center">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={selectedTopic.id}
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                            className="text-[13px] leading-relaxed text-[#4C3D31]"
                          >
                            “{selectedTopic.smsDraft}”
                          </motion.p>
                        </AnimatePresence>

                        <a
                          href={smsHref}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D8C4AA] bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#2A2018] transition-colors hover:border-[#B84C27] hover:text-[#B84C27]"
                        >
                          <MessageSquareText className="h-3.5 w-3.5 text-[#C2542D]" />
                          <span>发送短信</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Sheet: Warm Sunlit Linen Address & Workspace Entry */}
                  <div className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#FAF1E3_0%,#F4E6D2_100%)] p-7 sm:p-10 lg:col-span-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(229,150,92,0.22),transparent_70%)]"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-medium tracking-[0.04em] text-[#8E7A67]">
                          办公与注册地址
                        </span>
                        <InlineCopyButton
                          value={CHENXI_ORG.registeredAddress}
                          label="复制地址"
                          copiedLabel="地址已复制"
                        />
                      </div>

                      <p className="mt-3.5 max-w-[13em] font-editorial text-[18px] leading-[1.7] font-medium text-[#2A2018]">
                        {CHENXI_ORG.registeredAddress}
                      </p>

                      <a
                        href={mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#B84C27] transition-colors hover:text-[#963B1C]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>在高德地图中查看位置</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <div className="relative z-10 mt-9 border-t border-[#DECBB0] pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-editorial text-[15px] font-semibold text-[#2A2018]">
                            机构内部工作台
                          </p>
                          <p className="mt-1 text-xs text-[#6E5C4E]">
                            {CHENXI_ORG.registrationAuthorityShort}登记 · 理事长{" "}
                            {CHENXI_ORG.legalRepresentative}
                          </p>
                        </div>

                        <WorkspaceEntryLink className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#3E5640] px-4 py-2 text-xs font-medium text-[#FFFDF8] transition-colors hover:bg-[#2F4331]">
                          <span>进入工作台</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </WorkspaceEntryLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Warm Parchment Editorial Footer */}
        <footer className="relative z-10 border-t border-[#E5D7C3] bg-[#F5EDE0]/92 text-[#7A6858]">
          <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-3 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <ChenxiEmblem size={18} variant="warm" />
              <span className="font-medium text-[#2A2018]">{CHENXI_ORG.fullName}</span>
              <span className="font-mono text-[11px] text-[#927F6C] tabular-nums">
                {CHENXI_ORG.creditCode}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="transition-colors hover:text-[#2A2018]"
                >
                  {item.label}
                </a>
              ))}
              <WorkspaceEntryLink className="inline-flex items-center gap-0.5 font-medium text-[#3E5640] transition-colors hover:text-[#2A3C2C]">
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
