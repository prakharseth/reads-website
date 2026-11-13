import type { Metadata } from "next";
import View from "@/views/news-articles-slug";
import { allPosts, findPost } from "@/lib/reads-posts";

// Only the articles listed below exist; any other address shows the site's not-found page.
export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  const title = post ? `${post.title} — READS` : "Article unavailable — READS";
  const description = post?.summary ?? "News and project updates from READS in Northern Chhattisgarh.";
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url: `/news/articles/${slug}` },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: `/news/articles/${slug}` },
  };
}

export default function Page() {
  return <View />;
}
