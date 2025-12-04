import { ref } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import StoryList from './components/StoryList.vue'
import FeedPost from './components/FeedPost.vue'
import NavbarBottom from './components/NavbarBottom.vue'

<template>
  <div>
    <Router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<template>
  <div class="container">
    <HeaderBar />
    <div class="separator"></div>
    <StoryList :stories="stories" />
    <section aria-label="Feed">
      <FeedPost
        v-for="post in posts"
        :key="post.id"
        :post="post"
        @toggle-like="toggleLike(post.id)"
      />
    </section>
    <NavbarBottom />
  </div>
</template>

<script setup>

const stories = ref([
  { id: 1, username: 'camille', avatar: 'https://i.pravatar.cc/64?img=12', seen: false },
  { id: 2, username: 'leo', avatar: 'https://i.pravatar.cc/64?img=7', seen: true },
  { id: 3, username: 'ines', avatar: 'https://i.pravatar.cc/64?img=3', seen: false },
  { id: 4, username: 'yass', avatar: 'https://i.pravatar.cc/64?img=21', seen: false },
])

const posts = ref([
  {
    id: 101,
    user: { username: 'anthony', avatar: 'https://i.pravatar.cc/64?img=5' },
    image: 'https://images.unsplash.com/photo-1521335629791-ce4aec67dd66?q=80&w=1200&auto=format&fit=crop',
    liked: false,
    likesCount: 463,
    caption: 'Vue Instagram clone • @vuejs',
    timeAgo: '23 h',
  },
  {
    id: 102,
    user: { username: 'ryan', avatar: 'https://i.pravatar.cc/64?img=13' },
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    liked: true,
    likesCount: 128,
    caption: 'Skyline vibes',
    timeAgo: '3 h',
  },
])

function toggleLike(id) {
  const p = posts.value.find(x => x.id === id)
  if (!p) return
  p.liked = !p.liked
  p.likesCount += p.liked ? 1 : -1
}
</script>
