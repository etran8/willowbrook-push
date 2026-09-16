import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { practice, blogPosts } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata = pageMetadata({
  title: "Blog",
  description: `Dental health tips, treatment guides, and practice news from the team at ${practice.name}.`,
  path: "/blog",
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero
        eyebrow="Willowbrook Blog"
        title="Dental Health Tips & Practice News"
        description="Straightforward advice from our dentists — no scare tactics, just what actually helps."
      />

      <Section>
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid grid-cols-1 gap-8 overflow-hidden rounded-xl2 border border-brand-100 bg-white shadow-card lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <Image
              src={featured.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              {featured.category}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-brand-950 group-hover:text-brand-700 sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-brand-700">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-4 text-sm text-brand-500">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                {featured.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {formatDate(featured.date)}
              </span>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-coral-700">
              Read the article
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.coverImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {post.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-brand-950 group-hover:text-brand-700">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-brand-700">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-brand-500">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
