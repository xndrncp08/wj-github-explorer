<!--
  NavBar.vue
  Top navigation bar. Displayed on all pages via App.vue.
-->

<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
    <nav
      class="flex w-full max-w-2xl items-center justify-between rounded-xl border border-gray-700/50 bg-gray-900/80 px-5 py-3 backdrop-blur-md shadow-lg"
    >
      <!-- Logo -->
      <RouterLink
        to="/"
        class="flex items-center gap-2 text-sm font-semibold text-white hover:text-gray-300 transition-colors"
      >
        <img
          src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
          alt="GitHub"
          class="h-5 w-5 invert"
        />
        GitHub Explorer
      </RouterLink>

      <!-- Nav links -->
      <div class="flex items-center gap-1">
        <RouterLink
          to="/"
          class="rounded-md px-3 py-1.5 text-sm transition-colors"
          :class="
            $route.path === '/'
              ? 'bg-gray-700 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
          "
        >
          Search
        </RouterLink>
        <RouterLink
          to="/favorites"
          class="rounded-md px-3 py-1.5 text-sm transition-colors"
          :class="
            $route.path === '/favorites'
              ? 'bg-gray-700 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
          "
        >
          Favorites
        </RouterLink>
      </div>
    </nav>
  </div>
</template>
