import type { Article } from "../../types/article.types";
import { ArrowUpRight, CalendarDays, ExternalLink } from "lucide-react";

interface ArticleProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleProps) => {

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
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="article-image-link"
        aria-label={`Read ${article.title}`}
      >
        <div className="article-image-wrapper">
          <img
            src={article.image_url}
            alt={article.title}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <span className="article-category">{article.news_site}</span>
          <span className="article-image-icon">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </a>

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

      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="article-read-more"
      >
        Read Full Story
        <ExternalLink size={15} />
      </a>
      </div>


    </article>
  );
};

export default ArticleCard;
