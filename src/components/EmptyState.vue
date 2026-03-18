<!--
  EmptyState.vue
  Responsible for: displaying contextual empty/no-results messages.
  Used on: SearchPage

  Props:
    - type (String): 'idle' | 'no-results'
    - query (String): the current search query (used in no-results message)
-->

<script setup>
defineProps({
  /**
   * Controls which message is shown:
   * - 'idle'       → user hasn't searched yet
   * - 'no-results' → search returned zero results
   */
  type: {
    type: String,
    required: true,
    validator: (val) => ['idle', 'no-results'].includes(val),
  },

  /** The current search query — shown in the no-results message */
  query: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="flex flex-col items-center gap-2 py-20 text-center">

    <!-- Idle state — shown before the user searches -->
    <template v-if="type === 'idle'">
      <p class="text-sm text-gray-500">Enter a keyword above to search repositories.</p>
    </template>

    <!-- No results state — shown when search returns zero results -->
    <template v-else-if="type === 'no-results'">
      <p class="text-sm text-gray-400">
        No results found for
        <span class="text-gray-200">"{{ query }}"</span>
      </p>
    </template>

  </div>
</template>