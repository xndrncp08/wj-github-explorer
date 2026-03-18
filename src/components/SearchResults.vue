<!--
  SearchResults.vue
  Responsible for: results count, repo card grid, and load more button.
  Used on: SearchPage

  Props:
    - results (Array): current list of repo results
    - totalCount (Number): total results from GitHub API
    - query (String): current search query (shown in results count)
    - hasMore (Boolean): whether more results can be loaded
    - loadingMore (Boolean): true while load more request is in flight

  Emits:
    - load-more: emitted when the Load More button is clicked
    - toggle-favorite: emitted when a RepoCard favorite button is clicked
-->

<script setup>
import RepoCard from './RepoCard.vue'

defineProps({
  /** Current list of repository results */
  results: {
    type: Array,
    required: true,
  },

  /** Total result count from GitHub API */
  totalCount: {
    type: Number,
    default: 0,
  },

  /** Current search query — shown in results count label */
  query: {
    type: String,
    default: '',
  },

  /** True when more results exist beyond what's currently loaded */
  hasMore: {
    type: Boolean,
    default: false,
  },

  /** True while a load more request is in flight */
  loadingMore: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['load-more', 'toggle-favorite'])
</script>

<template>
  <div class="flex flex-col gap-4">

    <!-- Results count label -->
    <p class="text-xs text-gray-500">
      Showing {{ results.length }} of {{ totalCount.toLocaleString() }} results for
      <span class="text-gray-300">"{{ query }}"</span>
    </p>

    <!-- Results grid — responsive: 1 col mobile, 2 sm, 3 lg -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RepoCard
        v-for="repo in results"
        :key="repo.id"
        :repo="repo"
        @toggle-favorite="$emit('toggle-favorite', repo)"
      />
    </div>

    <!-- Load More button — only shown when more results exist -->
    <div v-if="hasMore" class="flex justify-center pt-4">
      <button
        @click="$emit('load-more')"
        :disabled="loadingMore"
        class="rounded-lg border border-white/10 bg-white/5 px-6 py-2 text-sm text-gray-400 transition-all hover:border-white/20 hover:text-white disabled:opacity-50"
      >
        {{ loadingMore ? 'Loading...' : 'Load More' }}
      </button>
    </div>

  </div>
</template>