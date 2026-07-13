import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* Hero */}

      <section className="about-hero">

        <span className="about-tag">
          About NextBlog
        </span>

        <h1>
          A place where developers
          <br />
          learn and grow.
        </h1>

        <p>
          NextBlog is a modern blogging platform built with Next.js.
          Our mission is to make learning web development simple,
          practical, and enjoyable for everyone.
        </p>

      </section>

      {/* Mission */}

      <section className="about-section">

        <div className="about-card">

          <h2>🎯 Our Mission</h2>

          <p>
            We believe learning should be accessible to everyone.
            That's why we publish easy-to-understand tutorials,
            project guides, and articles on modern web technologies.
          </p>

        </div>

        <div className="about-card">

          <h2>🚀 What You'll Learn</h2>

          <ul>

            <li>HTML & CSS</li>

            <li>JavaScript</li>

            <li>React.js</li>

            <li>Next.js</li>

            <li>Firebase</li>

            <li>REST APIs</li>

            <li>Projects & Best Practices</li>

          </ul>

        </div>

      </section>

      {/* Features */}

      <section className="about-features">

        <h2>Why Choose NextBlog?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📚 Beginner Friendly</h3>
            <p>Simple tutorials for every learner.</p>
          </div>

          <div className="feature-card">
            <h3>💻 Real Projects</h3>
            <p>Build practical applications step by step.</p>
          </div>

          <div className="feature-card">
            <h3>🌎 Community Driven</h3>
            <p>Learn from developers around the world.</p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="about-cta">

        <h2>Ready to Explore?</h2>

        <p>
          Read our latest articles and start learning today.
        </p>

        <Link href="/blog" className="primary-btn">
          Explore Blogs
        </Link>

      </section>

    </main>
  );
}