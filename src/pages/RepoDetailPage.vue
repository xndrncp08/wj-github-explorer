<!--
  RepoDetailPage.vue
  Route: /repo/:owner/:name
  Responsible for: fetching and displaying extended repo metadata + open issues.
  Reads :owner and :name from the route params.

  Note that
  - Both API calls (repo metadata and issues) are fired in parallel
    for better performance instead of sequential awaits
  - Issues are capped at 10 by default
-->

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getRepository, getRepositoryIssues } from "../services/github";
import {
  Star,
  GitFork,
  Eye,
  Code,
  Calendar,
  Clock,
  ArrowLeft,
  CircleDot,
} from "lucide-vue-next";

// useRoute gives access to :owner and :name params from the URL
const route = useRoute();

// useRouter allows programmatic navigation (e.g. going back)
const router = useRouter();

// State

/** @type {import('vue').Ref<Object|null>} Full repository object from GitHub API */
const repo = ref(null);

/** @type {import('vue').Ref<Array>} Open issues for this repository */
const issues = ref([]);

/** @type {import('vue').Ref<boolean>} True while either API request is in flight */
const loading = ref(false);

/** @type {import('vue').Ref<string|null>} Holds error message if any request fails */
const error = ref(null);

// Methods

/**
 * Fetches repo metadata and open issues in parallel.
 * Promise.all is used so both requests fire simultaneously
 * rather than waiting for one to finish before starting the other.
 * Runs once when the component is mounted.
 */
async function fetchRepoData() {
  // Extract dynamic route params from the URL
  const { owner, name } = route.params;

  loading.value = true;
  error.value = null;

  try {
    //fire both requests simultaneously
    const [repoData, issuesData] = await Promise.all([
      getRepository(owner, name),
      getRepositoryIssues(owner, name),
    ]);

    repo.value = repoData;
    issues.value = issuesData;
  } catch (err) {
    // Any failed request sets the error state and hides the content
    error.value = err.message;
  } finally {
    // Always runs — ensures loading spinner is removed
    loading.value = false;
  }
}

// trigger the fetch as soon as the component is mounted
onMounted(fetchRepoData);
</script>

<template>
  <div class="mx-auto max-w-4xl">
    <!--
      Back button uses router.back() instead of a hardcoded route
      so it works whether the user came from search or favorites
    -->
    <button
      @click="router.back()"
      class="mt-6 mb-8 flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-300 transition-colors"
    >
      <ArrowLeft class="h-3.5 w-3.5" />
      Back
    </button>

    <!-- Loading state — shown while API requests are in flight -->
    <p v-if="loading" class="text-sm text-gray-500">Loading...</p>

    <!-- Error state — shown if either API request fails (e.g. 404, rate limit) -->
    <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

    <!-- Main content — only renders once repo data is available -->
    <div v-if="repo" class="flex flex-col gap-8">
      <!-- Header  -->
      <div class="flex flex-col gap-3 items-center text-center">
        <div class="flex flex-col gap-1">
          <!-- Owner login displayed separately -->
          <span class="text-sm text-gray-500">{{ repo.owner.login }}</span>
          <h1 class="break-word">{{ repo.name }}</h1>
        </div>
        <p class="max-w-2xl text-sm leading-relaxed text-gray-400">
          {{ repo.description || "No description provided." }}
        </p>

        <!--Opens the repo in a new tab-->
        <a
          :href="repo.html_url"
          target="_blank"
          rel="noopener noreferrer"
          class="w-fit text-xs text-blue-400 hover:underline"
        >
          View on GitHub ↗
        </a>
      </div>

      <!--
        Stats row — uses a data driven approach with an inline array
        so all 6 stats share the same markup. 
      -->
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <div
          v-for="stat in [
            {
              label: 'Stars',
              value: repo.stargazers_count.toLocaleString(),
              icon: Star,
            },
            {
              label: 'Forks',
              value: repo.forks_count.toLocaleString(),
              icon: GitFork,
            },
            {
              label: 'Watchers',
              value: repo.watchers_count.toLocaleString(),
              icon: Eye,
            },
            { label: 'Language', value: repo.language || 'N/A', icon: Code },
            {
              label: 'Created',
              value: new Date(repo.created_at).toLocaleDateString(),
              icon: Calendar,
            },
            {
              label: 'Updated',
              value: new Date(repo.updated_at).toLocaleDateString(),
              icon: Clock,
            },
          ]"
          :key="stat.label"
          class="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
        >
          <!-- Dynamic icon component -->
          <component :is="stat.icon" class="h-3.5 w-3.5 text-gray-600" />
          <div>
            <p class="text-sm font-semibold text-gray-100 truncate">
              {{ stat.value }}
            </p>
            <p class="text-xs text-gray-600 mt-0.5">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <!-- Open issues section -->
      <div class="flex flex-col gap-4">
        <!-- Section heading with issue count badge -->
        <div class="flex items-center gap-2">
          <h2>Open Issues</h2>
          <span
            class="rounded-full border border-white/5 bg-white/5 px-2 py-0.5 text-xs text-gray-500"
          >
            {{ issues.length }}
          </span>
        </div>

        <!-- Empty state — shown when repo has no open issues -->
        <p v-if="issues.length === 0" class="text-sm text-gray-600">
          No open issues.
        </p>

        <!--Issues list-->
        <ul v-else class="flex flex-col gap-2">
          <li
            v-for="issue in issues"
            :key="issue.id"
            class="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 transition-colors hover:border-white/10 text-left"
          >
            <!-- Green dot indicates issue is open-->
            <CircleDot class="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-500" />
            <div class="flex flex-col gap-0.5">
              <a
                :href="issue.html_url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-gray-200 hover:text-white transition-colors"
              >
                {{ issue.title }}
              </a>
              <!-- Issue number and author for quick identification -->
              <span class="text-xs text-gray-600">
                #{{ issue.number }} · opened by {{ issue.user.login }}
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
