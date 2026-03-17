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
</script>

<template>
  <div>
    <!-- Search input and trigger -->
    <input v-model="query" type="text" placeholder="Search repositories..." />
    <button :disabled="loading" @click="handleSearch">
      {{ loading ? "Searching..." : "Search" }}
    </button>

    <!--Error State-->
    <p v-if="error">{{ error }}</p>

    <!--Empty State-->
    <p v-if="!loading && results.length === 0 && !error">No resuls yet</p>

    <!--Raw Results-->
    <ul v-if="results.length > 0">
      <li v-for="repo in results" :key="repo.id">
        <RepoCard :repo="repo" @toggle-favorite="handleFavorite" />
      </li>
    </ul>
  </div>
</template>
