import { useEffect, useMemo, useState } from "react";

import Navbar from "../components/comman/Navbar";
import Footer from "../components/comman/Footer";

import Hero from "../components/home/Hero";
import DiscoverySection from "../components/home/DiscoverySection";

import ArticleControls from "../components/articles/ArticleControls";
import ArticleGrid from "../components/articles/ArticleGrid";

import useArticles from "../hooks/useArticles";
import useSavedArticles from "../hooks/useSavedArticles";
import type { Article } from "../types/article.types";
import type { ArticleSortOrder } from "../hooks/useArticles";
import SavedArticles from "../components/articles/SavedArticles";
import ArticleDetails from "../components/articles/ArticleDetails";
import type { ArticleCategory } from "../types/article.types";

import CategoryTabs from "../components/articles/CategoryTabs";
import FeaturedArticle from "../components/articles/FeaturedArticle";
import type { Launch } from "../types/launch.types";

import LaunchExplorer from "../components/launches/LaunchExplorer";
import LaunchDetails from "../components/launches/LaunchDetails";

const Home = () => {
  // Search input state
  const [searchInput, setSearchInput] = useState<string>("");

  // Debounced search value
  const [search, setSearch] = useState<string>("");

  // Publisher filter
  const [newsSite, setNewsSite] = useState<string>("");

  // Sorting preference
  const [sortOrder, setSortOrder] = useState<ArticleSortOrder>("latest");

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const [category, setCategory] = useState<ArticleCategory>("all");

  const [selectedLaunch, setSelectedLaunch] = useState<Launch | null>(null);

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
  const { articles, loading, error, retry } = useArticles({
    category,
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
      new Set(articles.map((article) => article.news_site).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b));
  }, [articles]);

  // Clear all filters
  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setNewsSite("");
    setSortOrder("latest");
  };

  const featuredArticle = articles[0] ?? null;

  const remainingArticles = articles.slice(1);

  if (selectedLaunch) {
    return (
      <LaunchDetails
        launch={selectedLaunch}
        onBack={() => setSelectedLaunch(null)}
      />
    );
  }

  if (selectedArticle) {
    return (
      <ArticleDetails
        article={selectedArticle}
        isSaved={isSaved(selectedArticle.id)}
        onBack={() => setSelectedArticle(null)}
        onToggleSave={toggleSaved}
      />
    );
  }

  return (
    <>
      <Navbar savedCount={savedArticles.length} />

      <Hero />

      <DiscoverySection />

      {/* Existing Articles Section */}
      <section className="articles-section" id="discover">
        {/* Keep your existing section heading here */}

        <CategoryTabs
          category={category}
          onCategoryChange={(selectedCategory) => {
            setCategory(selectedCategory);
            setNewsSite("");
          }}
        />

        <ArticleControls
          search={searchInput}
          newsSite={newsSite}
          sortOrder={sortOrder}
          newsSites={newsSites}
          onSearchChange={setSearchInput}
          onNewsSiteChange={setNewsSite}
          onSortChange={setSortOrder}
          onClear={clearFilters}
        />

        {!loading && !error && featuredArticle && (
          <FeaturedArticle
            article={featuredArticle}
            isSaved={isSaved(featuredArticle.id)}
            onToggleSaved={toggleSaved}
            onReadArticle={setSelectedArticle}
          />
        )}

        <ArticleGrid
          articles={remainingArticles}
          loading={loading}
          error={error}
          onRetry={retry}
          isSaved={isSaved}
          onToggleSave={toggleSaved}
          onReadArticle={setSelectedArticle}
        />

        {/* Keep your existing result count and pagination here */}
      </section>

      <SavedArticles
        savedArticles={savedArticles}
        onRemove={removeSaved}
        onClear={clearSaved}
        isSaved={isSaved}
        onToggleSave={toggleSaved}
        onReadArticle={setSelectedArticle}
      />

      <LaunchExplorer onSelectLaunch={setSelectedLaunch} />

      <Footer />
    </>
  );
};

export default Home;
