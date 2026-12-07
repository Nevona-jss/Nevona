import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import jobs from "@/data/jobs.json";
import { useLanguage } from "@/i18n/LanguageContext";
import NotFound from "./NotFound";

export default function Job() {
  const { slug } = useParams();
  const { t, locale } = useLanguage();
  const vacancy = jobs.find(item => item.slug === slug);
  const job = vacancy?.content[locale];
  useEffect(() => {
    if (job) document.title = job.title + " | NEVONA";
  }, [job]);
  if (!vacancy || !job) return <NotFound />;
  return (
    <>
      <Navbar />
      <main className="section-padding sections-animated-bg">
        <div className="container mx-auto">
          <a href="/#careers" className="text-sm text-primary hover:underline">← {t("jobs.back")}</a>
          <article lang={locale === "kr" ? "ko" : locale}>
            <header className="mb-16 mt-8 text-center">
              <span className="text-xs font-medium uppercase tracking-widest text-primary">{t("nav.careers")}</span>
              <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">{job.title}</h1>
              <p className="mt-4">{job.location} · {job.openings}</p>
              <p className="mt-2 text-muted-foreground">{job.salary}</p>
            </header>
            <p className="mb-8 max-w-3xl leading-7">{job.intro}</p>
            <div className="grid items-start gap-6 lg:grid-cols-3">
              {job.sections.map(section => (
                <section key={section.title} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <h2 className="font-display text-2xl font-semibold">{section.title}</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 marker:text-primary">
                    {section.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              ))}
            </div>
            <section className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-8">
              {vacancy.open ? <>
                <h2 className="font-display text-2xl font-semibold">{t("jobs.howToApply")}</h2>
                <p className="mt-3 max-w-3xl leading-7">{job.applyText}</p>
                <p className="my-4 max-w-3xl leading-7">{job.closing}</p>
                <a href={vacancy.applyUrl} target="_blank" rel="noopener noreferrer" className="gradient-bg inline-block rounded-lg px-5 py-3 font-semibold text-primary-foreground">{t("jobs.apply")}</a>
              </> : <p>{t("jobs.closed")}</p>}
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
