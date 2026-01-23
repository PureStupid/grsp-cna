import { Video } from "./types";

export const videos: Video[] = [
  {
    id: "v-101",
    type: "video",
    category: "watch",
    slug: "singapore-evening-news-jan20",
    title: "Singapore Evening News – Jan 20",
    summary: "Top stories from Singapore and around the world.",
    publishedAt: "2026-01-20T11:00:00Z",
    thumbnail: {
      src: "/images/watch/evening-news.jpg",
      width: 640,
      height: 360,
      sizeKb: 95,
    },
    videoId: "YOUTUBE_ID_HERE",
    duration: 1800,
  },
];
