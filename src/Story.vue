<template>
  <section class="stories" aria-label="Stories">
    <div class="scroll">
      <button
        v-for="s in stories"
        :key="s.id"
        class="story"
        :class="{ seen: s.seen }"
        title="@{{ s.username }}"
      >
        <img :src="s.avatar" :alt="`Avatar de ${s.username}`" />
        <span class="username">{{ s.username }}</span>
      </button>
    </div>
  </section>
</template>

<script setup>
defineProps({
  stories: { type: Array, required: true }
})
</script>

<style scoped>
.stories { padding: 8px 12px; }
.scroll { display: flex; gap: 12px; overflow-x: auto; }
.story {
  display: grid; place-items: center; gap: 6px;
  background: none; border: none; cursor: pointer;
}
.story img {
  width: 64px; height: 64px; border-radius: 50%;
  border: 3px solid #f56040; /* ring story */
  object-fit: cover;
}
.story.seen img { border-color: #d1d1d1; }
.username { font-size: 12px; color: var(--muted); }
</style>
