import { profile } from "@/lib/data";
import type { Translations } from "@/lib/translations";

export default function Footer({ t }: { t: Translations }) {
  return (
    <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <p>{t.footer.builtWith}</p>
      </div>
    </footer>
  );
}
