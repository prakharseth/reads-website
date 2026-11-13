import type { Metadata } from "next";
import View from "@/views/news-stories-slug";
import { stories } from "@/lib/site";

// Only the stories listed below exist; any other address shows the site's not-found page.
export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  const title = story ? `${story.title} — READS` : "Story — READS";
  const description =
    story?.d ?? "Accounts from the farming families, collectives and villages READS works alongside.";
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url: `/news/stories/${slug}` },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `/news/stories/${slug}` },
  };
}

export default function Page() {
  return <View />;
}
