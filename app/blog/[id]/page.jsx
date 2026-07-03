import { getPost } from "@/lib/getPosts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogPage(context) {
  const params = await context.params;
  const id = params?.id;

  if (!id) return notFound();

  const post = await getPost(id);

  if (!post) return notFound();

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