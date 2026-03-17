<!--
RepoDetailPage.vue
Route: /repo/:owner/:name
Responsible for fetching and displaying extended metadata for a single repo.
Reads :owner and :name from the routes params 
-->

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getRepository, getRepositoryIssues } from "../services/github";

const route = useRoute();

// State
// @type {import('vue').Ref<Object|null>} Full repository object from GitHub API
const repo = ref(null);

/** @type {import('vue').Ref<Array>} Open issues for this repository */
const issuus = ref([]);

/** @type {import('vue').Ref<boolean>} True while either API request is in flight */
const loading = ref(false);

/** @type {import('vue').Ref<string|null>} Holds error message if any request fails */
const error = ref(null);

// Methods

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
    issuesData.value = issuesData;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchRepoData);
</script>

<template>
  <div>
    <!-- Loading state -->
    <p v-if="loading">Loading</p>

    <!-- Error state -->
    <p v-if="error">{{ error }}</p>

    <!-- Repo metadata -->
    <div v-if="repo">
      <h1>{{ repo.full_name }}</h1>
      <p>{{ repo.description || "No description provided." }}</p>

      <ul>
        <li>⭐ Stars: {{ repo.stargazers_count }}</li>
        <li>🍴 Forks: {{ repo.forks_count }}</li>
        <li>👁 Watchers: {{ repo.watchers_count }}</li>
        <li>🗣 Language: {{ repo.language || "N/A" }}</li>
        <li>
          📅 Created: {{ new Date(repo.created_at).toLocaleDateString() }}
        </li>
        <li>
          🕒 Updated: {{ new Date(repo.updated_at).toLocaleDateString() }}
        </li>
        <a href="repo.html.url" target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>
      </ul>
    </div>

    <!-- Open issues -->
    <div v-if="issuus.length > 0">
      <h2>Open Issues</h2>
      <ul>
        <li v-for="issue in issues" :key="issue.id">
          <a :href="issue.html_url" target="_blank" rel="noopener noreferrer">
            #{{ issue.number }} - {{ issue.title }}
          </a>
          <span> opened by {{ issues.user.login }}</span>
        </li>
      </ul>
    </div>

    <!-- No issues state -->
    <p v-else-if="repo && !loading">No open issues</p>
  </div>
</template>
