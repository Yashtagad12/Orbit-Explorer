import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type { Launch } from "../types/launch.types";

import {
  getUpcomingLaunches,
  LAUNCHES_PER_PAGE,
} from "../services/launchService";


// Hook return type
interface UseLaunchesResult {
  launches: Launch[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  retry: () => void;
  resetPage: () => void;
}

const useLaunches = (
   search: string
): UseLaunchesResult => {

  const [launches, setLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState<number>(0);

  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [previousUrl, setPreviousUrl] = useState<string | null>(null);

  const [offset, setOffset] = useState<number>(0);
  const [retryCount, setRetryCount] = useState<number>(0);

 
  // Fetch discovery content
  useEffect(() => {

    const controller = new AbortController();

    const fetchLaunches = async (): Promise<void> => {

      try {
        setLoading(true);
        setError(null);

        const response = await getUpcomingLaunches(
          {
             search,
            offset,
            limit: LAUNCHES_PER_PAGE,
          },
          controller.signal
        );

         setLaunches(response.results);
        setTotalCount(response.count);
        setNextUrl(response.next);
        setPreviousUrl(response.previous);

      } catch (caughtError: unknown) {

        if (
          caughtError instanceof Error &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Something went wrong while loading content."
        );

        setLaunches([]);
        setTotalCount(0);
        setNextUrl(null);
        setPreviousUrl(null);

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchLaunches();

    return () => {
      controller.abort();
    };

  }, [
   search, offset, retryCount]
  );

  const goToNextPage = useCallback(() => {
    if (nextUrl) {
      setOffset((currentOffset) =>
        currentOffset + LAUNCHES_PER_PAGE
      );
    }
  }, [nextUrl]);

  const goToPreviousPage = useCallback(() => {
    if (previousUrl) {
      setOffset((currentOffset) =>
        Math.max(0, currentOffset - LAUNCHES_PER_PAGE)
      );
    }
  }, [previousUrl]);

  // Retry API request
  const retry = useCallback(() => {
    setRetryCount((previous) => previous + 1);
  }, []);

  // Calculate current page
  const currentPage =
    Math.floor(offset / LAUNCHES_PER_PAGE) + 1;

    const resetPage = useCallback(() => {
  setOffset(0);
}, []);

  return {
    launches,
    loading,
    error,
    totalCount,
    currentPage,
    hasNextPage: nextUrl !== null,
    hasPreviousPage: previousUrl !== null,
    goToNextPage,
    goToPreviousPage,
    retry,
    resetPage,
  };
};

export default useLaunches;
