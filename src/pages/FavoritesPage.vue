<!--
  FavoritesPage.vue
  Route: /favorites
  Responsible for: reading saved favorites from localStorage and displaying them.
  Shows an empty state when no favorites exist.
-->

<script setup>
import RepoCard from '../components/RepoCard.vue'
import { useFavorites } from '../composables/useFavorites'

const { favorites, toggleFavorite } = useFavorites()
</script>

<template>
  <div class="flex flex-col gap-8">
    <h1 class="text-xl font-semibold text-gray-100">Saved Repositories</h1>

    <!-- Empty state -->
    <p v-if="favorites.length === 0" class="text-sm text-gray-500">
      No favorites saved yet. Search for repositories and save them here.
    </p>

    <!-- Favorites grid -->
    <div
      v-else
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <RepoCard
        v-for="repo in favorites"
        :key="repo.id"
        :repo="repo"
        @toggle-favorite="toggleFavorite"
      />
    </div>
  </div>
</template>