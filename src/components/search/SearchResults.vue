<!--
  SearchResults.vue
  Responsible for: results count, language filter, sort controls, repo card grid, and load more.
  Used on: SearchPage

  Notes:
  - Filtering and sorting are client-side — no extra API calls needed
  - Language options are derived dynamically from the current results
  - Filter runs first, then sort is applied to the filtered set

  Props:
    - results: current list of repo results
    - totalCount: total results from GitHub API
    - query: current search query (shown in results count)
    - hasMore: whether more results can be loaded
    - loadingMore: true while load more request is in flight

  Emits:
    - load-more: emitted when the Load More button is clicked
    - toggle-favorite: emitted when a RepoCard favorite button is clicked
-->

<script setup>
import { ref, computed } from 'vue'
import RepoCard from '../repo/RepoCard.vue'

const props = defineProps({
  results: { type: Array, required: true },
  totalCount: { type: Number, default: 0 },
  query: { type: String, default: '' },
  hasMore: { type: Boolean, default: false },
  loadingMore: { type: Boolean, default: false },
})

defineEmits(['load-more', 'toggle-favorite'])

//Filter & Sort State

const selectedLanguage = ref('') // empty string means show all languages
const sortBy = ref('') // empty string means default API order

//Computed

const languageOptions = computed(() => {
  const langs = props.results.map((r) => r.language).filter(Boolean) // remove null/undefined languages
  return [...new Set(langs)].sort() // dedupe and sort alphabetically
})

const filteredAndSorted = computed(() => {
  let list = [...props.results] // copy to avoid mutating the prop

  if (selectedLanguage.value) {
    list = list.filter((r) => r.language === selectedLanguage.value) // apply language filter
  }

  if (sortBy.value === 'stars') {
    list.sort((a, b) => b.stargazers_count - a.stargazers_count) // highest stars first
  } else if (sortBy.value === 'updated') {
    list.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)) // most recently updated first
  }

  return list
})
</script>

<template>
  <div class="flex flex-col gap-4">

    <!-- Results count — shows filtered count vs total from API -->
    <p class="text-xs text-gray-500">
      Showing {{ filteredAndSorted.length }} of {{ totalCount.toLocaleString() }} results for
      <span class="text-gray-300">"{{ query }}"</span>
    </p>

    <!-- Filter and sort controls -->
    <div class="flex flex-wrap items-center gap-3">

      <!-- Language filter — options built from current result set -->
      <select
        v-model="selectedLanguage"
        class="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 outline-none focus:border-white/20 transition-colors"
      >
        <option value="">All Languages</option>
        <option v-for="lang in languageOptions" :key="lang" :value="lang">
          {{ lang }}
        </option>
      </select>

      <!-- Sort control — default order, stars, or recently updated -->
      <select
        v-model="sortBy"
        class="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 outline-none focus:border-white/20 transition-colors"
      >
        <option value="">Default Order</option>
        <option value="stars">Most Stars</option>
        <option value="updated">Recently Updated</option>
      </select>

      <!-- Clear button — only visible when a filter or sort is active -->
      <button
        v-if="selectedLanguage || sortBy"
        @click="selectedLanguage = ''; sortBy = ''"
        class="text-xs text-gray-600 hover:text-gray-400 transition-colors"
      >
        Clear filters
      </button>
    </div>

    <!-- Results grid — uses filteredAndSorted instead of raw results -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RepoCard
        v-for="repo in filteredAndSorted"
        :key="repo.id"
        :repo="repo"
        @toggle-favorite="$emit('toggle-favorite', repo)"
      />
    </div>

    <!-- Load More — fetches from API, not from filtered list -->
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