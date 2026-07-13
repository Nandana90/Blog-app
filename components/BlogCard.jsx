import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <Link href={`/blog/${post.id}`} className="blog-card-link">
      <article className="blog-card">

        {/* Category */}
        <div className="blog-card-top">
          <span className="blog-category">
            Technology
          </span>

          <span className="blog-date">
            {new Date(Number(post.createdAt) * 1000).toLocaleDateString()}
          </span>
        </div>

        {/* Title */}
        <h2 className="blog-title">
          {post.title}
        </h2>

        {/* Description */}
        <p className="blog-text">
          {post.content.length > 140
            ? `${post.content.slice(0, 140)}...`
            : post.content}
        </p>

        {/* Divider */}
        <div className="blog-divider"></div>

        {/* Footer */}
        <div className="blog-footer">

          <div className="blog-author">

            <div className="author-avatar">
              {post.author.charAt(0).toUpperCase()}
            </div>

            <div className="author-details">
              <h4>{post.author}</h4>
              <p>Software Developer</p>
            </div>

          </div>

          <div className="blog-read">

            <span className="read-time">
              5 min read
            </span>

            <span className="read-btn">
              Read Article →
            </span>

          </div>

        </div>

      </article>
    </Link>
  );
}