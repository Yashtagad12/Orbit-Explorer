import type { Article } from "../../types/article.types";
import { getArticleImageUrl } from "../../services/articleService";
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  ArrowRight
} from "lucide-react";

interface ArticleProps {
  article: Article;
  isSaved: boolean;
  onToggleSaved: (article: Article) => void;
  onReadArticle: (article: Article) => void;
}

const ArticleCard = ({
  article,
  isSaved,
  onToggleSaved,
  onReadArticle,
}: ArticleProps) => {
  const formattedDate = new Date(article.published_at);

  const dateLabel = Number.isNaN(formattedDate.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(formattedDate);

  return (
    <article className="article-card">
      <div className="article-image-wrapper">
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="article-image-link"
          aria-label={`Read ${article.title}`}
          style={{ position: "absolute", inset: 0 }}
        >
          <img
            src={getArticleImageUrl(article)}
            alt={article.title}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "https://placehold.co/900x600/111827/FFFFFF?text=Space+Discovery";
            }}
          />

          <span className="article-category">{article.news_site}</span>
          <span className="article-image-icon">
            <ArrowUpRight size={19} />
          </span>
        </a>
        <button
          type="button"
          aria-label={isSaved ? "Remove saved article" : "Save article"}
          aria-pressed={isSaved}
          title={isSaved ? "Remove saved article" : "Save article"}
          onClick={() => onToggleSaved(article)}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 2,
            width: 38,
            height: 38,
            display: "grid",
            placeItems: "center",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            background: "rgba(8, 11, 22, 0.8)",
            color: isSaved ? "#c4b5fd" : "#ffffff",
            cursor: "pointer",
          }}
        >
          <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="article-content">
        <span className="article-source">{article.news_site}</span>

        <span className="article-date">
          <CalendarDays size={13} />
          <time dateTime={article.published_at}>{dateLabel}</time>
        </span>
      </div>

      <div className="article-main">
        <h3 className="article-title">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>

        <p className="article-summary">
          {article.summary || "No summary is available for this article."}
        </p>

        <button
          type="button"
          className="article-read-more"
          onClick={() => onReadArticle(article)}
        >
                    Explore Story
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

export default ArticleCard;
