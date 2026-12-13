"use client";

import { useState } from "react";
import ProjectsExplorer from "./ProjectsExplorer";
import Gallery from "./Gallery";
import { PROJECT_RECORDS } from "@/lib/data";

export default function ProjectsViewer({ images }: { images: { src: string; alt: string }[] }) {
  const [showGallery, setShowGallery] = useState(false);

  return (
    <>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-slate-300">
          {showGallery ? "بازگشت به پروژه‌ها" : "گالری تصاویر"}
        </h2>
        <button
          type="button"
          onClick={() => setShowGallery((prev) => !prev)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-bold transition hover:bg-white/10"
        >
          {showGallery ? "بازگشت به پروژه‌ها" : "گالری تصاویر"}
        </button>
      </div>

      {showGallery ? (
        <Gallery images={images} />
      ) : (
        <>
          <ProjectsExplorer />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_RECORDS.map((r) => (
              <article key={r.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-sm">
                <h4 className="font-extrabold text-white">{r.title}</h4>
                <p className="mt-1 text-sm leading-7 text-slate-300">{r.desc}</p>
                <p className="mt-2 text-xs font-semibold text-slate-400">{r.loc}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-8 text-slate-300">
            برای هر پروژه، نام پروژه، کارفرما، محل اجرا، شرح خدمات، سال اجرا،
            تصاویر و وضعیت پروژه (تکمیل‌شده یا در حال اجرا) در سوابق شرکت ثبت
            می‌شود؛ جزئیات کامل هر پروژه هنگام استعلام در اختیار کارفرما قرار
            می‌گیرد.
          </p>
        </>
      )}
    </>
  );
}
