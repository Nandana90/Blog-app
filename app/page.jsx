import Link from "next/link";

export default function Home() {
  return (
    <main>

      <section className="landing">

        <div className="landing-content">

          <span className="landing-tag">
            🚀 Welcome to NextBlog
          </span>

          <h1>
            Learn Modern
            <br />
            Web Development
          </h1>

          <p>
            Read tutorials on React, Next.js, JavaScript,
            Firebase and much more.
          </p>

          <div className="landing-buttons">

            <Link href="/blog" className="primary-btn">
              Explore Blogs
            </Link>

            <Link href="/about" className="secondary-btn">
              Learn More
            </Link>

          </div>

        </div>

      </section>

      <section className="home-stats">

        <div className="stat-box">
          <h2>500+</h2>
          <p>Articles</p>
        </div>

        <div className="stat-box">
          <h2>50+</h2>
          <p>Authors</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Free Content</p>
        </div>

      </section>

      <section className="home-features">

        <h2>Why Choose NextBlog?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🚀 Learn Fast</h3>
            <p>Easy tutorials for everyone.</p>
          </div>

          <div className="feature-card">
            <h3>📚 Projects</h3>
            <p>Build real applications.</p>
          </div>

          <div className="feature-card">
            <h3>💡 Modern Tech</h3>
            <p>React, Next.js, Firebase and more.</p>
          </div>

        </div>

      </section>

      <section className="home-cta">

        <h2>Start Reading Today</h2>

        <p>
          Discover hundreds of articles from developers.
        </p>

        <Link href="/blog" className="primary-btn">
          Explore Blogs
        </Link>

      </section>

    </main>
  );
}