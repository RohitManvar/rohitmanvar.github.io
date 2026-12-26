"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDot } from "@/components/site/arrow-dot";
import { FilterBar, NothingFound } from "@/components/site/filter-bar";
import { wrap } from "@/components/site/styles";
import type { PostSummary } from "@/data/posts";
import { PostArt } from "./post-art";

export function PostsBrowser({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const words = query.trim().toLowerCase();
  const found = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [p.title, p.summary, ...p.tags].join(" ").toLowerCase().includes(words),
  );

  return (
    <main>
      <FilterBar
        title="Blog"
        intro="Thoughts on software development, data engineering, and life."
        searchLabel="Search posts"
        query={query}
        onQuery={setQuery}
        categories={Array.from(new Set(posts.map((p) => p.category)))}
        category={category}
        onCategory={setCategory}
      />
      <section aria-label="Posts" style={{ ...wrap, paddingBottom: 40 }}>
        {found.map((post) => (
          <article
            key={post.slug}
            style={{
              borderTop: "1px solid #D5D9E2",
              padding: "40px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "28px 56px",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "0 1 300px" }}>
              <PostArt slug={post.slug} title={post.title} />
            </div>
            <div style={{ flex: "1 1 420px", minWidth: "min(100%, 280px)" }}>
              <p style={{ margin: "0 0 10px", fontSize: 16, color: "#5C6270" }}>
                {post.date}, {post.category}
              </p>
              <h2
                style={{
                  margin: "0 0 14px",
                  fontSize: "clamp(1.6rem, 2.6vw, 2.25rem)",
                  lineHeight: 1.15,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  textWrap: "balance",
                }}
              >
                <Link className="post-title plain" href={post.href}>
                  {post.title}
                </Link>
              </h2>
              <p style={{ margin: "0 0 20px", maxWidth: "38em", textWrap: "pretty" }}>{post.summary}</p>
              <Link
                className="visit"
                href={post.href}
                aria-label={`Read ${post.title}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 14, fontWeight: 600 }}
              >
                <ArrowDot />
                Read the post
              </Link>
            </div>
          </article>
        ))}
      </section>
      {found.length === 0 && (
        <NothingFound
          onClear={() => {
            setQuery("");
            setCategory("All");
          }}
        />
      )}
    </main>
  );
}
