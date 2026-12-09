import { useCallback, useEffect, useState } from "react"
import type { Article } from "../types/article.types";
import { getArticles, type ArticleQueryParams, ARTICLES_PER_PAGE, } from "../services/articleService";


export type ArticleSortOrder = | "latest" | "oldest";

//Hook filter options
export interface ArticleFilters {
    search: string;
    newsSite: string;
    sortOrder: ArticleSortOrder;
}

interface useArticlesResult {
    articles: Article[];
    loading: boolean;
    error: string | null;
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    goToNextPage: () => void;
    goToPreviousPage: () => void;
    retry: () => void;
}

const useArticles = (filters: ArticleFilters): useArticlesResult => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [nextUrl, setNextUrl] = useState<string | null>(null);
    const [previousUrl, setPreviousUrl] = useState<string | null>(null);
    const [offset, setOffset] = useState<number>(0);
    const [retryCount, setRetryCount] = useState<number>(0);

    const ordering: ArticleQueryParams["ordering"] = filters.sortOrder === "latest" ? "-published_at" : "published_at";


    // useEffect for APi response running and dependecy target
    useEffect(() => {

        const controller = new AbortController();

        const fetchArticles = async (): Promise<void> => {
            try {
                setLoading(true);
                setError(null);

                const response = await getArticles({
                    search: filters.search,
                    newsSite: filters.newsSite,
                    ordering,
                    offset,
                    limit: ARTICLES_PER_PAGE,
                }, controller.signal);

                setArticles(response.results);
                setTotalCount(response.count);
                setNextUrl(response.next);
                setPreviousUrl(response.previous);
            }

            catch (caughtError: unknown) {
                if (caughtError instanceof Error &&
                    caughtError.name === "AbortError") {
                    return;
                }

                setError(caughtError instanceof Error ? caughtError.message : "Something went wrong inside articles.");

                setArticles([]);
                setTotalCount(0);

                setNextUrl(null);
                setPreviousUrl(null);
            }

            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        void fetchArticles();

        //useEffect code cleanup
        return () => {
            controller.abort();
        }
    },

        [
            filters.search,
            filters.newsSite,
            ordering,
            offset,
            retryCount]);

    //Move to next page
    const goToNextPage = useCallback(() => {
        if (nextUrl) {
            setOffset((currentOffset) => currentOffset + ARTICLES_PER_PAGE);
        }
    }, [nextUrl]);

    //Move to previous page
    const goToPreviousPage = useCallback(() => {
        if (previousUrl) {
            setOffset((currentOffset) => Math.max(0, currentOffset - ARTICLES_PER_PAGE));
        }
    }, [previousUrl]);

    const retry = useCallback(() => {
        setRetryCount((previous) => previous + 1);
    }, []);

    // Calculate current page
    const currentPage =
        Math.floor(offset / ARTICLES_PER_PAGE) + 1;

    return {
        articles,
        loading,
        error,
        totalCount,
        currentPage,
        hasNextPage: nextUrl !== null,
        hasPreviousPage: previousUrl !== null,
        goToNextPage,
        goToPreviousPage,
        retry,
    }
}

export default useArticles;