<!--
  FavoritesPage.vue
  Route: /favorites
  Responsible for: reading saved favorites from localStorage and displaying them.
  Shows an empty state when no favorites exist.

  Notes:
  - Favorites are managed via the useFavorites composable (singleton pattern)
  - Removing a favorite here updates localStorage and reactively removes the card
  - The empty state uses a Bookmark icon from lucide-vue-next for visual context
-->

<script setup>
import RepoCard from '../../components/repo/RepoCard.vue'
import { useFavorites } from '../../composables/useFavorites'
import { Bookmark } from 'lucide-vue-next'

// Pull favorites array and toggle function from the shared composable
const { favorites, toggleFavorite } = useFavorites()
</script>

<template>
  <div class="mx-auto max-w-7xl">

    <!-- Page header — shows live count of saved repositories -->
    <div class="mb-8 pt-8 flex flex-col gap-1">
      <h1>Saved Repositories</h1>
      <p class="text-sm text-gray-500">
        {{ favorites.length }} {{ favorites.length === 1 ? 'repository' : 'repositories' }} saved
      </p>
    </div>

    <!--
      Empty state — shown when no favorites exist in localStorage.
      Guides the user back to search to add their first favorite.
    -->
    <div
      v-if="favorites.length === 0"
      class="flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-white/5 py-20 text-center"
    >
      <Bookmark class="h-8 w-8 text-gray-700" />
      <p class="text-sm text-gray-400">No favorites saved yet.</p>
      <p class="text-xs text-gray-600">Search for repositories and click Save to add them here.</p>
    </div>

    <!--
      Favorites grid — renders one RepoCard per saved repository.
      toggleFavorite is passed down so unsaving works directly from this page.
      Grid is responsive: 1 col on mobile, 2 on sm, 3 on lg.
    -->
    <div
      v-else
      class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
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