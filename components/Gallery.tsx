"use client";

import SectionHead from "./SectionHead";
import { useState } from "react";

export default function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHead
        en="Gallery"
        fa="گالری تصاویر"
        desc="نمونه تصاویر پروژه‌های انجام‌شده توسط شرکت."
      />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {images.map((image, i) => (
          <div key={`${image.src}-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-800 bg-slate-900 cursor-pointer hover:scale-105 transition-transform duration-200">
            <img
              src={image.src}
              alt={image.alt || `تصویر ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              onClick={() => setSelectedImage(image)}
            />
          </div>
        ))}
      </div>
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-[90vw] max-h-[85vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white text-2xl font-bold z-10"
              aria-label="بستن تصویر"
            >
              ×
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt || "تصویر"}
              className="max-w-full max-h-[85vh] object-contain object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      )}
    </section>
  );
}
