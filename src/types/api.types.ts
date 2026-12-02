import type { Article } from "./article.types";

export interface ApiResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export type ArticleApiResponse = ApiResponse<Article>;

export type SingleArticleResponse = Article;