import { getImageProps } from "next/image";
import { CERTIFICATES, PHONE_TEL, TICKER_ITEMS } from "@/lib/data";
import ScrollingTicker from "./ScrollingTicker";

const HERO_ALT =
  "دکل بزرگ انتقال برق با فرم مثلثی به‌صورت کامل، ردیف پنل‌های خورشیدی در پایین دکل و سوله‌های صنعتی در پشت پنل‌ها، روی پس‌زمینه کاملاً مشکی";

const {
  props: {
    srcSet: heroDesktopSrcSet,
    src: heroDesktopSrc,
    width: heroDesktopWidth,
    height: heroDesktopHeight,
  },
} = getImageProps({
  alt: HERO_ALT,
  sizes: "(max-width: 760px) 100vw, 50vw",
  src: "/images/hero-pylon-wide2edition.jpg",
  width: 1143,
  height: 1273,
});

const { props: { srcSet: heroMobileSrcSet, ...heroMobileProps } } = getImageProps({
  alt: HERO_ALT,
  sizes: "(max-width: 760px) 100vw, 50vw",
  src: "/images/hero-pylon-mobile.jpg",
  width: 800,
  height: 1200,
});

export default function Hero() {
  return (
    <section id="home" className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="relative isolate overflow-hidden rounded-2xl bg-black shadow-md">
          <picture className="absolute inset-0 -z-10 h-full w-full">
            <source
              media="(max-width: 760px)"
              srcSet={heroMobileSrcSet}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <img
              {...heroMobileProps}
              src={heroDesktopSrc}
              srcSet={heroDesktopSrcSet}
              width={heroDesktopWidth}
              height={heroDesktopHeight}
              alt={HERO_ALT}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center brightness-[.72] contrast-[1.06] saturate-[1.15]"
            />
          </picture>
          <div className="absolute inset-0 -z-10 bg-black/20" aria-hidden="true" />
          <div className="relative z-10 px-5 py-8 md:px-8 md:py-10">
            <p className="text-sm font-semibold text-silver">
              Moein Gostaran Niroo Sazeh — Engineering, Procurement, Construction
              &amp; Energy Solutions
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-snug md:text-5xl">
              معین گستران
              <br />
              نیرو سازه
              <span className="block text-2xl text-silver md:text-3xl">(MGNS)</span>
            </h1>
            <p className="mt-4 flex items-center gap-2 text-xl font-bold text-red-300">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-energy"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
              </svg>
              «از اندیشه تا انرژی، از طراحی تا سازندگی»
            </p>
            <p className="mt-4 leading-8 text-slate-300 font-bold">
              مهندسی امروز، زیرساخت فردا؛ از طراحی و مهندسی تا اجرا،
              راه‌اندازی و بهره‌برداری پروژه‌های زیرساختی و انرژی.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PHONE_TEL}
                className="rounded-lg bg-brand px-6 py-3 bg-yellow-600 font-bold text-white transition hover:bg-brand-dark"
              >
                تماس مستقیم
              </a>
              <a
                href="/projects"
                className="rounded-lg border border-slate-400 px-6 py-3  font-bold text-white transition hover:border-white"
              >
                مشاهده پروژه‌ها
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Certificates strip */}
      <div className="border-t border-white/10 bg-black pb-10">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((c) => (
            <p
              key={c}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm leading-7 text-slate-200"
            >
              <span className="font-bold text-energy">✓</span> {c}
            </p>
          ))}
        </div>
      </div>

      <ScrollingTicker items={TICKER_ITEMS} />
    </section>
  );
}
