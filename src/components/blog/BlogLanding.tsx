"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { posts } from "@/data/blog";

const tabOptions = [
  { label: "News", value: "news" },
  { label: "Blog", value: "blog" },
] as const;

function formatDate(dateText: string) {
  const date = new Date(dateText);
  if (Number.isNaN(date.getTime())) return dateText;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function BlogLanding() {
  const [activeTab, setActiveTab] = useState<(typeof tabOptions)[number]["value"]>("news");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryOptions = useMemo(
    () => [
      "All",
      ...new Set(
        posts
          .filter((post) => post.kind === activeTab)
          .map((post) => post.category),
      ),
    ],
    [activeTab],
  );

  const filteredPosts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    const matches = posts.filter((post) => {
      const matchesTab = post.kind === activeTab;
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const haystack = [post.title, post.excerpt, post.category].join(" ").toLowerCase();
      const matchesSearch = !normalized || haystack.includes(normalized);
      return matchesTab && matchesCategory && matchesSearch;
    });

    return [...matches].sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortBy === "Oldest" ? timeA - timeB : timeB - timeA;
    });
  }, [activeTab, searchQuery, selectedCategory, sortBy]);

  const featured = filteredPosts[0];
  const remaining = filteredPosts.slice(1);

  return (
    <div className="bg-[#f4f1ee] px-4 py-8 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="rounded-[32px] border border-black/5 bg-white p-5 shadow-[0_18px_45px_rgba(17,17,17,0.04)] lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-script text-[32px] leading-none text-brand lg:text-[38px]">
                Fresh stories
              </p>
              <h1 className="mt-2 font-display text-[42px] uppercase leading-[0.9] text-ink lg:text-[72px]">
                {activeTab === "news" ? "News" : "Blog"}
              </h1>
            </div>

            <div className="flex w-full max-w-xl flex-col gap-3 lg:justify-end">
              <div className="flex justify-end">
                <div className="flex items-center rounded-full border border-stroke bg-paper p-1 shadow-sm">
                  {tabOptions.map((tab) => {
                    const isActive = activeTab === tab.value;

                    return (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.value);
                          setSelectedCategory("All");
                          setSearchQuery("");
                        }}
                        className={[
                          "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-ink text-paper shadow-sm"
                            : "text-ink hover:bg-stone-100",
                        ].join(" ")}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-end">
                <label className="relative block flex-1 sm:max-w-[280px]">
                  <span className="sr-only">Search stories</span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search stories"
                    className="w-full rounded-full border border-black/10 bg-bone px-4 py-3 text-sm text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none"
                  />
                </label>

                <label className="relative block">
                  <span className="sr-only">Sort stories</span>
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="appearance-none rounded-full border border-black/10 bg-white px-4 py-3 pr-9 text-sm font-medium text-ink focus:border-brand focus:outline-none"
                  >
                    <option>Newest</option>
                    <option>Oldest</option>
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink/70">
                    ▾
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {categoryOptions.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.08em] transition ${
                  selectedCategory === category
                    ? "bg-brand text-white shadow-[0_10px_18px_rgba(237,28,35,0.22)]"
                    : "bg-bone text-ink/70 hover:bg-[#e8e5e1]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {featured ? (
            <>
              <article className="mt-8 overflow-hidden rounded-[28px] border border-black/5 bg-bone shadow-[0_12px_30px_rgba(17,17,17,0.05)]">
                <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="relative min-h-[320px] lg:min-h-[440px]">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-ink shadow-sm">
                      {featured.category}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-5 lg:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                      {formatDate(featured.date)}
                    </p>
                    <h2 className="mt-3 font-display text-[34px] uppercase leading-[0.92] text-ink lg:text-[52px]">
                      {featured.title}
                    </h2>
                    <p className="mt-4 text-base leading-7 text-ink/75 lg:text-lg">
                      {featured.excerpt}
                    </p>
                    <div className="mt-5 flex items-center gap-3 text-sm text-ink/60">
                      <span>{featured.readTime}</span>
                      <span aria-hidden>•</span>
                      <span>{featured.category}</span>
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/blog/${featured.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-brand-accent"
                      >
                        Read story
                        <span aria-hidden>→</span>
                      </Link>
                      <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-ink transition hover:text-brand"
                      >
                        See all stories
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              <div className="mt-10">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="font-display text-[32px] uppercase leading-none text-ink lg:text-[42px]">
                    Latest Articles
                  </h2>
                  <p className="text-sm font-medium uppercase tracking-[0.12em] text-ink/50">
                    {filteredPosts.length} stories
                  </p>
                </div>

                {remaining.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {remaining.map((post) => (
                      <article
                        key={post.slug}
                        className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_8px_18px_rgba(17,17,17,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_30px_rgba(17,17,17,0.08)]"
                      >
                        <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                          <div className="relative h-60 overflow-hidden">
                            <Image
                              src={post.image}
                              alt={post.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                              {post.category}
                            </span>
                          </div>
                        </Link>

                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                            {formatDate(post.date)}
                          </p>
                          <Link href={`/blog/${post.slug}`} className="mt-3 block">
                            <h3 className="font-display text-[30px] uppercase leading-[0.9] text-ink">
                              {post.title}
                            </h3>
                          </Link>
                          <p className="mt-3 text-base leading-7 text-ink/70">{post.excerpt}</p>
                          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                            <div className="flex items-center gap-2 text-sm text-ink/60">
                              <span>{post.readTime}</span>
                            </div>
                            <Link
                              href={`/blog/${post.slug}`}
                              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-ink transition hover:text-brand"
                            >
                              Read more
                              <span aria-hidden>→</span>
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[24px] border border-dashed border-black/15 bg-white p-8 text-center">
                    <p className="font-display text-[28px] uppercase text-ink">No stories match that filter.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setSearchQuery("");
                      }}
                      className="mt-4 rounded-full bg-brand px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="mt-8 rounded-[24px] border border-dashed border-black/15 bg-white p-8 text-center">
              <p className="font-display text-[30px] uppercase text-ink">No stories found</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 rounded-full bg-brand px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
