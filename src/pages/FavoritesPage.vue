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
  <div class="mx-auto max-w-7xl">

    <!-- Page header -->
    <div class="mb-8 pt-8">
      <h1 class="text-2xl font-bold text-gray-100 sm:text-3xl">Saved Repositories</h1>
      <p class="mt-1 text-sm text-gray-500">
        {{ favorites.length }} {{ favorites.length === 1 ? 'repository' : 'repositories' }} saved
      </p>
    </div>

    <!-- Empty state -->
    <div
      v-if="favorites.length === 0"
      class="flex flex-col items-center gap-3 py-20 text-center"
    >
      <p class="text-sm text-gray-400">No favorites saved yet.</p>
      <p class="text-xs text-gray-600">Search for repositories and click Save to add them here.</p>
    </div>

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