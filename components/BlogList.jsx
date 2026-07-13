"use client";

import { useState } from "react";
import BlogCard from "@/components/BlogCard";
import SearchBar from "@/components/SearchBar";

export default function BlogList({ posts }) {
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((post) => {
    const keyword = search.toLowerCase();

    return (
      post.title.toLowerCase().includes(keyword) ||
      post.author.toLowerCase().includes(keyword)
    );
  });

  return (
    <main className="homepage">

      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-badge">
            🚀 Modern Blogging Platform
          </span>

          <h1 className="hero-title">
            Discover.
            <br />
            Read.
            <br />
            Inspire.
          </h1>

          <p className="hero-description">
            Explore articles written by passionate developers and creators.
            Learn modern technologies, discover ideas, and improve your skills.
          </p>

          <div className="hero-search">
            <SearchBar
              search={search}
              setSearch={setSearch}
            />
          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats-section">

        <div className="stat-card">
          <h2>{posts.length}</h2>
          <p>Total Articles</p>
        </div>

        <div className="stat-card">
          <h2>{new Set(posts.map(post => post.author)).size}</h2>
          <p>Authors</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Free Reading</p>
        </div>

      </section>

      {/* FEATURED */}

      <section className="featured">

        <div className="section-heading">

          <span>Editor's Choice</span>

          <h2>Featured Articles</h2>

          <p>
            Start with some of our most popular posts.
          </p>

        </div>

        <div className="featured-grid">

          {filteredPosts.slice(0, 3).map((post) => (
            <BlogCard
              key={post.id}
              post={post}
            />
          ))}

        </div>

      </section>

      {/* LATEST */}

      <section className="blogs">

        <div className="section-heading">

          <span>Latest</span>

          <h2>All Articles</h2>

          <p>
            Browse our complete collection.
          </p>

        </div>

        {filteredPosts.length > 0 ? (

          <div className="blog-grid">

            {filteredPosts.map((post) => (

              <BlogCard
                key={post.id}
                post={post}
              />

            ))}

          </div>

        ) : (

          <div className="empty">

            <h2>No Articles Found</h2>

            <p>
              Try searching with another keyword.
            </p>

          </div>

        )}

      </section>

      {/* CTA */}
s
      <section className="cta">

        <div className="cta-box">

          <h2>
            Start Reading Today
          </h2>

          <p>
            New articles are published regularly by our amazing authors.
          </p>

          <button className="primary-btn">
            Explore Blogs
          </button>

        </div>

      </section>

    </main>
  );
}