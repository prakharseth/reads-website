import { Eyebrow, FocusBreadcrumb, PageIntroduction, PillarAside, RelatedFocusAreas, Section, type RelatedArea } from "./Page";
import { SiteShell } from "./SiteShell";
import { SafeImage } from "@/components/ui/safe-image";

type FocusDetailContent = {
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the introduction photo strip. */
  imagePosition?: string;
  focus: { title: string; intro: string; photo: string; photoAlt: string; label: string; description: string };
  work: { title: string; intro: string; items: readonly { title: string; description: string; photo: string; photoAlt: string }[] };
  related: { title: string; areas: readonly RelatedArea[] };
};

export function FocusDetail({ page }: { page: FocusDetailContent }) {
  return (
    <SiteShell>
      <FocusBreadcrumb current={page.name} />
      <PageIntroduction eyebrow={page.eyebrow} title={page.title} intro={page.intro} aside={<PillarAside current={page.name} />} />
      <Section id="our-focus">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Our Focus</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{page.focus.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.focus.intro}</p>
            <div className="mt-8 border-l-2 border-accent pl-6">
              <h3 className="text-xl font-bold">{page.focus.label}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{page.focus.description}</p>
            </div>
          </div>
          <SafeImage src={page.focus.photo} alt={page.focus.photoAlt} loading="eager" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover bg-muted/30" />
        </div>
      </Section>
      <Section id="our-work" tinted>
        <div className="max-w-3xl">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{page.work.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.work.intro}</p>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {page.work.items.map((item, i) => (
            <li key={item.title} className="flex flex-col overflow-hidden rounded-lg border bg-card">
              <SafeImage src={item.photo} alt={item.photoAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover bg-muted/30" />
              <div className="flex-1 p-6">
                <span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <RelatedFocusAreas title={page.related.title} areas={page.related.areas} />
    </SiteShell>
  );
}