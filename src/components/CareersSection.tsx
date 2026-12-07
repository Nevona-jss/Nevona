import { ArrowRight } from "lucide-react";
import jobs from "@/data/jobs.json";
import { useLanguage } from "@/i18n/LanguageContext";

export default function CareersSection() {
  const { t, locale } = useLanguage();
  const openings = jobs.filter(job => job.open);
  return (
    <section lang={locale === "kr" ? "ko" : locale} id="careers" className="section-padding relative scroll-mt-20">
      <div className="container mx-auto">
        <header className="mb-16 text-center">
          <span className="text-xs font-medium tracking-widest text-primary uppercase">
            {t("jobs.label")}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            {t("nav.careers")}
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {openings.length === 0 && <p>{t("jobs.empty")}</p>}
          {openings.map(job => (
            <a key={job.slug} href={`/careers/${job.slug}/`} className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:outline-primary">
              <h3 className="font-display text-2xl font-bold">{job.content[locale].title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{job.content[locale].location} · {job.content[locale].openings}</p>
              <p className="my-4">{job.content[locale].summary}</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">{t("jobs.view")} <ArrowRight size={16} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
