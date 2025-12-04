<template>
  <header class="header">
    <div class="row">
      <div class="logo">Instaclone</div>
      <div class="spacer"></div>
      <button class="icon-btn" aria-label="Search">
        🔍
      </button>
      <button class="icon-btn" aria-label="Messages">
        ✉️
      </button>
    </div>
  </header>
</template>

<script setup></script>

<style scoped>
.header { padding: 10px 12px; }
.logo {
  font-weight: 700;
  font-size: 20px;
  letter-spacing: 0.5px;
}
.spacer { flex: 1; }
</style>

<template>
  <router-link to="/connexion" class="Connexion">Créer un compte</router-link>
</template>

<style scoped>
.signup-link {
  color: #0095f6;
  text-decoration: none;
  font-weight: bold;
  margin-left: auto;
}
</style>
