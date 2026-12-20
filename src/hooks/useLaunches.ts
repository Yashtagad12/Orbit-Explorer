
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
}

const useLaunches = (
  search: string
): UseLaunchesResult => {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [previousUrl, setPreviousUrl] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [pagination, setPagination] = useState({
    searchKey: "",
    offset: 0,
  });

  const offset =
    pagination.searchKey === search
      ? pagination.offset
      : 0;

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

      } catch (caughtError: unknown)
      
      {

        if (
          caughtError instanceof Error &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Something went wrong while loading launches."
        );

        setLaunches([]);
        setTotalCount(0);
        setNextUrl(null);
        setPreviousUrl(null);

      } finally 
      {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchLaunches();

    return () => {
      controller.abort();
    };
  }, [search, offset, retryCount]);

  const goToNextPage = useCallback(() => {
    if (nextUrl) {
      setPagination({
        searchKey: search,
        offset: offset + LAUNCHES_PER_PAGE,
      });
    }
  }, [nextUrl, search, offset]);

  const goToPreviousPage = useCallback(() => {
    if (previousUrl) {
      setPagination({
        searchKey: search,
        offset: Math.max(
          0,
          offset - LAUNCHES_PER_PAGE
        ),
      });
    }
  }, [previousUrl, search, offset]);

  const retry = useCallback(() => {
    setRetryCount((previous) => previous + 1);
  }, []);

  return {
    launches,
    loading,
    error,
    totalCount,
    currentPage: Math.floor(offset / LAUNCHES_PER_PAGE) + 1,
    hasNextPage: nextUrl !== null,
    hasPreviousPage: previousUrl !== null,
    goToNextPage,
    goToPreviousPage,
    retry,
  };
};

export default useLaunches;