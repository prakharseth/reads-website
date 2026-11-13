import { Link } from "@/lib/router";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type ReadsPost } from "@/lib/reads-posts";
import type { Story } from "@/lib/site";
import { SafeImage } from "@/components/ui/safe-image";

/** A news or event entry: photograph beside its tag, heading and short description. */
export function ItemCard({
  tag,
  title,
  d,
  photo,
  photoAlt,
}: {
  tag: string;
  title: string;
  d: string;
  photo: string;
  photoAlt: string;
}) {
  return (
    <article className="grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-[minmax(0,17rem)_1fr]">
      <SafeImage
        src={photo}
        alt={photoAlt}
        loading="lazy"
        decoding="async"
        className="h-full min-h-[11rem] w-full object-cover bg-muted/30"
      />
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{tag}</p>
        <h3 className="mt-2 font-display text-xl font-extrabold leading-snug sm:text-2xl">{title}</h3>
        <p className="mt-2.5 leading-relaxed text-muted-foreground">{d}</p>
      </div>
    </article>
  );
}

/** A story card that opens its own page. */
export function StoryCard({ story }: { story: Story }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border bg-card">
      <SafeImage
        src={`/images/stories/${story.slug}.jpg`}
        alt={story.title}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover bg-muted/30"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{story.byline}</p>
        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug">{story.title}</h3>
        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted-foreground">{story.d}</p>
        <Link
          to="/news/stories/$slug"
          params={{ slug: story.slug }}
          className="mt-5 inline-flex items-center gap-2 border-t pt-4 text-sm font-semibold text-primary"
        >
          Read the story
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/** A dated article that opens on this site. */
export function PostCard({ post, tag }: { post: ReadsPost; tag?: string }) {
  return (
    <Link
      to="/news/articles/$slug"
      params={{ slug: post.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg"
    >
      <div className="overflow-hidden bg-muted/30">
        <SafeImage
          src={post.photo ?? "/images/hero/hero-slide-5-community.jpg"}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {tag ? `${tag} · ` : ""}
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug">{post.title}</h3>
        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted-foreground">{post.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-t pt-4 text-sm font-semibold text-primary">
          Read more <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
