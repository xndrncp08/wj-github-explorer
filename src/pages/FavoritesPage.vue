<!--
FavoritesPage.vue
route: /favorites
Responsible for reading saves favorites from localStorage and displaying them,
shows an empty state when no favorite exists 
-->

<script setup>
import RepoCard from "../components/RepoCard.vue";
import { useFavorites } from "../composables/useFavorites";

const { favorites, togglefavorite } = useFavorites();
</script>

<template>
  <div>
    <h1>Favorites</h1>

    <!-- Empty State -->
    <p v-if="favorites.legth === 0">No favorites saved yet.</p>

    <!-- Favotites List -->
    <ul v-else>
      <li v-for="repo in favorites" :key="repo.id">
        <RepoCard :repo="repo" @toggle-favorite="togglefavorite" />
      </li>
    </ul>
  </div>
</template>
