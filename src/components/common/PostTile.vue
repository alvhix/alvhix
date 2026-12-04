<template>
  <div class="min-w-0">
    <h3
      v-if="title"
      class="truncate text-lg font-bold text-strong"
      :title="title"
    >
      {{ title }}
    </h3>
    <h4
      v-if="description"
      class="mt-1 truncate font-sans text-sm text-subtle"
      :title="description"
    >
      {{ description }}
    </h4>
    <dl
      class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-subtle"
    >
      <template v-if="pubDate">
        <dt>Created:</dt>
        <dd class="mr-2 text-text">
          <time :datetime="pubDate.toISOString()">{{
            formatDate(pubDate)
          }}</time>
        </dd>
      </template>
      <template v-if="updatedDate">
        <dt>Updated:</dt>
        <dd class="mr-2 text-text">
          <time :datetime="updatedDate.toISOString()">{{
            formatDate(updatedDate)
          }}</time>
        </dd>
      </template>
      <template v-if="tags">
        <dt class="sr-only">Tags:</dt>
        <dd class="flex flex-wrap gap-1">
          <span
            v-for="tag in tags"
            :key="tag"
            class="rounded border border-line px-1.5 py-0.5 text-accent"
          >
            #{{ tag }}
          </span>
        </dd>
      </template>
    </dl>
  </div>
</template>

<script setup>
import { formatDate } from '@/utils/formatDate';

const { title, description, pubDate, updatedDate, tags } = defineProps({
  title: String,
  description: String,
  pubDate: Date,
  updatedDate: Date,
  tags: Array,
});
</script>
