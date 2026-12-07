import type { Article } from "../types/article.types";
import type { ArticleApiResponse } from "../types/api.types";


const API_BASE_URL = "https://api.spaceflightnewsapi.net/v4";

const ARTICLES_ENDPOINT = `${API_BASE_URL}/articles/?limit=9&ordering=-published_at`;

// Checking for an article is non-null object or not.
const isRecord = (value: unknown): value is Record<string, unknown> => {
return typeof value === "object" && value !== null;
}

// Article validation returned by API

const isArticle = (value: unknown): value is Article => {
if(!isRecord(value)) {
    return false;
}

return (
        typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.url === "string" &&
    typeof value.image_url === "string" &&
    typeof value.news_site === "string" &&
    typeof value.summary === "string" &&
    typeof value.published_at === "string" &&
    typeof value.updated_at === "string" &&
    typeof value.featured === "boolean"
);

}

// API responses pagination validation

const isArticleAPIResponse = (value: unknown) : value is ArticleApiResponse => {
if(!isRecord(value)) {
    return false;
}

return (
typeof value.count==="number" &&
Array.isArray(value.results) &&
(value.next === null || typeof value.next === "string") &&
(value.previous === null || typeof value.previous === "string") &&
(value.results.every(isArticle))
);
}

// Fetch API response
export const getArticles = async(signal? : AbortSignal): Promise<ArticleApiResponse> => {
const response = await fetch(ARTICLES_ENDPOINT, {signal,});

//Check whether HTTP response is ok or not
if(!response.ok) {
    throw new Error(`Unable to fetch the API response: ${response.status}`);
}

//Place response in JSON format 
const data:unknown = await response.json();


//API response validation before use
if(!isArticleAPIResponse(data)) {
    throw new Error("API data response is in an unwanted format!");
}

return data;
}