import type { ArticleApiResponse } from './../types/api.types';
import type { ArticleCategory } from "../types/article.types";
import type { Article } from "../types/article.types";

const API_BASE_URL = "https://api.spaceflightnewsapi.net/v4";

export const ARTICLES_PER_PAGE = 9;

export interface ArticleQueryParams {
    category?: ArticleCategory;
  search?: string;
  newsSite?: string;
  ordering?: "published_at" | "-published_at";
  offset?: number;
  limit?: number;
}

const ARTICLE_FALLBACK_IMAGE =
  "https://placehold.co/900x600/111827/FFFFFF?text=Space+Discovery";

export const deduplicateArticles = (articles: Article[]): Article[] => {
  const seenIds = new Set<number>();
  const seenUrls = new Set<string>();
  const seenStories = new Set<string>();

  return articles.filter((article) => {
    const normalizedUrl = article.url.trim().toLowerCase();
    const storyKey = `${article.news_site.trim().toLowerCase()}|${article.title
      .trim()
      .toLowerCase()}`;

    if (
      seenIds.has(article.id) ||
      (normalizedUrl && seenUrls.has(normalizedUrl)) ||
      (storyKey && seenStories.has(storyKey))
    ) {
      return false;
    }

    seenIds.add(article.id);

    if (normalizedUrl) {
      seenUrls.add(normalizedUrl);
    }

    seenStories.add(storyKey);
    return true;
  });
};

export const getArticleImageUrl = (article: Article): string =>
  article.image_url?.trim() || ARTICLE_FALLBACK_IMAGE;

// Get the correct endpoint for the selected category
const getCategoryEndpoint = (
  category: ArticleCategory
): string => {
  const endpoints: Record<ArticleCategory, string> = {
    all: "articles",
    articles: "articles",
    blogs: "blogs",
    reports: "reports",
  };

  return endpoints[category];
};

// Fetch discovery content from the API
export async function getDiscoveryItems(
  params: ArticleQueryParams = {},
  signal?: AbortSignal
): Promise<ArticleApiResponse> {

  const category = params.category ?? "all";

  const endpoint = getCategoryEndpoint(category);

  const queryParams = new URLSearchParams();

  queryParams.set(
    "limit",
    String(params.limit ?? ARTICLES_PER_PAGE)
  );

  queryParams.set(
    "offset",
    String(params.offset ?? 0)
  );

  queryParams.set(
    "ordering",
    params.ordering ?? "-published_at"
  );

  if (params.search?.trim()) {
    queryParams.set("search", params.search.trim());
  }

  if (params.newsSite) {
    queryParams.set("news_site", params.newsSite);
  }

  const requestUrl =
    `${API_BASE_URL}/${endpoint}/?${queryParams.toString()}`;

  const response = await fetch(requestUrl, { signal });

  if (!response.ok) {
    throw new Error(
      `Unable to fetch ${category} content. Server responded with ${response.status}.`
    );
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("count" in data) ||
    !("results" in data) ||
    !Array.isArray(data.results) ||
    typeof data.count !== "number"
  ) {
    throw new Error("The API returned an invalid response.");
  }
  const responseData = data as ArticleApiResponse;

  return {
    ...responseData,
    results: deduplicateArticles(responseData.results),
  };

}