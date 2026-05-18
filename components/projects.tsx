import { ExternalLink, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/data";
import type { Translations } from "@/lib/translations";

export default function Projects({ t }: { t: Translations }) {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>{t.sections.projects}</SectionHeading>

        <div className="mt-10 grid gap-6">
          {projects.map((project, i) => {
            const translated = t.projects[i];
            return (
              <div
                key={project.title}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shrink-0"
                  >
                    <ExternalLink size={14} />
                    {t.projectsSection.liveDemo}
                  </a>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                  {translated?.description ?? project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-md border border-blue-100 dark:border-blue-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1.5">
                  {(translated?.highlights ?? project.highlights).map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
                    >
                      <CheckCircle2 size={15} className="mt-0.5 text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        {children}
      </h2>
      <div className="mt-2 h-1 w-12 bg-blue-600 rounded-full" />
    </div>
  );
}
