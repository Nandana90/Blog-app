import Link from "next/link";

export default function Home() {
  return (
    <main className="home-page">

      <section className="hero">

        <h1>Welcome to NextBlog</h1>

        <p>
          Discover articles written by developers and creators.
        </p>

        <Link href="/blog" className="hero-btn">
          Explore Blogs
        </Link>

      </section>

    </main>
  );
}