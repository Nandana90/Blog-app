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
    <main>
       <section className="hero">

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-800 py-28">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#60a5fa20,transparent_40%)]"></div>

          <div className="relative max-w-6xl mx-auto px-6 text-center">

            <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur text-blue-200 border border-white/20">
              🚀 Next Blog Platform
            </span>

            <h1 className="mt-8 text-3xl md:text-7xl font-black text-white leading-tight tracking-tight">
              Write ideas that matter.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              A modern blogging space where developers, creators, and learners share knowledge, ideas, and stories that inspire growth.
            </p>

            <div className="mt-12 flex justify-center">
              <div className="rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 px-10 py-6">

                <h2 className="text-3xl font-bold text-white">
                  {posts.length}
                </h2>

                <p className="text-slate-300 mt-2">
                  Published Articles
                </p>

              </div>
            </div>

          </div>
        </section>

        {/* CONTENT */}
        <section className="max-w-7xl mx-auto px-6 py-20">

          {/* HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-14">

            <div>

              <p className="uppercase tracking-widest text-blue-600 font-semibold">
                Discover
              </p>

              <h2 className="mt-3 text-4xl md:text-3xl font-black text-slate-800 tracking-tight">
                Latest stories
              </h2>

              <p className="mt-4 text-slate-500 text-lg leading-relaxed max-w-xl">
                Explore fresh insights, tutorials, and thoughts from developers and creators around the world.
              </p>

            </div>

            <div className="w-full md:w-96">
              <SearchBar search={search} setSearch={setSearch} />
            </div>

          </div>

          {/* GRID */}
          {filteredPosts.length > 0 ? (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}

            </div>
          ) : (
            <div className="text-center py-24">

              <h2 className="text-3xl font-bold text-slate-700">
                No articles found
              </h2>

              <p className="text-slate-500 mt-2">
                Try adjusting your search or explore all posts.
              </p>

            </div>
          )}

      </section>

    </section>
    </main>
  );
}