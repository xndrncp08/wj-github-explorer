<!--
  SearchBar.vue
  Responsible for: search input and submit button.
  Used on: SearchPage

  Props:
    - loading (Boolean): disables the button while a search is in flight

  Emits:
    - search: emitted when the button is clicked or Enter is pressed
    - input: emitted on every keystroke (used for debounce in parent)
-->

<script setup>
import { ref } from 'vue'

const props = defineProps({
  /** True while a search request is in flight — disables the button */
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['search', 'update:query'])

/** @type {import('vue').Ref<string>} Local query value bound to the input */
const query = ref('')

/**
 * Emits the current query value up to the parent.
 * Called on every keystroke for debounced search.
 */
function handleInput() {
  emit('update:query', query.value)
}

/**
 * Emits a search event with the current query.
 * Called on button click or Enter keypress.
 */
function handleSearch() {
  emit('search', query.value)
}
</script>

<template>
  <div class="flex w-full max-w-2xl gap-2">
    <input
      v-model="query"
      type="text"
      placeholder="Search repositories..."
      @input="handleInput"
      @keyup.enter="handleSearch"
      class="w-full rounded-md border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
    />
    <button
      :disabled="loading"
      @click="handleSearch"
      class="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50 transition-colors whitespace-nowrap"
    >
      {{ loading ? 'Searching...' : 'Search' }}
    </button>
  </div>
</template>