import { ArrowUpRight, Bookmark, Sparkles } from "lucide-react";
import type { Article } from "../../types/article.types";

interface FeaturedArticlesProps {
  article: Article;
  isSaved: boolean;
  onToggleSaved: (article: Article) => void;
  onReadArticle: (article: Article) => void;
}

const FeaturedArticle = ({
  article,
  isSaved,
  onToggleSaved,
  onReadArticle,
}: FeaturedArticlesProps) => {
  return (
    <article className="featured-article">
      <div className="featured-article-image">
        <img
          src={
            article.image_url ||
            "https://placehold.co/900x600/111827/FFFFFF?text=Space+Discovery"
          }
          alt={article.title}
          loading="lazy"
        />

        <div className="featured-image-overlay"></div>
        <span className="featured-label">
          <Sparkles size={14} />
          EDITOR'S SPOTLIGHT
        </span>
        <button
          type="button"
          className={`featured-bookmark ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleSaved(article)}
          aria-label={isSaved ? "Remove saved article" : "Save article"}
          aria-pressed={isSaved}
        >
          <Bookmark size={19} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="featured-article-content">
        <span className="featured-article-source">{article.news_site}</span>

        <h2>{article.title}</h2>

        <p>{article.summary}</p>

        <button
          type="button"
          className="featured-read-button"
          onClick={() => onReadArticle(article)}
        >
          Explore Featured Story
          <ArrowUpRight size={17} />
        </button>
      </div>
    </article>
  );
};

export default FeaturedArticle;
