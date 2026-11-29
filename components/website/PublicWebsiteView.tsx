"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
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
  HERO_VISUAL,
  NAV_ITEMS,
  REGISTRY_ROWS,
  SERVICE_DOMAINS,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "@/lib/website-data";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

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
        ? "text-[#DFAA6B]"
        : "text-[#B4C0CC] hover:text-[#FAF9F6]"
      : copied
        ? "text-[#B97A3D]"
        : "text-[#848D96] hover:text-[#16222F]";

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
  const [activeDomainId, setActiveDomainId] = useState(SERVICE_DOMAINS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(CONTACT_TOPICS[0].id);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeDomain =
    SERVICE_DOMAINS.find((domain) => domain.id === activeDomainId) ?? SERVICE_DOMAINS[0];
  const selectedTopic =
    CONTACT_TOPICS.find((topic) => topic.id === selectedTopicId) ?? CONTACT_TOPICS[0];

  const formattedPhone = formatPhoneDisplay(CHENXI_ORG.phoneRaw);
  const telHref = buildTelHref(CHENXI_ORG.phoneRaw);
  const smsHref = buildSmsHref(CHENXI_ORG.phoneRaw, selectedTopic.smsDraft);
  const mapHref = buildAmapSearchHref(CHENXI_ORG.registeredAddress);

  const headerSolid = scrolled || mobileMenuOpen;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#16222F] selection:bg-[#B97A3D]/20 selection:text-[#16222F]">
        {/* Scroll-Aware Minimal Editorial Navigation */}
        <header
          className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
            headerSolid
              ? "border-b border-[#E5E2DA] bg-[#FAF9F6]/94 text-[#16222F] backdrop-blur-md"
              : "border-b border-white/10 bg-gradient-to-b from-[#101923]/65 to-transparent text-[#FAF9F6]"
          }`}
        >
          <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-14">
            <a href="#top" className="flex items-center gap-3">
              <ChenxiEmblem size={28} variant={headerSolid ? "dark" : "light"} />
              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial text-[17px] font-semibold tracking-tight">
                  {CHENXI_ORG.shortName}
                </span>
                <span
                  className={`hidden text-[11.5px] transition-colors sm:inline ${
                    headerSolid ? "text-[#7A848E]" : "text-white/70"
                  }`}
                >
                  {CHENXI_ORG.fullName}
                </span>
              </div>
            </a>

            <nav aria-label="主导航" className="hidden items-center gap-9 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-[13px] font-medium tracking-wide transition-colors ${
                    headerSolid
                      ? "text-[#4E5966] hover:text-[#16222F]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-5">
              <a
                href={telHref}
                className={`hidden items-center gap-1.5 font-mono text-xs tabular-nums transition-colors lg:inline-flex ${
                  headerSolid
                    ? "text-[#4E5966] hover:text-[#B97A3D]"
                    : "text-white/85 hover:text-[#DFAA6B]"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{formattedPhone}</span>
              </a>

              <WorkspaceEntryLink
                className={`hidden text-xs font-medium tracking-wide underline-offset-4 transition-colors hover:underline sm:inline-flex sm:items-center sm:gap-1 ${
                  headerSolid
                    ? "text-[#16222F] hover:text-[#B97A3D]"
                    : "text-white/85 hover:text-[#DFAA6B]"
                }`}
              >
                <span>工作台</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </WorkspaceEntryLink>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "关闭导航" : "打开导航"}
                aria-expanded={mobileMenuOpen}
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors md:hidden ${
                  headerSolid ? "text-[#16222F]" : "text-white"
                }`}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                aria-label="移动端导航"
                className="overflow-hidden border-t border-[#E5E2DA] bg-[#FAF9F6] md:hidden"
              >
                <div className="mx-auto flex max-w-[1320px] flex-col divide-y divide-[#E5E2DA] px-6 py-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-4 font-editorial text-base text-[#16222F]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#B97A3D]" />
                    </a>
                  ))}
                  <div className="flex items-center justify-between py-4 text-xs">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-1.5 font-mono font-medium text-[#16222F] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#B97A3D]" />
                      <span>{formattedPhone}</span>
                    </a>
                    <WorkspaceEntryLink className="inline-flex items-center gap-1 font-medium text-[#4E5966]">
                      <span>工作台</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </WorkspaceEntryLink>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="flex-1">
          {/* ACT I · Full-Bleed Opening Cinema */}
          <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#16222F] pt-28 pb-14 text-[#FAF9F6] sm:pb-20 lg:pb-24">
            <Image
              src={HERO_VISUAL.imagePath}
              alt={HERO_VISUAL.imageAlt}
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
            {/* Editorial directional vignette: protects left/bottom typography while preserving golden morning light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(96deg,rgba(16,25,35,0.72)_0%,rgba(16,25,35,0.34)_44%,rgba(16,25,35,0.04)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101923]/75 via-[#101923]/25 to-transparent"
            />

            <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-end gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                className="lg:col-span-8"
              >
                <div className="flex items-center gap-3 text-xs tracking-[0.22em] text-[#DFAA6B]">
                  <span className="h-px w-8 bg-[#DFAA6B]" />
                  <span>{CHENXI_ORG.regionLabel}</span>
                </div>

                <h1 className="mt-6 font-editorial text-[44px] leading-[1.12] font-semibold tracking-tight text-white sm:text-[62px] lg:text-[74px]">
                  {CHENXI_ORG.heroHeadlineTop}
                  <br />
                  {CHENXI_ORG.heroHeadlineBottom}
                </h1>

                <p className="mt-6 max-w-xl text-[15.5px] leading-[1.9] text-white/82 sm:text-[17px]">
                  {CHENXI_ORG.heroLead}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-8">
                  <a
                    href="#story"
                    className="group inline-flex items-center gap-2.5 border-b border-[#DFAA6B] pb-2 text-sm font-medium tracking-wide text-white transition hover:text-[#DFAA6B]"
                  >
                    <span>阅读我们的公益故事</span>
                    <ArrowDown className="h-4 w-4 text-[#DFAA6B] transition-transform group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 pb-2 text-sm font-medium tracking-wide text-white/75 transition hover:text-white"
                  >
                    <span>联系中心</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.25, ease: EASE_EDITORIAL }}
                className="hidden flex-col items-end gap-2 text-right lg:col-span-4 lg:flex"
              >
                <p className="font-mono text-[11px] tracking-[0.16em] text-white/55 tabular-nums">
                  EST. 2024.05.08
                </p>
                <p className="text-xs leading-relaxed text-white/75">
                  {CHENXI_ORG.registrationAuthorityShort}依法登记
                  <br />
                  济困 · 扶老 · 救孤 · 助残
                </p>
              </motion.div>
            </div>
          </section>

          {/* ACT II · Editorial Prologue & Feature Story (#story) */}
          <section id="story" className="scroll-mt-16 bg-[#FAF9F6]">
            {/* Prologue Breathing Band */}
            <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-8 px-6 pt-24 pb-16 sm:px-10 lg:grid-cols-12 lg:px-14 lg:pt-32 lg:pb-24">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#B97A3D]">
                  <span className="h-px w-6 bg-[#B97A3D]" />
                  <span>壹 · 行动纪实</span>
                </p>
                <p className="mt-4 font-mono text-xs text-[#848D96] tabular-nums">
                  {ELDERLY_CANTEEN_STORY.dateLabel} · {CHENXI_ORG.regionLabel}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                className="lg:col-span-8"
              >
                <p className="font-editorial text-[24px] leading-[1.6] font-medium tracking-tight text-[#16222F] sm:text-[32px] lg:text-[36px]">
                  {CHENXI_ORG.prologueQuote}
                </p>
              </motion.div>
            </div>

            {/* Wide Magazine Photographic Spread */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="mx-auto w-full max-w-[1360px] px-0 sm:px-6 lg:px-10"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#16222F]">
                <Image
                  src={ELDERLY_CANTEEN_STORY.wideImagePath}
                  alt={ELDERLY_CANTEEN_STORY.wideImageAlt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-col justify-between gap-2 border-b border-[#E5E2DA] px-6 py-4 text-xs text-[#848D96] sm:flex-row sm:items-center sm:px-4">
                <span className="font-medium text-[#4E5966]">{ELDERLY_CANTEEN_STORY.title}</span>
                <span className="font-mono tabular-nums">
                  信息来源：{ELDERLY_CANTEEN_STORY.sourceName} ·{" "}
                  {ELDERLY_CANTEEN_STORY.publishedDate}
                </span>
              </figcaption>
            </motion.figure>

            {/* Asymmetric Feature Essay + Sticky Tall Portrait */}
            <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-14 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-28">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6">
                <h2 className="font-editorial text-3xl leading-snug font-semibold tracking-tight text-[#16222F] sm:text-[40px]">
                  {ELDERLY_CANTEEN_STORY.title}
                </h2>
                <p className="mt-4 font-editorial text-lg leading-relaxed text-[#B97A3D]">
                  {ELDERLY_CANTEEN_STORY.lead}
                </p>

                <div className="mt-12 space-y-12">
                  {ELDERLY_CANTEEN_STORY.chapters.map((chapter) => (
                    <motion.article
                      key={chapter.index}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                      className="border-t border-[#E5E2DA] pt-7"
                    >
                      <span className="font-editorial text-xs font-semibold tracking-[0.2em] text-[#B97A3D]">
                        {chapter.index}
                      </span>
                      <h3 className="mt-2 font-editorial text-xl font-semibold text-[#16222F] sm:text-2xl">
                        {chapter.heading}
                      </h3>
                      <p className="mt-4 text-[15.5px] leading-[1.95] text-[#4E5966]">
                        {chapter.body}
                      </p>
                    </motion.article>
                  ))}
                </div>

                {/* Hairline-Only Community Canteen Index (Zero Boxes) */}
                <div className="mt-14 border-t border-[#16222F]/20 pt-8">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#848D96]">
                    本次公益行动受助社区站点
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
                    {ELDERLY_CANTEEN_STORY.beneficiaries.map((site, idx) => (
                      <div
                        key={site.id}
                        className={
                          idx === 1 ? "sm:border-l sm:border-[#E5E2DA] sm:pl-8" : undefined
                        }
                      >
                        <p className="font-mono text-[11px] text-[#B97A3D] tabular-nums">
                          0{idx + 1} · {site.location}
                        </p>
                        <h4 className="mt-2 font-editorial text-lg font-semibold text-[#16222F]">
                          {site.name}
                        </h4>
                        <p className="mt-2 text-[13.5px] leading-[1.8] text-[#4E5966]">
                          {site.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sticky Tall Portrait */}
              <div className="lg:col-span-5 lg:col-start-8">
                <motion.figure
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                  className="lg:sticky lg:top-28"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#16222F]">
                    <Image
                      src={ELDERLY_CANTEEN_STORY.portraitImagePath}
                      alt={ELDERLY_CANTEEN_STORY.portraitImageAlt}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-center justify-between text-xs text-[#848D96]">
                    <span>社区助餐与志愿备餐陪伴</span>
                    <span className="font-mono tabular-nums">
                      {ELDERLY_CANTEEN_STORY.dateLabel}
                    </span>
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </section>

          {/* ACT III · Full-Bleed Sculptural Quote Interlude */}
          <section className="bg-[#16222F] px-6 py-24 text-center text-[#FAF9F6] sm:px-10 lg:py-36">
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="mx-auto max-w-3xl"
            >
              <div className="mx-auto h-px w-12 bg-[#DFAA6B]" />
              <p className="mt-10 font-editorial text-[28px] leading-[1.45] font-medium tracking-tight text-white sm:text-[38px] lg:text-[44px]">
                “{ELDERLY_CANTEEN_STORY.leaderStatement.quote}”
              </p>
              <footer className="mt-8 text-xs tracking-[0.14em] text-[#A8B5C2]">
                <span className="font-medium text-[#DFAA6B]">
                  {ELDERLY_CANTEEN_STORY.leaderStatement.speaker}
                </span>
                <span className="mx-2.5 text-white/25">·</span>
                <span>{ELDERLY_CANTEEN_STORY.leaderStatement.role}</span>
              </footer>
            </motion.blockquote>
          </section>

          {/* ACT IV · Interactive Editorial Service Scope Index (#mission) */}
          <section id="mission" className="scroll-mt-16 bg-[#F1EFEA] py-24 lg:py-32">
            <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-start gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
              {/* Left Interactive Typographic List */}
              <div className="lg:col-span-6">
                <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#B97A3D]">
                  <span className="h-px w-6 bg-[#B97A3D]" />
                  <span>贰 · 服务领域</span>
                </p>
                <h2 className="mt-5 font-editorial text-3xl leading-snug font-semibold tracking-tight text-[#16222F] sm:text-[40px]">
                  从一餐热饭出发，
                  <br />
                  扎根四大公益服务
                </h2>

                <div className="mt-12 divide-y divide-[#DDD9CE] border-y border-[#DDD9CE]">
                  {SERVICE_DOMAINS.map((domain) => {
                    const isActive = domain.id === activeDomain.id;
                    return (
                      <div key={domain.id} className="relative">
                        {isActive && (
                          <motion.span
                            layoutId="active-domain-spine"
                            transition={{ type: "spring", stiffness: 460, damping: 36 }}
                            className="absolute top-0 bottom-0 left-0 w-[2.5px] bg-[#B97A3D]"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveDomainId(domain.id)}
                          aria-expanded={isActive}
                          className="group flex w-full cursor-pointer items-baseline justify-between gap-4 py-6 pl-5 text-left transition-colors"
                        >
                          <div className="flex items-baseline gap-5">
                            <span
                              className={`font-mono text-xs tabular-nums transition-colors ${
                                isActive
                                  ? "font-semibold text-[#B97A3D]"
                                  : "text-[#848D96] group-hover:text-[#16222F]"
                              }`}
                            >
                              {domain.index}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-3">
                                <span
                                  className={`font-editorial text-2xl font-semibold tracking-tight transition-colors sm:text-[28px] ${
                                    isActive
                                      ? "text-[#16222F]"
                                      : "text-[#5D6670] group-hover:text-[#16222F]"
                                  }`}
                                >
                                  {domain.title}
                                </span>
                                {domain.isPrimaryFocus && (
                                  <span className="text-[11px] font-medium tracking-wider text-[#B97A3D]">
                                    · 当前深耕重点
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs text-[#848D96]">{domain.subtitle}</p>
                            </div>
                          </div>

                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isActive
                                ? "translate-x-0.5 text-[#B97A3D]"
                                : "text-[#A0A7AE] group-hover:translate-x-0.5 group-hover:text-[#16222F]"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                              className="overflow-hidden"
                            >
                              <p className="pb-6 pl-14 pr-4 text-[15px] leading-[1.9] text-[#4E5966]">
                                {domain.description}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Cross-Fading Editorial Visual */}
              <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={activeDomain.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16222F]">
                      <Image
                        src={activeDomain.imagePath}
                        alt={activeDomain.imageAlt}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                    <figcaption className="mt-5 border-t border-[#DDD9CE] pt-4">
                      <p className="font-mono text-[11px] tracking-[0.14em] text-[#B97A3D] tabular-nums">
                        {activeDomain.index} · {activeDomain.title}
                      </p>
                      <p className="mt-2 font-editorial text-lg leading-relaxed text-[#16222F]">
                        {activeDomain.imageCaption}
                      </p>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* ACT V · Pure Architectural Registry Ledger (#about) */}
          <section id="about" className="scroll-mt-16 bg-[#FAF9F6] py-24 lg:py-32">
            <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#B97A3D]">
                  <span className="h-px w-6 bg-[#B97A3D]" />
                  <span>叁 · 机构档案</span>
                </p>
                <h2 className="mt-5 font-editorial text-3xl leading-snug font-semibold tracking-tight text-[#16222F] sm:text-[36px]">
                  公开、清晰，
                  <br />
                  经得起核验
                </h2>
                <p className="mt-5 text-[14.5px] leading-[1.9] text-[#4E5966]">
                  {CHENXI_ORG.fullName}成立于{" "}
                  <span className="font-mono tabular-nums">{CHENXI_ORG.establishedDate}</span>
                  ，由{CHENXI_ORG.registrationAuthority}
                  依法核准登记，在昆明官渡持续深耕基层社区公益服务。
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <dl className="divide-y divide-[#E5E2DA] border-y border-[#E5E2DA]">
                  {REGISTRY_ROWS.map((row) => (
                    <div
                      key={row.key}
                      className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <dt className="text-xs font-medium tracking-wide text-[#848D96] sm:col-span-4">
                        {row.label}
                      </dt>
                      <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-8">
                        <span
                          className={`text-[15px] leading-relaxed text-[#16222F] ${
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

          {/* ACT VI · Architectural Contact & Direct Reach (#contact) */}
          <section id="contact" className="scroll-mt-16 bg-[#16222F] py-24 text-[#FAF9F6] lg:py-32">
            <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#DFAA6B]">
                  <span className="h-px w-6 bg-[#DFAA6B]" />
                  <span>肆 · 联系我们</span>
                </p>
                <h2 className="mt-5 font-editorial text-3xl leading-snug font-semibold tracking-tight text-white sm:text-[42px]">
                  如果您愿意同行、捐赠或合作，
                  <br />
                  欢迎直接与我们联系。
                </h2>
              </div>

              <div className="mt-16 grid grid-cols-1 gap-14 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Direct Phone + Interactive SMS Intent */}
                <div className="lg:col-span-7 lg:border-r lg:border-white/12 lg:pr-12">
                  <p className="text-xs tracking-[0.16em] text-[#9AA8B6]">
                    联系电话 · 公益咨询专线
                  </p>

                  <a
                    href={telHref}
                    className="mt-4 inline-block font-mono text-[34px] font-medium tracking-tight text-white tabular-nums transition-colors hover:text-[#DFAA6B] sm:text-[48px]"
                  >
                    {formattedPhone}
                  </a>

                  {/* Topic Selector for Quick SMS / Inquiry */}
                  <div className="mt-9">
                    <p className="text-xs text-[#9AA8B6]">
                      选择您想沟通的事项（将自动带入短信内容）
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      {CONTACT_TOPICS.map((topic) => {
                        const active = topic.id === selectedTopic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => setSelectedTopicId(topic.id)}
                            className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#DFAA6B] bg-[#DFAA6B]/15 text-[#F6D39A]"
                                : "border-white/15 text-[#B4C0CC] hover:border-white/35 hover:text-white"
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Action Row */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 bg-[#B97A3D] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#A16830]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>直接拨打电话</span>
                    </a>

                    <a
                      href={smsHref}
                      className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-medium tracking-wide text-white transition-colors hover:border-[#DFAA6B] hover:text-[#DFAA6B]"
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

                {/* Right Column: Physical Address & Map Navigation + Registration Authority */}
                <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#9AA8B6]">办公与注册地址</p>
                    <p className="mt-4 font-editorial text-xl leading-relaxed font-medium text-white">
                      {CHENXI_ORG.registeredAddress}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-6 text-xs">
                      <a
                        href={mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#DFAA6B] transition-colors hover:text-[#F6D39A]"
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

                  <div className="border-t border-white/12 pt-8">
                    <p className="text-xs tracking-[0.16em] text-[#9AA8B6]">登记机关与法定代表人</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#DCE3EA]">
                      {CHENXI_ORG.registrationAuthority}
                      <span className="mx-2.5 text-white/25">·</span>
                      理事长 {CHENXI_ORG.legalRepresentative}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Minimalist Architectural Footer */}
        <footer className="border-t border-white/10 bg-[#111B26] text-[#8B9AA8]">
          <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-5 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div className="flex items-center gap-3">
              <ChenxiEmblem size={24} variant="light" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-editorial text-sm font-medium text-[#FAF9F6]">
                  {CHENXI_ORG.fullName}
                </span>
                <span className="font-mono text-[11px] text-[#738291] tabular-nums">
                  {CHENXI_ORG.creditCode}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#8B9AA8] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
              <WorkspaceEntryLink className="inline-flex items-center gap-1 font-medium text-[#DFAA6B] transition-colors hover:text-[#F6D39A]">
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
