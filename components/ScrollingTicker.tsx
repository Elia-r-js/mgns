"use client";

import { useEffect, useRef } from "react";

type TickerItem = {
  code: string;
  label: string;
};

export default function ScrollingTicker({ items }: { items: TickerItem[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let inView = true;
    let pageVisible = document.visibilityState === "visible";
    let observer: IntersectionObserver | undefined;

    const sync = () => {
      track.style.animationPlayState = inView && pageVisible ? "running" : "paused";
    };

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      sync();
    };

    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          sync();
        },
        { rootMargin: "100px 0px" },
      );
      observer.observe(viewport);
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    sync();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      track.style.animationPlayState = "";
    };
  }, []);

  return (
    <div ref={viewportRef} className="overflow-hidden border-t border-white/10 bg-black py-3" dir="ltr">
      <div ref={trackRef} className="ticker-track flex w-max gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-2 text-sm text-slate-200">
            <span className="font-bold text-brand-light">{item.code}</span>
            <span>{item.label}</span>
            <span className="text-energy/70">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
