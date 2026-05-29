import React from "react";
import { Link } from "react-router-dom";
import { Eye, Heart, BookOpen, Clock } from "lucide-react";
import "./SastraCard.css";

export default function SastraCard({ post, onLike }) {
  const {
    id,
    title,
    excerpt,
    image,
    type,
    author_name,
    views = 0,
    likes = 0,
  } = post;

  const isPoem = type === "Puisi";
  const detailLink = isPoem ? `/puisi/${id}` : `/cerpen/${id}`;
  
  // Calculate reading time based on content length for Cerpen, or default
  const readingTime = isPoem ? null : `${Math.max(3, Math.ceil(excerpt.length / 50))} mnt baca`;

  return (
    <article className="sastra-card fade-in-up">
      <Link to={detailLink} className="card-image-wrapper">
        <img 
          src={image || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=400&auto=format&fit=crop"} 
          alt={title} 
          className="card-image"
          loading="lazy"
        />
        <div className="card-type-badge" style={{ borderColor: isPoem ? "var(--accent-gold)" : "#8a6d3b" }}>
          {type}
        </div>
      </Link>

      <div className="card-body">
        <div className="card-author">
          <div className="author-avatar-mini">
            {author_name ? author_name.charAt(0) : "A"}
          </div>
          <span className="author-name">{author_name || "Anonim"}</span>
        </div>

        <h3 className="card-title">
          <Link to={detailLink}>{title}</Link>
        </h3>

        <p className="card-excerpt">{excerpt}</p>

        <div className="card-divider"></div>

        <div className="card-footer">
          <div className="footer-stats">
            <span className="stat-item" title="Dilihat">
              <Eye size={15} />
              <span>{views}</span>
            </span>
            <button 
              className="stat-item like-btn" 
              title="Suka"
              onClick={(e) => {
                e.preventDefault();
                if (onLike) onLike(id);
              }}
            >
              <Heart size={15} className="heart-icon-stat" />
              <span>{likes}</span>
            </button>
          </div>

          {!isPoem && readingTime && (
            <div className="reading-time-tag">
              <Clock size={13} />
              <span>{readingTime}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
