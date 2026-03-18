<!--
  App.vue
  Root component. Renders the current route via <RouterView />.
  Navigation, layout, and shell UI will be added here later.
-->

<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/layout/NavBar.vue'
</script>

<template>
  <div class="min-h-screen w-full bg-gray-950">
    <NavBar />
    <main class="px-6 pt-24 pb-10">
      <RouterView />
    </main>
  </div>
</template>