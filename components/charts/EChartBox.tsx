"use client";

import { useEffect, useRef, useState } from "react";
import type { EChartsOption } from "echarts";
import type { ECharts } from "./echarts-runtime";

interface EChartBoxProps {
  option: EChartsOption;
  className?: string;
}

export function EChartBox({ option, className = "h-72 w-full" }: EChartBoxProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<ECharts | null>(null);
  const latestOptionRef = useRef<EChartsOption>(option);
  const [shouldLoad, setShouldLoad] = useState(() => typeof IntersectionObserver === "undefined");
  const [ready, setReady] = useState(false);

  // Lazy-activate ECharts runtime when the chart approaches the viewport
  useEffect(() => {
    if (shouldLoad) return;
    const target = wrapperRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    io.observe(target);
    return () => io.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    let observer: ResizeObserver | null = null;

    void import("./echarts-runtime").then(({ echarts }) => {
      if (cancelled || !containerRef.current) return;

      const instance = echarts.init(containerRef.current);
      chartRef.current = instance;
      instance.setOption(latestOptionRef.current, { notMerge: true });
      setReady(true);

      observer = new ResizeObserver(() => {
        instance.resize();
      });
      observer.observe(containerRef.current);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      chartRef.current?.dispose();
      chartRef.current = null;
    };
  }, [shouldLoad]);

  useEffect(() => {
    latestOptionRef.current = option;
    if (!chartRef.current) return;
    chartRef.current.setOption(option, { notMerge: true });
  }, [option]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      {!ready && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center rounded border border-[#E2DDD3]/70 bg-[#FCFBF8]/60"
        >
          <span className="font-mono text-[11px] text-[#8C857B]">图表加载中…</span>
        </div>
      )}
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
