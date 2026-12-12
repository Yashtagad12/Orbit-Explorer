export interface ApiResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}


// Describes the structure of an individual space article.
export interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
}

// Defines the categories supported by our application.
export type ArticleCategory = "all" | "articles" | "blogs" | "reports";

// Defines the possible sorting options.
export type SortOption = "latest" | "oldest";

// Defines the structure of a saved article.
export interface SavedArticle {
  article: Article;
  savedAt: string;
}


export type ArticleApiResponse = ApiResponse<Article>;

export type SingleArticleResponse = Article;