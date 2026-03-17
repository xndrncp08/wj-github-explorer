<!--
  RepoDetailPage.vue
  Route: /repo/:owner/:name
  Responsible for: fetching and displaying extended repo metadata + open issues.
  Reads :owner and :name from the route params.
-->

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getRepository, getRepositoryIssues } from '../services/github'

const route = useRoute()

// --- State ---

/** @type {import('vue').Ref<Object|null>} Full repository object from GitHub API */
const repo = ref(null)

/** @type {import('vue').Ref<Array>} Open issues for this repository */
const issues = ref([])

/** @type {import('vue').Ref<boolean>} True while either API request is in flight */
const loading = ref(false)

/** @type {import('vue').Ref<string|null>} Holds error message if any request fails */
const error = ref(null)

// --- Methods ---

/**
 * Fetches repo metadata and open issues in parallel.
 * Runs once when the component is mounted.
 */
async function fetchRepoData() {
  const { owner, name } = route.params

  loading.value = true
  error.value = null

  try {
    const [repoData, issuesData] = await Promise.all([
      getRepository(owner, name),
      getRepositoryIssues(owner, name),
    ])

    repo.value = repoData
    issues.value = issuesData
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchRepoData)
</script>

<template>
  <div class="flex flex-col gap-8">
    <!-- Loading state -->
    <p v-if="loading" class="text-sm text-gray-500">Loading...</p>

    <!-- Error state -->
    <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

    <!-- Repo metadata -->
    <div v-if="repo" class="flex flex-col gap-6">
      <!-- Header -->
      <div class="flex flex-col gap-2">
        <h1 class="text-2xl font-bold text-gray-100">{{ repo.full_name }}</h1>
        <p class="text-sm text-gray-400">
          {{ repo.description || 'No description provided.' }}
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
      <div class="flex flex-wrap gap-4">
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ repo.stargazers_count.toLocaleString() }}</p>
          <p class="text-xs text-gray-500">Stars</p>
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ repo.forks_count.toLocaleString() }}</p>
          <p class="text-xs text-gray-500">Forks</p>
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ repo.watchers_count.toLocaleString() }}</p>
          <p class="text-xs text-gray-500">Watchers</p>
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ repo.language || 'N/A' }}</p>
          <p class="text-xs text-gray-500">Language</p>
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ new Date(repo.created_at).toLocaleDateString() }}</p>
          <p class="text-xs text-gray-500">Created</p>
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 text-center">
          <p class="text-lg font-semibold text-gray-100">{{ new Date(repo.updated_at).toLocaleDateString() }}</p>
          <p class="text-xs text-gray-500">Updated</p>
        </div>
      </div>

      <!-- Open issues -->
      <div class="flex flex-col gap-4">
        <h2 class="text-lg font-semibold text-gray-100">Open Issues</h2>

        <!-- No issues state -->
        <p v-if="issues.length === 0" class="text-sm text-gray-500">
          No open issues.
        </p>

        <!-- Issues list -->
        <ul v-else class="flex flex-col gap-2">
          <li
            v-for="issue in issues"
            :key="issue.id"
            class="rounded-md border border-gray-800 bg-gray-900 px-4 py-3 flex flex-col gap-1"
          >
            <a
              :href="issue.html_url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-blue-400 hover:underline"
            >
              #{{ issue.number }} — {{ issue.title }}
            </a>
            <span class="text-xs text-gray-500">opened by {{ issue.user.login }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>