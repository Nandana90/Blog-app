import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <Link href={`/blog/${post.id}`} className="blog-card-link">
      <article className="blog-card">

        <div className="blog-header">
          <span className="blog-category">Blog</span>
        </div>

        <div className="blog-content">

          <h2 className="blog-title">
            {post.title}
          </h2>

          <p className="blog-text">
            {post.content.slice(0, 120)}...
          </p>

        </div>

        <div className="blog-footer">

          <div className="blog-author">

            <div className="author-avatar">
              {post.author.charAt(0).toUpperCase()}
            </div>

            <div className="author-details">
              <h4>{post.author}</h4>
              <span>Author</span>
            </div>

          </div>

          <span className="blog-read">
            Read →
          </span>

        </div>

      </article>
    </Link>
  );
}