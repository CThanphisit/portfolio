import { Briefcase, GraduationCap } from "lucide-react";
import { experiences, education } from "@/lib/data";
import type { Translations } from "@/lib/translations";

export default function Experience({ t }: { t: Translations }) {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>{t.sections.experience}</SectionHeading>

        <div className="mt-10 space-y-8">
          {experiences.map((exp, i) => {
            const translated = t.experiences[i];
            return (
              <div
                key={exp.company}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                      <Briefcase size={16} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {translated?.role ?? exp.role}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{exp.company}</p>
                    </div>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400 shrink-0">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2">
                  {(translated?.highlights ?? exp.highlights).map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <SectionHeading>{t.sections.education}</SectionHeading>
          <div className="mt-6 bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <GraduationCap size={16} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {t.educationSection.degree}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t.educationSection.university}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t.educationSection.faculty}
                </p>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {t.educationSection.gpaLabel}: {education.gpa}
                </p>
              </div>
            </div>
          </div>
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
