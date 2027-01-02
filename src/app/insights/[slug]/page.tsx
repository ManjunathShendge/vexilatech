import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import type { PostBlock } from "@/content/types";
import { site } from "@/config/site";
import { articleSchema, JsonLd } from "@/lib/schema";
import { formatDate, pageMeta } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PostThumb } from "@/components/blog/PostThumb";
import { PostCard } from "@/components/blog/PostCard";
import { FinalCTA } from "@/components/home/FinalCTA";

const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const meta = pageMeta({ title: p.seo?.title ?? p.title, description: p.seo?.description ?? p.excerpt, path: `/insights/${p.slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, authors: [site.founder.name] } };
}

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Block({ b }: { b: PostBlock }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "h2":
      return <h2 id={slugify(b.text)}>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote>{b.text}</blockquote>;
    case "code":
      return (
        <pre aria-label={`${b.lang} code example`}>
          <code>{b.code}</code>
        </pre>
      );
  }
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const toc = post.body.filter((b): b is Extract<PostBlock, { type: "h2" }> => b.type === "h2");
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={articleSchema({ title: post.title, excerpt: post.excerpt, date: post.date, updated: post.updated, href: `/insights/${post.slug}` })} />
      <article>
        <header className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-40">
          <div aria-hidden className="intro-fade pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_60%_at_50%_10%,#000,transparent)]" />
            <div className="absolute left-1/2 top-0 h-[36rem] w-[46rem] -translate-x-1/2 animate-beam bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.18),rgba(139,92,246,0.05)_45%,transparent_72%)]" />
            <div className="absolute left-1/2 top-0 h-72 w-px -translate-x-1/2 bg-gradient-to-b from-white/50 via-lavender/30 to-transparent" />
            <div className="noise absolute inset-0" />
          </div>
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Insights", href: "/insights" },
                { name: post.title, href: `/insights/${post.slug}` },
              ]}
            />
            <div className="mx-auto max-w-3xl">
              <p className="intro-rise flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                <span className="text-lavender">{post.category}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && (
                  <>
                    <span aria-hidden>·</span>
                    <span>
                      Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                    </span>
                  </>
                )}
                <span aria-hidden>·</span>
                <span>{post.readingMinutes} min read</span>
              </p>
              <h1 className="intro-rise mt-5 text-gradient text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.04em]" style={{ "--d": "80ms" } as React.CSSProperties}>
                {post.title}
              </h1>
              <p className="intro-rise mt-6 text-xl leading-relaxed text-text-2" style={{ "--d": "160ms" } as React.CSSProperties}>
                {post.excerpt}
              </p>
              <p className="mt-6 text-sm text-muted">
                By{" "}
                <Link href="/about" className="text-text hover:text-lavender">
                  {site.founder.name}
                </Link>
              </p>
            </div>
          </div>
        </header>
        <div className="container-x">
          <div className="relative mx-auto aspect-[21/9] max-w-5xl overflow-hidden rounded-[1.25rem] border border-line">
            <PostThumb motif={post.motif} />
          </div>
        </div>
        <div className="container-x py-16 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_14rem]">
            <div className="prose-v max-w-3xl">
              {post.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>
            {toc.length > 0 && (
              <nav aria-label="On this page" className="order-first hidden lg:order-none lg:block">
                <div className="sticky top-28">
                  <p className="eyebrow mb-4">On this page</p>
                  <ul className="flex flex-col gap-2 border-l border-line text-sm">
                    {toc.map((h) => (
                      <li key={h.text}>
                        <a href={`#${slugify(h.text)}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-text-2 hover:border-lavender hover:text-text">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            )}
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="border-t border-line/60 py-20">
          <div className="container-x">
            <p className="eyebrow mb-10">Keep reading</p>
            <div className="grid gap-10 md:grid-cols-2 md:gap-6">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} headingLevel="h2" />
              ))}
            </div>
          </div>
        </section>
      )}
      <FinalCTA />
    </>
  );
}
