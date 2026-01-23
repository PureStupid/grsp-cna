export type Category =
  | "world"
  | "singapore"
  | "asia"
  | "east-asia"
  | "commentary"
  | "watch";

export type ContentType = "article" | "video";

export interface BaseContent {
  id: string;
  type: ContentType;
  category: Category;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
}

export interface Article extends BaseContent {
  type: "article";
  coverImage: ImageAsset;
  body: ArticleBlock[];
}

export interface Video extends BaseContent {
  type: "video";
  thumbnail: ImageAsset;
  videoId: string; // YouTube ID
  duration: number; // seconds
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  sizeKb: number; // used for sustainability simulation
  alt?: string;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; image: ImageAsset; caption?: string };
