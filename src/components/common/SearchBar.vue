<template>
  <div class="relative">
    <Search
      :size="16"
      class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-subtle"
    />
    <input
      type="text"
      class="w-full rounded border border-line bg-page py-1.5 pr-9 pl-3 font-mono text-sm text-strong outline-none placeholder:text-subtle focus:border-accent"
      placeholder="grep..."
      aria-label="Search posts"
      autocomplete="off"
      @input="handleSearch"
      @focusin="handleSearch"
      @mousedown="closeSearch"
      @blur="closeSearch"
    />
    <ul
      v-if="results.length"
      class="fixed inset-x-2 top-14 z-20 overflow-hidden rounded border border-line bg-surface shadow-xl md:absolute md:inset-x-auto md:top-full md:right-0 md:mt-1 md:w-80"
    >
      <li v-for="result in results" :key="result.id">
        <a
          :href="`/blog/${result.slug}/`"
          class="flex gap-3 px-3 py-2 hover:bg-page focus:bg-page"
          data-result-item
        >
          <FileText :size="16" class="mt-0.5 shrink-0 text-accent" />
          <span class="min-w-0">
            <span
              class="block truncate text-sm text-strong"
              :title="result.title"
            >
              {{ result.title }}
            </span>
            <span class="block font-mono text-xs text-subtle">
              {{ formatDate(new Date(result.pubDate)) }}
            </span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import Fuse from 'fuse.js';
import { FileText, Search } from '@lucide/vue';
import { ref } from 'vue';
import type { SearchEntry } from '@/types';
import { formatDate } from '@/utils/formatDate';

const maxNumberOfResults: number = 5;
const fuseOptions: object = {
  minMatchCharLength: 2,
  threshold: 0.5,
  keys: ['title', 'body'],
};

const results = ref<SearchEntry[]>([]);
let index: Promise<Fuse<SearchEntry>> | undefined;

const fetchIndex = async () => {
  const response = await fetch('/search.json');
  if (!response.ok) throw new Error(`Search index: ${response.status}`);
  return new Fuse<SearchEntry>(await response.json(), fuseOptions);
};

// Downloaded on first use and then reused
const loadIndex = () => {
  index ??= fetchIndex().catch((error) => {
    index = undefined; // Try again on the next keystroke
    throw error;
  });
  return index;
};

const handleSearch = async (event: Event) => {
  const inputElement: HTMLInputElement = <HTMLInputElement>event.target;
  const fuse = await loadIndex();

  // The visitor may have left the input while the index was loading
  if (document.activeElement !== inputElement) return;
  results.value = query(fuse, inputElement.value);
};

const closeSearch = (event: Event) => {
  const mouseEvent: MouseEvent = <MouseEvent>event;
  const relatedTarget: HTMLElement = <HTMLElement>mouseEvent?.relatedTarget;

  if (relatedTarget && relatedTarget.matches('a[data-result-item]')) {
    return;
  }

  results.value = [];
};

const query = (fuse: Fuse<SearchEntry>, searchPattern: string) => {
  return fuse
    .search(searchPattern)
    .map((result) => result.item)
    .slice(0, maxNumberOfResults);
};
</script>
