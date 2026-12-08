import Navbar from "../components/comman/Navbar";
import Footer from "../components/comman/Footer";

import Hero from "../components/home/Hero";
import DiscoverySection from "../components/home/DiscoverySection";
import ArticleGrid from "../components/articles/ArticleGrid";
import useArticles from "../hooks/useArticles";

const Home = () => {

  const { articles, loading, error, totalCount, retry } = useArticles();

  return (

    <>
      <Navbar />

      <main>

        <Hero />
        
        <DiscoverySection />

        {/* Latest Space News */}
        <section className="articles-section" id="latest-news">
          <div className="articles-container">
            <div className="articles-heading">
              <div>
                <span className="section-eyebrow">THE LATEST FROM SPACE</span>

                <h2>
                  Explore the <span>Universe</span>
                </h2>
              </div>

              <p>
                Stay connected with the latest missions, scientific discoveries,
                and extraordinary developments happening beyond our planet.
              </p>
            </div>
            {/*Articles into grid form */}
            <ArticleGrid
              articles={articles}
              loading={loading}
              error={error}
              onRetry={retry}
            />

            {/* API result count */}
            {!loading && !error && articles.length > 0 && (
              <p className="articles-count">
                Showing {articles.length} articles out of {totalCount}
                available articles
              </p>
            )}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default Home;
