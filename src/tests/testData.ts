import type { Launch } from "../types/launch.types";

export const mockLaunch: Launch = {
id: "mock-launch-001",
  url: "https://ll.thespacedevs.com/2.3.0/launch/mock-launch-001/",
  name: "Falcon 9 | Starlink Group",

  status: {
    id: 1,
    name: "Go for Launch",
    abbrev: "Go",
    description: "The launch is currently scheduled.",
  },

  net: "2027-01-15T12:00:00Z",

  net_precision: {
    name: "Hour",
    abbrev: "HOUR",
  },

  image: {
    image_url: "https://example.com/rocket.jpg",
    thumbnail_url: "https://example.com/rocket-thumb.jpg",
    name: "Falcon 9 Rocket",
    credit: null,
  },

  launch_service_provider: {
    id: 121,
    name: "SpaceX",
    abbrev: "SpX",
  },

  rocket: {
    id: 100,
    configuration: {
      id: 200,
      name: "Falcon 9",
      full_name: "Falcon 9 Block 5",
      variant: "Block 5",
    },
  },

  mission: {
    id: 300,
    name: "Starlink Group",
    type: "Communications",
    description: "Deployment of Starlink satellites.",
  },

  pad: {
    id: 400,
    name: "Launch Complex 39A",
    location: {
      id: 500,
      name: "Kennedy Space Center",
      country: {
        name: "United States",
      },
    },
  },

  webcast_live: false,
  vid_urls: [],
};