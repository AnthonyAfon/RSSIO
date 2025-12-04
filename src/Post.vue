<template>
  <article class="post">
    <header class="post-header">
      <img class="avatar" :src="post.user.avatar" :alt="`Avatar de ${post.user.username}`" />
      <div class="meta">
        <strong class="user">@{{ post.user.username }}</strong>
        <span class="time">{{ post.timeAgo }}</span>
      </div>
      <button class="icon-btn more" aria-label="More">⋮</button>
    </header>

    <div class="media">
      <img :src="post.image" :alt="`Photo de ${post.user.username}`" />
    </div>

    <div class="actions">
      <button class="icon-btn" @click="$emit('toggle-like')" aria-label="Like">
        <span :class="{ liked: post.liked }">❤</span>
      </button>
      <button class="icon-btn" aria-label="Comment">💬</button>
      <button class="icon-btn" aria-label="Share">✈️</button>
      <div class="spacer"></div>
      <button class="icon-btn" aria-label="Save">🔖</button>
    </div>

    <div class="stats">
      <strong>{{ post.likesCount }} likes</strong>
    </div>
    <p class="caption">
      <strong>@{{ post.user.username }}</strong>
      {{ ' ' + post.caption }}
    </p>
    <button class="view-comments">View all comments</button>

    <div class="comment-input">
      <input type="text" placeholder="Add a comment..." />
      <button class="post-btn">Post</button>
    </div>
  </article>
</template>

<script setup>
defineProps({
  post: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.post { border-bottom: 1px solid var(--border); margin-bottom: 8px; }
.post-header { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
.avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
.meta { display: flex; flex-direction: column; line-height: 1.1; }
.user { font-weight: 600; }
.time { font-size: 12px; color: var(--muted); }
.more { margin-left: auto; }

.media img { width: 100%; height: auto; display: block; }

.actions { display: flex; align-items: center; padding: 8px 6px; }
.actions .liked { color: #e91e63; }
.spacer { flex: 1; }

.stats { padding: 0 12px; }
.caption { padding: 4px 12px 10px; }
.view-comments {
  background: none; border: none; color: var(--muted);
  padding: 0 12px 10px; cursor: pointer;
}

.comment-input {
  display: flex; gap: 8px; padding: 8px 12px 12px;
  border-top: 1px solid var(--border);
}
.comment-input input {
  flex: 1; padding: 8px 10px; border: 1px solid var(--border); border-radius: 6px;
}
.post-btn {
  background: #0095f6; color: #fff; border: none; border-radius: 6px;
  padding: 8px 12px; cursor: pointer;
}
</style>
