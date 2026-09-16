import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { practice, blogPosts, doctors } from "@/lib/site-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { RichParagraph } from "@/components/RichText";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const author = doctors.find((d) => d.slug === post.authorSlug);
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: practice.name },
    mainEntityOfPage: `${practice.domain}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <article>
        <div className="border-b border-brand-100 bg-brand-50">
          <Container className="py-12 sm:py-16">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Blog
            </Link>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-600">
              {post.category}
            </p>
            <h1 className="mt-2 max-w-3xl text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-brand-600">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </Container>
        </div>

        <div className="relative mx-auto aspect-[21/9] w-full max-w-5xl">
          <Image
            src={post.coverImage}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <Section containerClassName="max-w-3xl">
          <div className="prose-body">
            {post.content.map((paragraph, i) => (
              <RichParagraph key={i} text={paragraph} />
            ))}
          </div>

          {author && (
            <div className="mt-12 flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                <Image src={author.photo} alt={author.name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-500">
                  Written by
                </p>
                <p className="font-semibold text-brand-950">
                  {author.name}, {author.credentials}
                </p>
                <p className="text-sm text-brand-600">{author.role}</p>
              </div>
            </div>
          )}
        </Section>

        <Section className="bg-brand-50">
          <h2 className="text-2xl font-bold text-brand-950">More From the Blog</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                  <Image src={p.coverImage} alt="" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-950 group-hover:text-brand-700">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-brand-500">{formatDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/contact#request-appointment" variant="primary">
              Schedule an Appointment
            </ButtonLink>
          </div>
        </Section>
      </article>
    </>
  );
}
