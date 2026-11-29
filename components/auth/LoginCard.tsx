"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  PUBLIC_HOME_PATH,
  getSafeRedirectPath,
  performHardAuthNavigation,
} from "@/lib/auth/client-navigation";
import { clearWorkspaceBootPending, markWorkspaceBootPending } from "@/lib/auth/workspace-boot";

const ADMIN_DEMO_ACCOUNT = {
  role: "管理员",
  account: "admin@elonga.cn",
  password: "elonga2026",
} as const;

export function LoginCard() {
  const searchParams = useSearchParams();

  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [enteringWorkspace, setEnteringWorkspace] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const resetSubmitting = () => {
      setSubmitting(false);
      setEnteringWorkspace(false);
      clearWorkspaceBootPending();
    };
    window.addEventListener("pageshow", resetSubmitting);
    return () => {
      window.removeEventListener("pageshow", resetSubmitting);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const trimmedAccount = account.trim();
    if (!trimmedAccount || !password) {
      setError("请输入账号和密码");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({
          account: trimmedAccount,
          password,
          remember,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
        ok?: boolean;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(data?.error || "登录失败，请检查账号和密码");
        setSubmitting(false);
        return;
      }

      const redirectTarget = getSafeRedirectPath(searchParams.get("redirect"));
      markWorkspaceBootPending();
      setEnteringWorkspace(true);
      performHardAuthNavigation(redirectTarget);
    } catch {
      setError("网络请求异常，请检查服务是否正常运行");
      setSubmitting(false);
    }
  };

  const applyAdminDemoAccount = () => {
    setAccount(ADMIN_DEMO_ACCOUNT.account);
    setPassword(ADMIN_DEMO_ACCOUNT.password);
    setError(null);
  };

  const isAdminDemoSelected = account === ADMIN_DEMO_ACCOUNT.account;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* Brand Eyebrow & Public Home Link */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5DFD3] bg-white/80 shadow-[0_1px_2px_rgba(24,24,22,0.04)]">
            <BrandLogo size={18} />
          </div>
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#57534E]">
            <span>Elonga</span>
            <span className="h-1 w-1 rounded-full bg-[#B85D3B]" />
            <span className="text-[#8C857B]">内容创作台</span>
          </div>
        </div>
        <Link
          href={PUBLIC_HOME_PATH}
          prefetch={false}
          className="inline-flex items-center gap-1 text-xs text-[#78716C] transition-colors hover:text-[#1B4D3E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>返回官网</span>
        </Link>
      </div>

      {/* Heading */}
      <div className="mb-7">
        <h1 className="font-editorial text-[28px] leading-tight font-semibold tracking-tight text-[#181816]">
          欢迎回到工作台
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-[#78716C]">
          使用机构成员邮箱或用户名登录，继续你的内容创作与协作
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Account Input */}
        <div className="group">
          <label
            htmlFor="login-account"
            className="mb-1.5 block text-xs font-medium text-[#57534E] transition-colors group-focus-within:text-[#1B4D3E]"
          >
            邮箱或用户名
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E] transition-colors group-focus-within:text-[#1B4D3E]" />
            <input
              id="login-account"
              name="account"
              type="text"
              autoComplete="username"
              autoFocus
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="name@elonga.cn"
              disabled={submitting}
              className="h-11 w-full rounded-xl border border-[#DDD7CB] bg-white/75 pl-10 pr-3.5 text-[13.5px] text-[#181816] shadow-[0_1px_2px_rgba(24,24,22,0.03)] placeholder:text-[#A8A29E] transition-all duration-150 hover:border-[#C7BFB0] hover:bg-white focus:border-[#1B4D3E] focus:bg-white focus:ring-4 focus:ring-[#1B4D3E]/10 focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="group">
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-xs font-medium text-[#57534E] transition-colors group-focus-within:text-[#1B4D3E]"
          >
            密码
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E] transition-colors group-focus-within:text-[#1B4D3E]" />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              disabled={submitting}
              className="h-11 w-full rounded-xl border border-[#DDD7CB] bg-white/75 pl-10 pr-11 text-[13.5px] text-[#181816] shadow-[0_1px_2px_rgba(24,24,22,0.03)] placeholder:text-[#A8A29E] transition-all duration-150 hover:border-[#C7BFB0] hover:bg-white focus:border-[#1B4D3E] focus:bg-white focus:ring-4 focus:ring-[#1B4D3E]/10 focus:outline-none disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "隐藏密码" : "显示密码"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#8C857B] transition hover:bg-[#EFECE4]/70 hover:text-[#181816]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="pt-0.5">
          <label className="group/check inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#57534E] select-none">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                disabled={submitting}
                className="peer sr-only"
              />
              <span className="flex h-4 w-4 items-center justify-center rounded-[5px] border border-[#CFC8BA] bg-white/80 transition-all duration-150 group-hover/check:border-[#1B4D3E]/60 peer-checked:border-[#1B4D3E] peer-checked:bg-[#1B4D3E] peer-focus-visible:ring-4 peer-focus-visible:ring-[#1B4D3E]/15">
                <Check
                  className={`h-3 w-3 stroke-[2.8] text-white transition-transform duration-150 ${
                    remember ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                />
              </span>
            </span>
            <span className="transition-colors group-hover/check:text-[#181816]">
              30 天内保持登录
            </span>
          </label>
        </div>

        {/* Error Banner */}
        <AnimatePresence initial={false}>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#F3D0CE] bg-[#FDF2F2] px-3.5 py-2.5 text-xs text-[#B42318]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="group mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D3E] px-4 text-[13.5px] font-medium text-[#FCFBF8] shadow-[0_8px_20px_-8px_rgba(27,77,62,0.55)] transition-all duration-150 hover:bg-[#143A2F] hover:shadow-[0_10px_22px_-8px_rgba(27,77,62,0.65)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>正在进入...</span>
            </>
          ) : (
            <>
              <span>进入工作台</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      {/* Admin Demo Quick Fill */}
      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8C857B]">
            <Sparkles className="h-3 w-3 text-[#B85D3B]" />
            演示账号快捷填充
          </span>
          <span className="h-px flex-1 bg-[#E5DFD3]" />
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={applyAdminDemoAccount}
          className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
            isAdminDemoSelected
              ? "border-[#1B4D3E]/45 bg-[#E9F0ED]/70 shadow-[0_2px_8px_-2px_rgba(27,77,62,0.12)]"
              : "border-[#E5DFD3] bg-white/55 hover:-translate-y-0.5 hover:border-[#CFC8BA] hover:bg-white/95 hover:shadow-[0_4px_12px_-4px_rgba(24,24,22,0.08)]"
          }`}
        >
          <div className="min-w-0">
            <div
              className={`text-xs font-medium transition-colors ${
                isAdminDemoSelected ? "text-[#1B4D3E]" : "text-[#181816] group-hover:text-[#1B4D3E]"
              }`}
            >
              {ADMIN_DEMO_ACCOUNT.role}
            </div>
            <div className="mt-0.5 truncate font-mono text-[11px] text-[#8C857B]">
              {ADMIN_DEMO_ACCOUNT.account}
            </div>
          </div>
          <span
            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-all ${
              isAdminDemoSelected
                ? "bg-[#1B4D3E] text-white"
                : "bg-[#EFECE4] text-transparent group-hover:bg-[#E9F0ED] group-hover:text-[#1B4D3E]"
            }`}
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
        </button>
      </div>

      {/* Full-screen Warm Editorial Studio Transition Overlay (First-Login -> Workspace) */}
      <AnimatePresence>
        {enteringWorkspace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            aria-label="正在加载工作台"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F4EF] px-6 text-center text-[#181816]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2DDD3] bg-[#FCFBF8]">
              <BrandLogo size={26} />
            </div>

            <div className="mt-[18px] flex items-center gap-2">
              <span className="font-editorial text-[19px] font-semibold tracking-tight text-[#181816]">
                Elonga
              </span>
              <span className="h-1 w-1 rounded-full bg-[#B85D3B]" />
              <span className="text-xs tracking-[0.06em] text-[#8C857B]">简悦工坊</span>
            </div>

            <div className="relative mt-5 h-[2px] w-[184px] overflow-hidden rounded-full bg-[#E2DDD3]">
              <div className="elonga-login-boot-fill absolute inset-y-0 left-0 w-[42%] rounded-full bg-[#1B4D3E]" />
            </div>

            <p className="mt-3 text-xs tracking-[0.02em] text-[#78716C]">正在加载工作台资源…</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
