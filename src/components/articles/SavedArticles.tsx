import { Bookmark, BookmarkX, Trash2 } from "lucide-react";
import type { SavedArticle, Article } from "../../types/api.types";
import ArticleCard from "./ArticleCard";

interface SavedArticlesProps {
  savedArticles: SavedArticle[];
  onRemove: (articleId: number) => void;
  onClear: () => void;
  isSaved: (articleId: number) => boolean;
  onToggleSave: (article: SavedArticle["article"]) => void;
  onReadArticle: (article: Article) => void;
}
const SavedArticles = ({
  savedArticles,
  onRemove,
  onClear,
  isSaved,
  onToggleSave,
  onReadArticle,
}: SavedArticlesProps) => {
  return (
    <section className="saved-section" id="saved">
      <div className="saved-section-header">
        <div className="saved-heading">
          <div className="saved-icon">
            <Bookmark size={21} />
          </div>
          <div>
            <span className="section-eyebrow">YOUR PERSONAL COLLECTION</span>
            <h2>Saved Articles</h2>

            <p>
              Your collection of interesting discoveries from across the
              universe.
            </p>
          </div>
        </div>

        {savedArticles.length > 0 && (
          <button
            type="button"
            className="clear-saved-button"
            onClick={onClear}
          >
            Clear All
          </button>
        )}
      </div>

      {savedArticles.length === 0 ? (
        <div className="saved-empty-state">
          <div className="saved-empty-icon">
            <BookmarkX size={38} />
          </div>
          <h3>Your reading list is empty</h3>

          <p>
            You haven't saved any articles yet. Explore the latest space stories
            and bookmark the ones you'd like to read later.
          </p>

          <a href="#discover" className="saved-explore-button">
            Explore Articles
          </a>
        </div>
      ) : (
        <>
          <div className="saved-count">
            {savedArticles.length}{" "}
            {savedArticles.length === 1 ? "article" : "articles"} saved
          </div>
          <div className="article-grid">
            {savedArticles.map((savedItem) => (
              <div className="saved-article-wrapper" key={savedItem.article.id}>
                <ArticleCard
                  article={savedItem.article}
                  isSaved={isSaved(savedItem.article.id)}
                  onToggleSaved={onToggleSave}
                  onReadArticle={onReadArticle}
                />

                <div className="saved-article-footer">
                  <span>
                    Saved{" "}
                    {new Date(savedItem.savedAt).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>

                  <button
                    type="button"
                    className="remove-saved-button"
                    onClick={() => onRemove(savedItem.article.id)}
                    aria-label={`Remove ${savedItem.article.title} from reading list`}
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default SavedArticles;
