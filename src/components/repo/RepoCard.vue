<!--
  RepoCard.vue
  Reusable card component for displaying a single repository summary.
  Used on: SearchPage, FavoritesPage

  Notes:
  - useFavorites is a singleton composable — state is shared across all card instances
  - isFavorite checks by repo.id so it works correctly across pages
  - The favorite button emits toggle-favorite AND calls toggleFavorite directly
    via the composable so the star fill updates instantly without waiting for parent
-->

<script setup>
import { RouterLink } from "vue-router";
import { useFavorites } from '../../composables/useFavorites'
import { Star, GitFork, Clock } from "lucide-vue-next";

const { isFavorite, toggleFavorite } = useFavorites();

defineProps({
  repo: {
    type: Object,
    required: true,
  },
});

defineEmits(["toggle-favorite"]);
</script>

<template>
  <div
    class="group relative flex flex-col gap-4 rounded-xl border border-white/5 bg-white/5 p-5 transition-all duration-200 hover:border-white/10 hover:bg-white/10"
  >
    <!-- Top row: owner/name on the left, favorite button on the right -->
    <div class="flex items-start justify-between gap-3">
      <RouterLink
        :to="`/repo/${repo.owner.login}/${repo.name}`"
        class="flex flex-col gap-0.5"
      >
        <!-- Owner shown as muted label above repo name for visual hierarchy -->
        <span class="text-xs text-gray-500">{{ repo.owner.login }}</span>
        <span
          class="text-sm font-semibold text-gray-100 group-hover:text-white transition-colors"
        >
          {{ repo.name }}
        </span>
      </RouterLink>

      <!-- Favorite button — filled star when saved, outline when not -->
      <button
        @click="$emit('toggle-favorite', repo)"
        class="shrink-0 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-all duration-200"
        :class="
          isFavorite(repo)
            ? 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400'
            : 'border-white/5 text-gray-600 hover:border-white/10 hover:text-gray-400'
        "
      >
        <Star
          class="h-3 w-3"
          :fill="isFavorite(repo) ? 'currentColor' : 'none'"
        />
        {{ isFavorite(repo) ? "Saved" : "Save" }}
      </button>
    </div>

    <!-- Description — left-aligned, clamped to 2 lines to keep cards uniform height -->
    <p
      class="text-left text-xs leading-relaxed text-gray-500 line-clamp-2 flex-1"
    >
      {{ repo.description || "No description provided." }}
    </p>

    <!-- Meta row — stars, language, last updated -->
    <div class="flex items-center gap-3 text-xs text-gray-600">
      <span class="flex items-center gap-1">
        <Star class="h-3 w-3" />
        {{ repo.stargazers_count.toLocaleString() }}
      </span>
      <span class="text-gray-700">·</span>
      <span class="flex items-center gap-1">
        <GitFork class="h-3 w-3" />
        {{ repo.language || "N/A" }}
      </span>
      <span class="text-gray-700">·</span>
      <span class="flex items-center gap-1">
        <Clock class="h-3 w-3" />
        {{ new Date(repo.updated_at).toLocaleDateString() }}
      </span>
    </div>
  </div>
</template>
