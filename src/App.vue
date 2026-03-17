<!--
  App.vue
  Root component. Renders the current route via <RouterView />.
  Navigation, layout, and shell UI will be added here later.
-->

<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue';
</script>

<template>
  <div class="min-h-screen w-full bg-gray-950 text-gray-100">
    <NavBar />
    <main class="p-6">
      <RouterView />
    </main>
  </div>
</template>