<!--
  SearchPage.vue
  Route: /
  Responsible for: keyword input, triggering GitHub search, displaying results.
  Pagination and filtering will be added in a later pass.
-->

<script setup>
import { ref } from 'vue'
import { searchRepositories } from '../services/github'
import RepoCard from '../components/RepoCard.vue'
import { useFavorites } from '../composables/useFavorites'
import { useDebounce } from '../composables/useDebounce'

// Favorites
const { isFavorite, toggleFavorite } = useFavorites()

// State
/** @type {import('vue').Ref<string>} The current search input value */
const query = ref('')

/** @type {import('vue').Ref<Array>} Results returned from the GitHub API */
const results = ref([])

/** @type {import('vue').Ref<number>} Total results count from GitHub API */
const totalCount = ref(0)

/** @type {import('vue').Ref<boolean>} True while the API request is in flight */
const loading = ref(false)

/** @type {import('vue').Ref<string|null>} Holds error message if request fails */
const error = ref(null)

// Methods

/**
 * Triggered on form submit or debounced input.
 * Calls the GitHub search API and stores results in state.
 */
async function handleSearch() {
  if (!query.value.trim()) return

  loading.value = true
  error.value = null
  results.value = []

  try {
    const data = await searchRepositories(query.value)
    results.value = data.items
    totalCount.value = data.total_count
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

/**
 * Toggles a repo's favorite status via the useFavorites composable.
 * @param {Object} repo - GitHub repo object
 */
function handleFavorite(repo) {
  toggleFavorite(repo)
}

/** Debounced version of handleSearch — fires 400ms after the user stops typing */
const debouncedSearch = useDebounce(handleSearch, 400)
</script>

<template>
  <div class="mx-auto max-w-7xl">

    <!-- Hero search area -->
    <div class="mb-8 flex flex-col items-center gap-4 pt-8 text-center">
      <h1 class="text-2xl font-bold text-gray-100 sm:text-3xl">Search GitHub Repositories</h1>
      <p class="text-sm text-gray-500">Find and save your favorite open source projects</p>

      <!-- Search bar -->
      <div class="flex w-full max-w-2xl gap-2">
        <input
          v-model="query"
          type="text"
          placeholder="Search repositories..."
          @input="debouncedSearch"
          @keyup.enter="handleSearch"
          class="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
        />
        <button
          :disabled="loading"
          @click="handleSearch"
          class="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50 transition-colors whitespace-nowrap"
        >
          {{ loading ? 'Searching...' : 'Search' }}
        </button>
      </div>
    </div>

    <!-- Error state -->
    <p v-if="error" class="mb-4 text-sm text-red-400">{{ error }}</p>

    <!-- Results count -->
    <p v-if="results.length > 0" class="mb-4 text-xs text-gray-500">
      Showing {{ results.length }} of {{ totalCount.toLocaleString() }} results for
      <span class="text-gray-300">"{{ query }}"</span>
    </p>

    <!-- Empty state -->
    <div
      v-if="!loading && results.length === 0 && !error && !query"
      class="flex flex-col items-center gap-2 py-20 text-center"
    >
      <p class="text-sm text-gray-500">Enter a keyword above to search repositories.</p>
    </div>

    <!-- No results state -->
    <div
      v-if="!loading && results.length === 0 && !error && query"
      class="flex flex-col items-center gap-2 py-20 text-center"
    >
      <p class="text-sm text-gray-400">No results found for <span class="text-gray-200">"{{ query }}"</span></p>
    </div>

    <!-- Results grid -->
    <div
      v-if="results.length > 0"
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <RepoCard
        v-for="repo in results"
        :key="repo.id"
        :repo="repo"
        @toggle-favorite="handleFavorite"
      />
    </div>
  </div>
</template>