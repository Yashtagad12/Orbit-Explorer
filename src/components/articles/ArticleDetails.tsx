import type { Article } from "../../types/article.types";

import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  Clock3,
  ExternalLink,
  Globe2,
  Newspaper,
} from "lucide-react";

interface ArticleDetailsProps {
  article: Article;
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: (article: Article) => void;
}

// Calculate estimated reading time
const getReadingTime = (content: string): number => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;

  // Average reading speed: 200 words per minute
  return Math.max(1, Math.ceil(words / 200));
};

const ArticleDetails = ({
  article,
  isSaved,
  onBack,
  onToggleSave,
}: ArticleDetailsProps) => {
  const readingTime = getReadingTime(article.summary);

  const formattedDate = new Date(article.published_at).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <main className="article-details-page">
      <div className="article-details-navigation">
        <button type="button" className="article-back-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Discover
        </button>
      </div>

      {/* Article */}
      <article className="article-details">
        <div className="article-details-header">
          <span className="article-details-category">
            <Globe2 size={14} />
            Space News
          </span>

          <h1 className="article-details-title">{article.title}</h1>

          <p className="article-details-subtitle">{article.summary}</p>

          <div className="article-details-meta">
            <div className="article-details-meta-item">
              <Newspaper size={16} />
              <span>{article.news_site}</span>
            </div>

            <div className="article-details-meta-item">
              <CalendarDays size={16} />
              <span>{formattedDate}</span>
            </div>

            <div className="article-details-meta-item">
              <Clock3 size={16} />
              <span>{readingTime} min read</span>
            </div>
          </div>

          {/* Save Article Button */}
          <button
            type="button"
            className={`article-details-save-button ${isSaved ? "saved" : ""}`}
           onClick={() => onToggleSave(article)}
            aria-pressed={isSaved}
          >
            <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "Saved to Reading List" : "Save Article"}
          </button>
        </div>

        {/* Featured Image */}
        <div className="article-details-image-wrapper">
          <img
            src={
              article.image_url ||
              "https://placehold.co/1200x650/111827/FFFFFF?text=Space+News"
            }
            alt={article.title}
            className="article-details-image"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "https://placehold.co/1200x650/111827/FFFFFF?text=Space+News";
            }}
          />
        </div>

        <div className="article-details-content">
          <div className="article-body-heading">
            <span>THE STORY</span>
            <h2>About This Discovery</h2>
          </div>

          <p className="article-details-summary">{article.summary}</p>

          <div className="article-source-card">
            <div className="article-source-icon">
              <Newspaper size={23} />
            </div>

            <div className="article-source-info">
              <h3>Continue Reading</h3>
              <p>
                Explore the complete story and additional reporting from{" "}
                {article.news_site}.
              </p>
            </div>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="article-source-link"
            >
              Read Original
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </article>
    </main>
  );
};

export default ArticleDetails;
