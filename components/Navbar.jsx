import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-container">

        <Link href="/" className="navbar-logo">
          ✍️ NextBlog
        </Link>

        <div className="navbar-links">

          <Link href="/">Home</Link>

          <Link href="/blog">Blogs</Link>

          <Link href="/about">About</Link>

        </div>

      </div>

    </nav>
  );
}s