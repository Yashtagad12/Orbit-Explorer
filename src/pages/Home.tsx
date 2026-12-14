
import { useEffect, useMemo, useState } from "react";

import Navbar from "../components/comman/Navbar";
import Footer from "../components/comman/Footer";

import Hero from "../components/home/Hero";
import DiscoverySection from "../components/home/DiscoverySection";

import ArticleControls from "../components/articles/ArticleControls";
import ArticleGrid from "../components/articles/ArticleGrid";

import useArticles from "../hooks/useArticles";
import useSavedArticles from "../hooks/useSavedArticles";

import type {
  ArticleSortOrder,
} from "../hooks/useArticles";
import SavedArticles from "../components/articles/SavedArticles";


const Home = () => {

  // Search input state
  const [searchInput, setSearchInput] = useState<string>("");

  // Debounced search value
  const [search, setSearch] = useState<string>("");

  // Publisher filter
  const [newsSite, setNewsSite] = useState<string>("");

  // Sorting preference
  const [sortOrder, setSortOrder] =
    useState<ArticleSortOrder>("latest");

  // Wait briefly after typing before searching
  useEffect(() => {

    const timeoutId = window.setTimeout(() => {
      setSearch(searchInput.trim());
    }, 450);

    return () => {
      window.clearTimeout(timeoutId);
    };

  }, [searchInput]);

  // Fetch articles using the selected filters
  const {
    articles,
    loading,
    error,
    totalCount,
    currentPage,
    hasNextPage,
    hasPreviousPage,
    goToNextPage,
    goToPreviousPage,
    retry,
  } = useArticles({
    search,
    newsSite,
    sortOrder,
  });

  const {
    savedArticles,
    isSaved,
    toggleSaved,
    removeArticle: removeSaved,
    removeAllArticles: clearSaved,
  } = useSavedArticles();

  // Generate publisher options from loaded articles
  const newsSites = useMemo(() => {

    return Array.from(
      new Set(
        articles
          .map((article) => article.news_site)
          .filter(Boolean)
      )
    ).sort((a, b) => a.localeCompare(b));

  }, [articles]);

  // Clear all filters
  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setNewsSite("");
    setSortOrder("latest");
  };

  // Handle publisher changes
  const handleNewsSiteChange = (value: string) => {
    setNewsSite(value);
  };

  // Handle sorting changes
  const handleSortChange = (value: ArticleSortOrder) => {
    setSortOrder(value);
  };

  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <DiscoverySection />

        {/* Latest space articles */}
        <section
          className="articles-section"
          id="latest-news"
        >

          <div className="articles-container">

            {/* Section heading */}
            <div className="articles-heading">

              <div>
                <span className="section-eyebrow">
                  THE LATEST FROM SPACE
                </span>

                <h2>
                  Explore the <span>Universe</span>
                </h2>
              </div>

              <p>
                Stay connected with the latest missions,
                scientific discoveries, and extraordinary
                developments happening beyond our planet.
              </p>

            </div>

            {/* Search and filters */}
            <ArticleControls
              search={searchInput}
              newsSite={newsSite}
              sortOrder={sortOrder}
              newsSites={newsSites}
              onSearchChange={setSearchInput}
              onNewsSiteChange={handleNewsSiteChange}
              onSortChange={handleSortChange}
              onClear={clearFilters}
            />

            {/* Article results */}
            <ArticleGrid
              articles={articles}
              loading={loading}
              error={error}
              onRetry={retry}
              isSaved={isSaved}
              onToggleSave={toggleSaved}
            />

            {/* Results count */}
            {!loading && !error && articles.length > 0 && (
              <p className="articles-count">
                Showing {articles.length} articles on this page
                out of {totalCount} matching articles
              </p>
            )}

            {/* Pagination */}
            {!loading && !error && articles.length > 0 && (
              <div className="article-pagination">

                <button
                  type="button"
                  onClick={goToPreviousPage}
                  disabled={!hasPreviousPage}
                  className="pagination-button"
                >
                  Previous
                </button>

                <span className="pagination-current">
                  Page {currentPage}
                </span>

                <button
                  type="button"
                  onClick={goToNextPage}
                  disabled={!hasNextPage}
                  className="pagination-button"
                >
                  Next
                </button>

              </div>
            )}

          </div>

          <SavedArticles
            savedArticles={savedArticles}
            onRemove={removeSaved}
            onClear={clearSaved}
            isSaved={isSaved}
            onToggleSave={toggleSaved}
          />

        </section>

      </main>

      <Footer />
    </>
  );
};

export default Home;
