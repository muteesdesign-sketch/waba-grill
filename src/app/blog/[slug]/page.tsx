import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/sections/Banner";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { PreFooter } from "@/components/sections/PreFooter";
import { posts } from "@/data/blog";
import { distressStyle } from "@/lib/distress";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) {
    return {
      title: "Story not found — WaBa Grill",
    };
  }

  return {
    title: `${post.title} — WaBa Grill`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter((entry) => entry.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen w-full bg-white">
      <Banner />
      <Nav />

      <main>
        <article>
          <section className="px-5 py-12 lg:px-10 lg:py-16">
            <div className="mx-auto max-w-[1180px]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand-accent"
              >
                ← Back to blog
              </Link>

              <div className="mt-5 overflow-hidden rounded-[30px] bg-bone">
                <div className="relative h-[300px] w-full overflow-hidden lg:h-[480px]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink shadow-sm">
                    {post.category}
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-8 max-w-[760px]">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-accent">
                  {post.date}
                </p>
                <h1
                  className="mt-3 font-display text-[42px] uppercase leading-[0.9] text-ink lg:text-[68px]"
                  style={distressStyle}
                >
                  {post.title}
                </h1>
                <div className="mt-5 flex items-center gap-3 text-sm font-medium text-ink/60">
                  <span>{post.readTime}</span>
                  <span>•</span>
                  <span>{post.category}</span>
                </div>
                <div className="mt-8 space-y-8 text-lg leading-8 text-ink/80">
                  {post.content.map((section) => (
                    <section key={section.heading}>
                      <h2 className="mb-4 font-display text-[28px] uppercase leading-none text-ink lg:text-[38px]">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="mt-3">
                          {paragraph}
                        </p>
                      ))}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {relatedPosts.length > 0 && (
            <section className="bg-bone px-5 pb-20 lg:px-10 lg:pb-24">
              <div className="mx-auto max-w-[1180px]">
                <h2 className="font-display text-[36px] uppercase leading-none text-ink lg:text-[48px]">
                  More stories
                </h2>

                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {relatedPosts.map((related) => (
                    <article
                      key={related.slug}
                      className="group overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <Link href={`/blog/${related.slug}`} className="block">
                        <div className="relative h-56 overflow-hidden">
                          <Image
                            src={related.image}
                            alt={related.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink">
                            {related.category}
                          </span>
                        </div>
                        <div className="p-5">
                          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-accent">
                            {related.date}
                          </p>
                          <h3 className="mt-3 font-display text-[30px] uppercase leading-none text-ink">
                            {related.title}
                          </h3>
                          <p className="mt-3 text-base leading-7 text-ink/70">
                            {related.excerpt}
                          </p>
                          <div className="mt-4 flex items-center justify-between text-sm font-semibold text-ink">
                            <span>{related.readTime}</span>
                            <span aria-hidden>Read more →</span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
        </article>
      </main>

      <PreFooter />
      <Footer />
    </div>
  );
}
