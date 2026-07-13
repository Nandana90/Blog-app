import { getPost } from "@/lib/getPosts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogPage({ params }) {
  const { id } = await params;

  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <main className="blog-page">
      <div className="blog-page-container">
        <Link href="/" className="back-link">
          ← Back
        </Link>

        <div className="blog-post">
          <span className="blog-post-author">
            Written by {post.author}
          </span>

          <h1 className="blog-post-title">
            {post.title}
          </h1>

          <p className="blog-post-content">
            {post.content}
          </p>
        </div>
      </div>
    </main>
  );
}