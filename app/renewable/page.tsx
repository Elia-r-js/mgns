import type { Metadata } from "next";
import { ExpertiseCard } from "@/components/Expertise";
import Pillars from "@/components/Pillars";
import SectionHead from "@/components/SectionHead";
import { SOLAR_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "انرژی تجدیدپذیر و نیروگاه خورشیدی | Renewable & Solar Power — MGNS",
  description:
    "مطالعات، طراحی، تأمین، EPC، اتصال به شبکه، راه‌اندازی و O&M نیروگاه‌های خورشیدی صنعتی و تجاری. Solar power plants, PV design, procurement, construction, grid connection and operations.",
};

export default function RenewablePage() {
  return (
    <>
      <Pillars section="renewable" />
      <section id="renewable" className="mx-auto max-w-7xl px-4 py-14">
        <SectionHead
          en="Our Expertise"
          fa="حوزه‌های تخصصی فعالیت"
          desc="مهم‌ترین بخش سایت: فهرست کامل توانمندی‌های مهندسی شرکت در پنج حوزه — با مانور ویژه روی نیروگاه‌های خورشیدی و پست‌های برق."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <ExpertiseCard
            en="Solar Power Plants — Development, EPC & O&M"
            fa="نیروگاه‌های خورشیدی"
            items={SOLAR_ITEMS}
            image="/images/solarpanel2.jpg"
            alt="نیروگاه خورشیدی — Solar Power Plant"
            wide
          />
        </div>
      </section>
    </>
  );
}
