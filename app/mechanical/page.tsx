import type { Metadata } from "next";
import { ExpertiseCard } from "@/components/Expertise";
import Pillars from "@/components/Pillars";
import SectionHead from "@/components/SectionHead";
import { MECHANICAL_ITEMS, MEP_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "مکانیکال و تأسیسات MEP | Mechanical & MEP Engineering — MGNS",
  description:
    "سیستم‌های مکانیکی، لوله‌کشی، پمپاژ، HVAC، اطفای حریق، تأسیسات آب و فاضلاب و BMS. Mechanical, HVAC, plumbing, fire protection, MEP and building management systems.",
};

export default function MechanicalPage() {
  return (
    <>
      <Pillars section="mechanical" />
      <section id="mechanical" className="mx-auto max-w-7xl px-4 py-14">
        <SectionHead
          en="Our Expertise"
          fa="حوزه‌های تخصصی فعالیت"
          desc="مهم‌ترین بخش سایت: فهرست کامل توانمندی‌های مهندسی شرکت در پنج حوزه — با مانور ویژه روی نیروگاه‌های خورشیدی و پست‌های برق."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <ExpertiseCard en="Mechanical Engineering" fa="مهندسی مکانیک" items={MECHANICAL_ITEMS} image="/images/mecahnic.jpg" />
          <ExpertiseCard
            en="MEP Services"
            fa="تأسیسات ساختمانی و صنعتی (MEP)"
            items={MEP_ITEMS}
            image="/images/tasisat.jpg"
          />
        </div>
      </section>
    </>
  );
}