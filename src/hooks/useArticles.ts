import { useEffect, useState } from "react"
import type { Article } from "../types/article.types";
import { getArticles } from "../services/articleService";

interface useArticlesReturn {
    articles: Article[];
    loading: boolean;
    error: string | null;
    totalCount: number;
    retry: () => void;
}

const useArticles = (): useArticlesReturn => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [retryCount, setRetryCount] = useState<number>(0);

    // useEffect for APi response running and dependecy target
    useEffect(() => {

        const controller = new AbortController();

        const fetchArticles = async (): Promise<void> => {
            try {
                setLoading(true);
                setError(null);

                const response = await getArticles({}, controller.signal);

                setArticles(response.results);
                setTotalCount(response.count);
            }

            catch (err) {
                if (controller.signal.aborted) {
                    return;
                }

                const message = err instanceof Error ? err.message : "Something went wrong inside articles.";
                setError(message);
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
    }, [retryCount]);


    const retry = (): void => {
        setRetryCount((previous) => previous + 1);
    };

    return {
        articles,
        loading,
        error,
        totalCount,
        retry,
    }
}

export default useArticles;