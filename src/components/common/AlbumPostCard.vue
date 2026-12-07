<template>
  <li>
    <a
      :href="`/blog/${post.slug}/`"
      class="block rounded-lg border border-line p-3 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
    >
      <img
        :src="post.data.cardImage || post.data.heroImage"
        class="block aspect-video w-full rounded object-cover object-center"
        :alt="post.slug"
      />
      <hr class="my-3 border-line" />
      <PostTile
        :title="post.data.title"
        :description="post.data.description"
        :pub-date="post.data.pubDate"
        :tags="post.data.tags"
      />
    </a>
  </li>
</template>

<script setup>
import PostTile from '@components/common/PostTile.vue';

const { post } = defineProps({ post: { required: true } });
</script>
