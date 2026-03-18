<!--
  SearchPage.vue
  Acts as the orchestrator — manages all search state and delegates
  UI rendering to child components
  Notes:
  - Search is debounced (400ms) to avoid firing on every keystroke
  - Pagination uses "Load More" — results are appended, not replaced
  - Favorites state is managed by useFavorites composable (singleton)
-->

<script setup>
import { ref } from "vue";
import { searchRepositories } from "../../services/github";
import { useFavorites } from "../../composables/useFavorites";
import { useDebounce } from "../../composables/useDebounce";
import SearchBar from '../../components/search/SearchBar.vue'
import EmptyState from '../../components/search/EmptyState.vue'
import SearchResults from '../../components/search/SearchResults.vue'

// Pull toggleFavorite from the shared favorites composable
const { toggleFavorite } = useFavorites();

//Pagination State
/** @type {import('vue').Ref<number>} Tracks which page we're on — resets to 1 on new search */
const currentPage = ref(1);

/** @type {import('vue').Ref<boolean>} True when loaded results < total_count from API */
const hasMore = ref(false);

/** @type {import('vue').Ref<boolean>} True while a load more request is in flight */
const loadingMore = ref(false);

//Search State
/** @type {import('vue').Ref<string>} The current search query */
const query = ref("");

/** @type {import('vue').Ref<Array>} Results returned from the GitHub API */
const results = ref([]);

/** @type {import('vue').Ref<number>} Total result count returned by GitHub */
const totalCount = ref(0);

/** @type {import('vue').Ref<boolean>} True while the initial search request is in flight */
const loading = ref(false);

/** @type {import('vue').Ref<string|null>} Holds error message if any request fails */
const error = ref(null);

// Methods
/**
 * Fires a fresh search against the GitHub API.
 * Always resets to page 1 and clears previous results.
 * Triggered by SearchBar's @search emit.
 * @param {string} value - search query from SearchBar
 */
async function handleSearch(value) {
  // Accept value from SearchBar emit or use existing query
  if (value !== undefined) query.value = value;
  if (!query.value.trim()) return;

  // Reset pagination and results for every new search
  currentPage.value = 1;
  loading.value = true;
  error.value = null;
  results.value = [];

  try {
    const data = await searchRepositories(query.value, currentPage.value);
    results.value = data.items;
    totalCount.value = data.total_count;

    hasMore.value = results.value.length < data.total_count; // Show Load More only if there are more results than what we loaded
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

/**
 * Loads the next page and appends to existing results.
 * Triggered by SearchResults' @load-more emit.
 */
async function loadMore() {
  currentPage.value++; // advance to the next page before fetching
  loadingMore.value = true;

  try {
    const data = await searchRepositories(query.value, currentPage.value);
    results.value = [...results.value, ...data.items]; // Spread existing results + new page into a new array

    hasMore.value = results.value.length < data.total_count; // Re-check if there are still more results after this load
  } catch (err) {
    error.value = err.message;
  } finally {
    loadingMore.value = false;
  }
}

/**
 * Debounced wrapper — updates query and fires search 400ms after typing stops.
 */
const debouncedSearch = useDebounce((value) => {
  query.value = value;
  handleSearch();
}, 400);
</script>

<template>
  <div class="mx-auto max-w-7xl">
    <!-- Hero area — centered heading and SearchBar component -->
    <div class="mb-8 flex flex-col items-center gap-4 pt-8 text-center">
      <h1 class="text-2xl sm:text-4xl">Search GitHub Repositories</h1>
      <p class="text-sm text-gray-500">
        Find and save your favorite open source projects
      </p>

      <!-- SearchBar emits @search on button click/Enter-->
      <SearchBar
        :loading="loading"
        @search="handleSearch"
        @update:query="debouncedSearch"
      />
    </div>

    <!-- Error state -->
    <p v-if="error" class="mb-4 text-sm text-red-400">{{ error }}</p>

    <!-- Idle empty state-->
    <EmptyState
      v-if="!loading && results.length === 0 && !error && !query"
      type="idle"
    />

    <!-- No results state -->
    <EmptyState
      v-if="!loading && results.length === 0 && !error && query"
      type="no-results"
      :query="query"
    />

    <!--
      handles the grid, count label, and Load More button.
    -->
    <SearchResults
      v-if="results.length > 0"
      :results="results"
      :total-count="totalCount"
      :query="query"
      :has-more="hasMore"
      :loading-more="loadingMore"
      @load-more="loadMore"
      @toggle-favorite="toggleFavorite"
    />
  </div>
</template>
