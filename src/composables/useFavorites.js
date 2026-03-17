/**
 * @file composables/useFavorites.js
 * @description Composable for managing favorite repositories.
 * Favorites are persisted to localStorage and shared across all components
 * that call useFavorites().
 *
 * Usage:
 *   const { favorites, isFavorite, toggleFavorite } = useFavorites()
 */

import { ref } from 'vue'

/** @type {string} localStorage key for persisting favorites */
const STORAGE_KEY = 'gh-explorer-favorites'

/**
 * Reads and parses favorites from localStorage.
 * Returns an empty array if nothing is stored or parsing fails.
 *
 * @returns {Array}
 */
function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

/**
 * Shared state — defined outside the function so all callers
 * reference the same reactive array (singleton pattern).
 * @type {import('vue').Ref<Array>}
 */
const favorites = ref(loadFromStorage())

/**
 * Writes the current favorites array to localStorage.
 */
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
}

/**
 * Composable function — call this in any component that needs favorites.
 *
 * @returns {{
 *   favorites: import('vue').Ref<Array>,
 *   isFavorite: (repo: Object) => boolean,
 *   toggleFavorite: (repo: Object) => void
 * }}
 */
function useFavorites() {
  /**
   * Check if a repo is already in favorites.
   *
   * @param {Object} repo - GitHub repository object
   * @returns {boolean}
   */
  function isFavorite(repo) {
    return favorites.value.some((f) => f.id === repo.id)
  }

  /**
   * Add or remove a repo from favorites, then sync to localStorage.
   *
   * @param {Object} repo - GitHub repository object
   */
  function toggleFavorite(repo) {
    if (isFavorite(repo)) {
      favorites.value = favorites.value.filter((f) => f.id !== repo.id)
    } else {
      favorites.value.push(repo)
    }
    saveToStorage()
  }

  return { favorites, isFavorite, toggleFavorite }
}

export { useFavorites }