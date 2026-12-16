import { Search, X, SlidersHorizontal } from "lucide-react";
import type { ArticleSortOrder } from "../../hooks/useArticles";

interface ArticleControlsProps {
  search: string;
  newsSite: string;
  sortOrder: ArticleSortOrder;
  newsSites: string[];
  onSearchChange: (value: string) => void;
  onNewsSiteChange: (value: string) => void;
  onSortChange: (value: ArticleSortOrder) => void;
  onClear: () => void;
}

const ArticleControls = ({
  search,
  newsSite,
  sortOrder,
  newsSites,
  onSearchChange,
  onNewsSiteChange,
  onSortChange,
  onClear,
}: ArticleControlsProps) => {
  const hasActiveFilters =
    search.trim() !== "" || newsSite !== "" || sortOrder !== "latest";

  return (
    <div className="article-controls">
      <div className="article-search">
        <Search size={19} />

        <input
          type="Search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search space articles..."
          aria-label="Search space articles"
        />

        {search && (
          <button
            type="button"
            className="search-clear-button"
            onClick={() => onSearchChange("")}
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="article-filter">
        <SlidersHorizontal size={17} />
        <select
          value={newsSite}
          onChange={(event) => onNewsSiteChange(event.target.value)}
          className="article-filter"
          aria-label="Filter by publisher"
        >
          <option value="">All Publishers</option>
          {newsSites.map((site) => (
            <option key={site} value={site}>
              {site}
            </option>
          ))}
        </select>
      </div>

      {/* Sorting */}
      <div className="article-filter">
        <select
          value={sortOrder}
          onChange={(event) =>
            onSortChange(event.target.value as ArticleSortOrder)
          }
          aria-label="Sort articles"
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          type="button"
          className="article-clear-button"
          onClick={onClear}
        >
          <X size={15} />
          Clear Filter
        </button>
      )}
    </div>
  );
};

export default ArticleControls;
