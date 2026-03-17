<!--
  RepoCard.vue
  Reusable card component for displaying a single repository summary.
  Used on: SearchPage, FavoritesPage
  
  Props:
    - repo (Object, required): A repository object from the GitHub API
  
  Emits:
    - toggle-favorite: Emitted when the favorite button is clicked, passes the repo object
-->

<script setup>
import { RouterLink } from "vue-router";
import { useFavorites } from "../composables/useFavorites";

const { isFavorite, toggleFavorite } = useFavorites();

// Placeholder — favorites logic will be handled in a composable later
// function handleFavorite(repo) {
//   console.log("toggle favorite:", repo.full_name);
// }

defineProps({
  /**
   * A single repository object from the API
   * Expected fields: id, full_name, owner, description,
   * stargazers_count, language, updated_at, html_url
   */

  repo: {
    type: Object,
    required: true,
  },
});

defineEmits(["toggle-favorite"]);
</script>

<template>
  <div
    class="flex flex-col gap-3 rounded-lg border border-gray-800 bg-gray-900 p-4 hover:border-gray-600 transition-colors h-full"
  >
    <!-- Repo name links to detail page -->
    <RouterLink
      :to="`/repo/${repo.owner.login}/${repo.name}`"
      class="text-sm font-semibold text-blue-400 hover:underline break-word"
    >
      {{ repo.full_name }}
    </RouterLink>

    <!-- description -->
    <p class="text-xs text-gray-400 line-clamp-2 flex-1">
      {{ repo.description || "No description provided" }}
    </p>

    <!-- Meta row -->
    <div class="flex flex-wrap items-center gap-3 test-xs text-gray-500">
      <span class="flex items-center gap-1">
        <span>⭐</span>
        <span>{{ repo.stargazers_count }}</span>
      </span>
      <span class="flex items-center gap-1">
        <span>🗣</span>
        <span>{{ repo.language || "N/A" }}</span>
      </span>
      <span class="flex items-center gap-1">
        <span>🕒</span>
        <span>{{ new Date(repo.updated_at).toLocaleDateString() }}</span>
      </span>
    </div>

    <!-- Favorites button -->
    <button
      @click="$emit('toggle-favorite', repo)"
      class="w-fit rounded-md border px-3 py-1 text-xs transition-colors"
      :class="
        isFavorite(repo)
          ? 'border-yellow-500 text-yellow-400 hover:bg-yellow-500/10'
          : 'border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'
      "
    >
      {{ isFavorite(repo) ? "★ Saved" : "☆ Save" }}
    </button>
  </div>
</template>
