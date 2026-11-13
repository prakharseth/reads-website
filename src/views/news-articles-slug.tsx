"use client";

import { createFileRoute, Link, notFound } from "@/lib/router";
import { ArrowLeft } from "lucide-react";
import { EditorialIntro, PageBreadcrumb, Section, SectionHeading } from "@/components/layout/Page";
import { SiteShell } from "@/components/layout/SiteShell";
import { PostCard } from "@/components/layout/NewsItems";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { allPosts, findPost, formatPostDate } from "@/lib/reads-posts";
import { newsEvents, newsLatest } from "@/lib/site";

export const Route = createFileRoute("/news_/articles/$slug")({
  beforeLoad: ({ params }) => { if (!findPost(params.slug)) throw notFound(); },
  head: ({ params }) => {
    const post = findPost(params.slug);
    const title = post ? `${post.title} — READS` : "Article unavailable — READS";
    const description = post?.summary ?? "News and project updates from READS in Northern Chhattisgarh.";
    return {
      meta: [
        { title }, { name: "description", content: description },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
        ...(!post ? [{ name: "robots", content: "noindex" }] : []),
      ],
      links: [{ rel: "canonical", href: `/news/articles/${params.slug}` }],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const post = findPost(slug);
  if (!post) return <ArticleNotFound />;
  const section = post.kind === "news" ? newsLatest : newsEvents;
  const related = allPosts.filter((p) => p.kind === post.kind && p.slug !== slug).slice(0, 3);
  return (
    <SiteShell>
      <PageBreadcrumb parent={{ label: section.label, to: section.to }} current="Article" />
      <EditorialIntro eyebrow={section.label} titleLead={post.title} intro={formatPostDate(post.date)} />
      <Section>
        <article className="mx-auto max-w-3xl">
          {post.photo && <SafeImage src={post.photo} alt={post.title} loading="eager" decoding="async" className="mb-10 max-h-[36rem] w-full rounded-lg object-contain bg-muted/30" />}
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {post.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
          <Button asChild variant="outline" className="mt-10">
            <Link to={section.to}><ArrowLeft /> {section.label}</Link>
          </Button>
        </article>
      </Section>
      <Section tinted>
        <SectionHeading eyebrow={section.label} title="More from READS." />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">{related.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}</ul>
      </Section>
    </SiteShell>
  );
}

function ArticleNotFound() {
  return <SiteShell><Section><h1 className="text-3xl font-bold">Article not found</h1><Button asChild variant="outline" className="mt-6"><Link to="/news"><ArrowLeft /> News &amp; Events</Link></Button></Section></SiteShell>;
}

/** Next.js entry: renders this page's component. */
export default function RouteView() {
  const View = Route.options.component;
  return <View />;
}
