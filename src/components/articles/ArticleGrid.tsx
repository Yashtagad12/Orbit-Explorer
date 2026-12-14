
import { AlertCircle, RefreshCw, Newspaper } from "lucide-react";

import type { Article } from "../../types/article.types";
import ArticleCard from "./ArticleCard";

interface ArticleGridProps {
  articles: Article[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  isSaved: (articleId: number) => boolean;
  onToggleSave: (article: Article) => void;
    onReadArticle: (article: Article) => void;
}

const ArticleGrid = ({
  articles,
  loading,
  error,
  onRetry,
  isSaved,
  onToggleSave,
  onReadArticle,
}: ArticleGridProps) => {
  // Loading state
  if (loading) {
    return (
      <div className="article-status">
        <div className="article-loader"></div>

        <h3>Exploring the cosmos...</h3>

        <p>Gathering the latest space discoveries for you.</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="article-status">
        <AlertCircle size={36} />

        <h3>Unable to load space news</h3>

        <p>{error}</p>

        <button
          type="button"
          className="article-retry-button"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (articles.length === 0) {
    return (
      <div className="article-status">
        <Newspaper size={38} />

        <h3>No articles found</h3>

        <p>We couldn't find any articles matching your
          search. Try changing your search term or filters.
</p>
      </div>
    );
  }

  // Success state
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          isSaved={isSaved(article.id)}
          onToggleSaved={onToggleSave}
          onReadArticle={onReadArticle}
        />
      ))}
    </div>
  );
};

export default ArticleGrid;
