<!--
SearchPage.vue
Route: /
Responsibnle for: keyword input, triggering GitHub seach, displaying results.
Pagination and filtering will be added in a later pass
-->
<script setup>
import { ref } from "vue";
import { searchRepositories } from "../services/github";
import RepoCard from "../components/RepoCard.vue";
import { useFavorites } from "../composables/useFavorites";
import { useDebounce } from "../composables/useDebounce";

//Favorites
const { isFavorite, toggleFavorite } = useFavorites();

// State

/** @type {import('vue').Ref<string>} The current search input value */
const query = ref("");

/** @type {import('vue').Ref<Array>} Results returned from the GitHub API */
const results = ref([]);

/** @type {import('vue').Ref<boolean>} True while the API request is in flight */
const loading = ref(false);

/** @type {import('vue').Ref<string|null>} Holds error message if request fails */
const error = ref(null);

// Methods

/**
 * Triggered on form submit.
 * Calls the GitHub search API and stores results in state.
 * Handles loading and error states.
 */

async function handleSearch() {
  console.log("query:", query.value);
  if (!query.value.trim()) return;

  loading.value = true;
  error.value = null;
  results.value = [];

  try {
    const data = await searchRepositories(query.value);
    results.value = data.items;
    console.log("Seach resuls", results.value);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

const debounceSearch = useDebounce(handleSearch, 400);

/**
 * Toggles a repo's favorite status via the useFavorites composable.
 * @param {Object} repo - GitHub repo object
 */
function handleFavorite(repo) {
  toggleFavorite(repo);
  console.log(
    "favorites:",
    isFavorite(repo) ? "added" : "removed",
    repo.full_name,
  );
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <!-- Search bar -->
    <div class="flex gap-3">
      <input
        v-model="query"
        type="text"
        placeholder="Search repositories..."
        @input="debounceSearch"
        class="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2 text-sm text-gray-100 placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
      />
      <button
        :disabled="loading"
        @click="handleSearch"
        class="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50 transition-colors"
      >
        {{ loading ? "Searching..." : "Search" }}
      </button>
    </div>

    <!-- Error state -->
    <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

    <!-- Empty state -->
    <p
      v-if="!loading && results.length === 0 && !error"
      class="text-sm text-gray-500"
    >
      Search for a GitHub repository to get started.
    </p>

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
