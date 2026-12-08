import type { ArticleApiResponse } from './../types/api.types';


const API_BASE_URL = "https://api.spaceflightnewsapi.net/v4";

export const ARTICLES_PER_PAGE = 9;

export interface ArticleQueryParams {
  search?: string;
  newsSite?: string;
  ordering?: "published_at" | "-published_at";
  offset?: number;
  limit?: number;
}

export const getArticles = async (params: ArticleQueryParams = {},
  signal?: AbortSignal): Promise<ArticleApiResponse> => {

  // Query URL params
  const queryParams = new URLSearchParams();

  queryParams.set("limit", String(params.limit ?? ARTICLES_PER_PAGE));
  queryParams.set("offset", String(params.offset ?? 0));
  queryParams.set("ordering", params.ordering ?? "-published_at");

  // Add search
  if (params.search?.trim()) {
    queryParams.set("search", params.search.trim());
  }

  // Add publisher filter
  if (params.newsSite) {
    queryParams.set("news_site", params.newsSite);
  }

  const requestURL = `${API_BASE_URL}/articles/?${queryParams.toString()}`;

  // Send HTTP request
  const response = await fetch(requestURL, { signal, });

  //Reuest check for success and failure
  if (!response.ok) {
    throw new Error(`Unable to fetch details. Server issue: ${response.status}`);
  }

  //To store response in JSON format using a data variable
  const data: unknown = await response.json();

  //Response Validation
  if (
    typeof data !== "object" ||
    data === null ||
    !("count" in data) ||
    !("results" in data) ||
    !Array.isArray(data.results) ||
    typeof data.count !== "number"
  ) {
    throw new Error("The API returned an unwanted response.")
  }
  return data as ArticleApiResponse;

}