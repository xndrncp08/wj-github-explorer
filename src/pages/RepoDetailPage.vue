<!--
  RepoDetailPage.vue
  Route: /repo/:owner/:name
  Responsible for: fetching and displaying extended repo metadata + open issues.
  Reads :owner and :name from the route params.
-->

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getRepository, getRepositoryIssues } from "../services/github";

const route = useRoute();
const router = useRouter();

// --- State ---

/** @type {import('vue').Ref<Object|null>} Full repository object from GitHub API */
const repo = ref(null);

/** @type {import('vue').Ref<Array>} Open issues for this repository */
const issues = ref([]);

/** @type {import('vue').Ref<boolean>} True while either API request is in flight */
const loading = ref(false);

/** @type {import('vue').Ref<string|null>} Holds error message if any request fails */
const error = ref(null);

// --- Methods ---

/**
 * Fetches repo metadata and open issues in parallel.
 * Runs once when the component is mounted.
 */
async function fetchRepoData() {
  const { owner, name } = route.params;

  loading.value = true;
  error.value = null;

  try {
    const [repoData, issuesData] = await Promise.all([
      getRepository(owner, name),
      getRepositoryIssues(owner, name),
    ]);

    repo.value = repoData;
    issues.value = issuesData;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchRepoData);
</script>

<template>
  <div class="mx-auto max-w-7xl">
    <!-- Back button -->
    <button
      @click="router.back()"
      class="mt-6 mb-8 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors"
    >
      ← Back
    </button>

    <!-- Loading state -->
    <p v-if="loading" class="text-sm text-gray-500">Loading...</p>

    <!-- Error state -->
    <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

    <!-- Repo content -->
    <div v-if="repo" class="flex flex-col gap-8">
      <!-- Header -->
      <div class="flex flex-col gap-2">
        <h1 class="text-2xl font-bold text-gray-100 sm:text-3xl break-word">
          {{ repo.full_name }}
        </h1>
        <p class="text-sm text-gray-400 max-w-2xl">
          {{ repo.description || "No description provided." }}
        </p>
        <a
          :href="repo.html_url"
          target="_blank"
          rel="noopener noreferrer"
          class="w-fit text-sm text-blue-400 hover:underline"
        >
          View on GitHub ↗
        </a>
      </div>

      <!-- Stats row -->
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div
          v-for="stat in [
            { label: 'Stars', value: repo.stargazers_count.toLocaleString() },
            { label: 'Forks', value: repo.forks_count.toLocaleString() },
            { label: 'Watchers', value: repo.watchers_count.toLocaleString() },
            { label: 'Language', value: repo.language || 'N/A' },
            {
              label: 'Created',
              value: new Date(repo.created_at).toLocaleDateString(),
            },
            {
              label: 'Updated',
              value: new Date(repo.updated_at).toLocaleDateString(),
            },
          ]"
          :key="stat.label"
          class="rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 text-center"
        >
          <p class="text-sm font-semibold text-gray-100 truncate">
            {{ stat.value }}
          </p>
          <p class="text-xs text-gray-500 mt-1">{{ stat.label }}</p>
        </div>
      </div>

      <!-- Open issues -->
      <div class="flex flex-col gap-4">
        <h2 class="text-lg font-semibold text-gray-100">
          Open Issues
          <span class="ml-2 text-sm font-normal text-gray-500"
            >({{ issues.length }})</span
          >
        </h2>

        <!-- No issues state -->
        <p v-if="issues.length === 0" class="text-sm text-gray-500">
          No open issues.
        </p>

        <!-- Issues list -->
        <ul v-else class="flex flex-col gap-2">
          <li
            v-for="issue in issues"
            :key="issue.id"
            class="rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 flex flex-col gap-1 hover:border-gray-600 transition-colors"
          >
            <a
              :href="issue.html_url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-blue-400 hover:underline"
            >
              #{{ issue.number }} — {{ issue.title }}
            </a>
            <span class="text-xs text-gray-500"
              >opened by {{ issue.user.login }}</span
            >
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
