<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="tag in tags"
      :key="tag"
      type="button"
      :data-tag="tag"
      :aria-pressed="isActiveTag(tag)"
      class="rounded border px-2 py-0.5 font-mono text-xs transition"
      :class="
        isActiveTag(tag)
          ? 'border-accent bg-accent text-surface'
          : 'border-dashed border-line text-subtle hover:border-accent hover:text-accent'
      "
      @click="toggleTag"
    >
      #{{ tag }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';

const { tags } = defineProps({
  tags: {
    type: Array as () => string[],
    required: true,
  },
});

const activeTags = ref<string[]>([]);

onMounted(() => {
  const newActiveTags = sessionStorage.getItem('activeTags');
  activeTags.value = newActiveTags ? JSON.parse(newActiveTags) : [];
  emit('tag-selected', activeTags.value);
});

watch(
  activeTags,
  (newTags) => {
    sessionStorage.setItem('activeTags', JSON.stringify(newTags));
  },
  { deep: true }
);

const emit = defineEmits(['tag-selected']);

const isActiveTag = (tag: string) => activeTags.value.includes(tag);

const toggleTag = (event: MouseEvent) => {
  const tagNode = event.currentTarget as HTMLElement | null;
  const tag = tagNode?.dataset.tag;

  toggleActiveTag(tag);
  emit('tag-selected', activeTags.value);
};

const toggleActiveTag = (activeTag: string | undefined) => {
  if (!activeTag) {
    return;
  }

  if (activeTags.value.includes(activeTag)) {
    const index = activeTags.value.indexOf(activeTag);
    activeTags.value.splice(index, 1);
  } else {
    activeTags.value.push(activeTag);
  }
};
</script>
