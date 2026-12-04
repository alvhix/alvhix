import type { APIRoute } from 'astro';
import { getAllPosts } from '@/utils/posts';
import type { SearchEntry } from '@/types';

/** Search index, fetched by the search bar only when it is first used */
export const GET: APIRoute = async () => {
  const posts = await getAllPosts();
  const entries: SearchEntry[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.data.title,
    pubDate: post.data.pubDate.toISOString(),
    body: post.body,
  }));

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json' },
  });
};
