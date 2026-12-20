
export interface LaunchStatus {
  id: number;
  name: string;
  abbrev: string;
  description: string;
}

export interface LaunchImage {
  image_url: string;
  thumbnail_url: string;
  name: string;
  credit: string | null;
}

export interface LaunchProvider {
  id: number;
  name: string;
  abbrev: string | null;
}

export interface RocketConfiguration {
  id: number;
  name: string;
  full_name: string;
  variant: string | null;
}

export interface LaunchRocket {
  id: number;
  configuration: RocketConfiguration;
}

export interface LaunchMission {
  id: number;
  name: string;
  type: string | null;
  description: string | null;
}

export interface LaunchLocation {
  id: number;
  name: string;
  country: {
    name: string;
  } | null;
}

export interface LaunchPad {
  id: number;
  name: string;
  location: LaunchLocation;
}

export interface Launch {
  id: string;
  url: string;
  name: string;
  status: LaunchStatus;
  net: string;
  net_precision: {
    name: string;
    abbrev: string;
  } | null;
  image: LaunchImage | null;
  launch_service_provider: LaunchProvider | null;
  rocket: LaunchRocket;
  mission: LaunchMission | null;
  pad: LaunchPad | null;
  webcast_live: boolean;
  vid_urls: {
    url: string;
    title: string;
  }[];
}

export interface LaunchApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Launch[];
}
