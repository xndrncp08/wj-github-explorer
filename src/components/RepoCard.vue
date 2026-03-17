<!--
  RepoCard.vue
  Reusable card component for displaying a single repository summary.
  Used on: SearchPage, FavoritesPage
  
  Props:
    - repo (Object, required): A repository object from the GitHub API
  
  Emits:
    - toggle-favorite: Emitted when the favorite button is clicked, passes the repo object
-->

<script setup>
// Placeholder — favorites logic will be handled in a composable later
function handleFavorite(repo) {
  console.log("toggle favorite:", repo.full_name);
}

defineProps({
  /**
   * A single repository object from the API
   * Expected fields: id, full_name, owner, description,
   * stargazers_count, language, updated_at, html_url
   */

  repo: {
    type: Object,
    required: true,
  },
});

defineEmits(["toggle-favorite"]);
</script>

<template>
  <div>
    <!-- Repo name links to detail page -->
    <RouterLink :to="`/repo/${repo.owner.login}/${repo.name}`">
      {{ repo.full_name }}
    </RouterLink>

    <p>{{ repo.description || "No description provided" }}</p>

    <ul>
      <li>⭐ {{ repo.stargazers_count }}</li>
      <li>🗣 {{ repo.language || "N/A" }}</li>
      <li>🕒 {{ new Date(repo.updated_at).toLocaleDateString() }}</li>
    </ul>

    <button @click="$emit('toggle-favorite', repo)">Favorite</button>
  </div>
</template>
