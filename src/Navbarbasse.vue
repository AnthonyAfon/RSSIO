<template>
  <nav class="bottom-nav" aria-label="Bottom navigation">
    <button class="icon-btn" aria-label="Home">🏠</button>
    <button class="icon-btn" aria-label="Search">🔎</button>
    <button class="icon-btn" aria-label="Reels">🎬</button>
    <button class="icon-btn" aria-label="Shop">🛍️</button>
    <button class="icon-btn" aria-label="Profile">👤</button>
  </nav>
</template>

<script setup></script>

<style scoped>
.bottom-nav {
  position: sticky;
  bottom: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  border-top: 1px solid var(--border);
  background: var(--bg);
  padding: 6px 0;
}
</style>
