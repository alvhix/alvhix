<template>
  <div>
    <AlbumTags :tags="tags" @tag-selected="onTagSelected" />

    <hr class="my-4 border-line" />

    <ul class="space-y-4">
      <AlbumPostCard v-for="post in visiblePosts" :key="post.id" :post="post" />
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import AlbumTags from '@components/common/AlbumTags.vue';
import AlbumPostCard from '@/components/common/AlbumPostCard.vue';
import type { PostSummary } from '@/types';

const props = defineProps<{
  posts: PostSummary[];
}>();
const tags = computed(
  () => Array.from(new Set(props.posts.flatMap((p) => p.data.tags))) as string[]
);

const activeTags = ref<string[]>([]);

const visiblePosts = computed(() => {
  if (!activeTags.value.length) return props.posts;
  return props.posts.filter((post) =>
    activeTags.value.every((t) => post.data.tags.includes(t))
  );
});

function onTagSelected(tags: string[]) {
  activeTags.value = [...tags];
}
</script>
