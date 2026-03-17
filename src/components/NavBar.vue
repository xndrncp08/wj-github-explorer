<!-- 
 NavBar.vue
 Top navigation bar. Displayed on all pages via app.vue.
  -->

<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <nav class="border-b border-gray-800 bg-gray-900 px-6 py-4">
    <div class="flex w-full items-center justify-between">
      <router-link to="/" class="text-lg font-bold text-white">
        GitHub Explorer
      </router-link>
      <div class="flex gap-6">
        <router-link
          to="/"
          class="text-sm text-grey-400 hover:text-white transition-colors"
        >
          Search
        </router-link>
        <router-link
          to="/favorites"
          class="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Favorites
        </router-link>
      </div>
    </div>
  </nav>
</template>
