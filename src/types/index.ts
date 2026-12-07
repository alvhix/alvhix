import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// What post lists need, without the full text
export type PostSummary = Pick<Post, 'id' | 'slug' | 'data'>;

export type SearchEntry = {
  id: string;
  slug: string;
  title: string;
  pubDate: string;
  body: string;
};

// Serialized version for client-side hydration
export type SerializedPost = {
  id: string;
  slug: string;
  body: string;
  collection: 'blog';
  data: {
    title: string;
    description: string;
    pubDate: string;
    updatedDate?: string;
    heroImage?: string;
    cardImage?: string;
    tags: string[];
    draft?: boolean;
  };
};
