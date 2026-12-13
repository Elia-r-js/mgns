import SectionHead from "./SectionHead";
import ProjectsViewer from "./ProjectsViewer";
import { GALLERY_IMAGES } from "@/lib/gallery";

export default function Projects() {
  return (
    <section id="projects" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          en="Projects"
          fa="پروژه‌ها و سوابق اجرایی"
          desc="ویترین توانایی‌های اجرایی شرکت — به تفکیک حوزه فعالیت. گزارش تصویری پروژه‌ها در صفحه اینستاگرام شرکت منتشر می‌شود."
        />
        <ProjectsViewer images={GALLERY_IMAGES} />
      </div>
    </section>
  );
}
