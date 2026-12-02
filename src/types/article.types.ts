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

export type ArticleCategory = "all" | "articles" | "blogs" | "reports";

export type SortOptions = "latest" | "oldest";

export interface SavedArticles {
    articleId: number;
    savedAt: string;
}