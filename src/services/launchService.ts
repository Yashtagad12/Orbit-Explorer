import type { LaunchApiResponse } from "../types/launch.types";



const LAUNCH_API_BASE_URL = "https://ll.thespacedevs.com/2.3.0";

export const LAUNCHES_PER_PAGE = 6;

export interface isLaunchQueryParams {
    search?: string;
    limit?: number;
    offset?: number;
}

export const getUpcomingLaunches = async (params: isLaunchQueryParams = {}, signal?: AbortSignal): Promise<LaunchApiResponse> => {
    const queryParams = new URLSearchParams();

    queryParams.set("limit", String(params.limit ?? LAUNCHES_PER_PAGE));
    queryParams.set("offset", String(params.offset ?? 0));
    queryParams.set("ordering", "net");

    if (params.search?.trim()) {
        queryParams.set("search", params.search.trim());
    }

    const requestURl = `${LAUNCH_API_BASE_URL}/launches/upcoming/?${queryParams.toString()}`;

    const response = await fetch(requestURl, { signal, });

    if (!response.ok) {
        if (response.status === 429) {
            throw new Error("Launch API rate limit reached. Please try again later.");
        }

        throw new Error(`Unable to fetch launches. Server responded with ${response.status}`);
    }

    const data: unknown = await response.json();

    if (
        typeof data !== "object" ||
        data === null ||
        !("count" in data) ||
        !("results" in data) ||
        typeof data.count !== "number" ||
        !Array.isArray(data.results)
    ) {
        throw new Error(
            "The Launch API returned an invalid response."
        );
    }
    return data as LaunchApiResponse;
}