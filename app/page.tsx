import { cookies } from "next/headers";
import { translations, type Lang } from "@/lib/translations";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default async function Home() {
  const cookieStore = await cookies();
  const lang = (cookieStore.get("lang")?.value ?? "en") as Lang;
  const t = translations[lang];

  return (
    <>
      <Navbar />
      <main>
        <Hero t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
