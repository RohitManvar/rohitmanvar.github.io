"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PostArt } from "@/components/blog/post-art";
import { h2, pill, sectionPad } from "@/components/site/styles";
import type { PostSummary } from "@/data/posts";

const round: CSSProperties = {
  width: 48,
  height: 48,
  borderRadius: "50%",
  border: 0,
  background: "#ECEEF3",
  color: "#15171C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

function Chevron({ d }: { d: string }) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function LatestPosts({ posts }: { posts: PostSummary[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  // The arrows only make sense when there are more cards than fit.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const check = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    const watch = new ResizeObserver(check);
    check();
    watch.observe(el);
    return () => watch.disconnect();
  }, [posts.length]);

  const slide = (dir: 1 | -1) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.current?.scrollBy({ left: dir * 344, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section id="blog" style={sectionPad}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px 24px",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 40,
        }}
      >
        <h2 style={h2}>Latest blogs</h2>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {scrolls && (
            <>
              <button
                type="button"
                className="pill"
                aria-label="Previous blogs"
                onClick={() => slide(-1)}
                style={round}
              >
                <Chevron d="M12 4l-6 6 6 6" />
              </button>
              <button type="button" className="pill" aria-label="More blogs" onClick={() => slide(1)} style={round}>
                <Chevron d="M8 4l6 6-6 6" />
              </button>
            </>
          )}
          <Link className="pill" href="/blog/" style={pill}>
            View all blogs
          </Link>
        </div>
      </div>
      <div
        ref={strip}
        tabIndex={0}
        role="group"
        aria-label="Blog posts"
        style={{ display: "flex", gap: 24, overflowX: "auto", scrollSnapType: "x proximity", paddingBottom: 20 }}
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            className="post"
            href={post.href}
            style={{
              flex: "1 0 min(320px, 82vw)",
              maxWidth: 440,
              scrollSnapAlign: "start",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <PostArt slug={post.slug} title={post.title} />
            <h3
              style={{
                margin: "4px 0 0",
                fontSize: 22,
                lineHeight: 1.25,
                fontWeight: 600,
                letterSpacing: "-0.015em",
                textWrap: "pretty",
              }}
            >
              {post.title}
            </h3>
            <p style={{ margin: 0, fontSize: 16, color: "#5C6270" }}>
              {[post.date, post.tags[0]].filter(Boolean).join(", ")}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
